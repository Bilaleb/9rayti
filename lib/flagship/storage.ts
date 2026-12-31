"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabase } from "../supabase";

/** Cloud metadata prefix. Local keys stay in the existing 9rayti_* namespace. */
function cloudKey(name: string) {
  return `9rayti:flagship:${name}`;
}

export const FLAGSHIP_EVENT = "9rayti:flagship-changed";

export function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeLocal<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(
      new CustomEvent(FLAGSHIP_EVENT, { detail: { key, value } })
    );
  } catch {
    /* storage full or blocked */
  }
}

export type CloudReadResult<T> = {
  status: "ok" | "missing" | "signed-out" | "error";
  value: T | null;
};

/**
 * Read one flagship feature from the signed-in user's metadata.
 * `missing` means the account is signed in but has no value for this key yet.
 */
export async function readCloudFeature<T>(
  name: string,
  clientArg?: SupabaseClient | null
): Promise<CloudReadResult<T>> {
  const client = clientArg === undefined ? getSupabase() : clientArg;
  if (!client) return { status: "signed-out", value: null };
  try {
    const { data: sessionData, error: sessionError } =
      await client.auth.getSession();
    if (sessionError || !sessionData.session) {
      return { status: "signed-out", value: null };
    }
    // getSession() reads the cached session. getUser() fetches the fresh
    // metadata from the server, so a second device sees the latest values.
    const { data, error } = await client.auth.getUser();
    if (error) return { status: "error", value: null };
    const user = data.user;
    if (!user) return { status: "signed-out", value: null };
    const metadata = user.user_metadata as Record<string, unknown> | undefined;
    const raw = metadata?.[cloudKey(name)];
    if (raw === undefined || raw === null) {
      return { status: "missing", value: null };
    }
    return { status: "ok", value: raw as T };
  } catch {
    return { status: "error", value: null };
  }
}

export async function pullCloudFeature<T>(
  name: string,
  clientArg?: SupabaseClient | null
): Promise<T | null> {
  const result = await readCloudFeature<T>(name, clientArg);
  return result.status === "ok" ? result.value : null;
}

type PendingCloudWrite = {
  client: SupabaseClient;
  value: unknown;
  waiters: Array<(ok: boolean) => void>;
};

const pendingCloudWrites = new Map<string, PendingCloudWrite>();
let flushingCloudWrites = false;

async function writeCloudFeature(
  client: SupabaseClient,
  name: string,
  value: unknown
): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return false;
  }
  try {
    const { data, error } = await client.auth.getSession();
    if (error || !data.session) return false;
    const { error: updateError } = await client.auth.updateUser({
      data: { [cloudKey(name)]: value },
    });
    return !updateError;
  } catch {
    return false;
  }
}

async function flushPendingCloudWrites() {
  try {
    while (pendingCloudWrites.size > 0) {
      const next = pendingCloudWrites.entries().next().value as
        | [string, PendingCloudWrite]
        | undefined;
      if (!next) break;
      const [name, item] = next;
      pendingCloudWrites.delete(name);
      const ok = await writeCloudFeature(item.client, name, item.value);
      if (ok) {
        for (const resolve of item.waiters) resolve(true);
        continue;
      }
      // A failed write must not block newer writes forever. Resolve all
      // queued callers as failed so they keep their dirty flag and retry.
      for (const resolve of item.waiters) resolve(false);
      for (const pending of pendingCloudWrites.values()) {
        for (const resolve of pending.waiters) resolve(false);
      }
      pendingCloudWrites.clear();
      break;
    }
  } finally {
    flushingCloudWrites = false;
  }
}

/**
 * Save one feature to the signed-in user's metadata.
 * Writes are serialized, so an older slow request cannot overwrite a newer
 * value. For the same feature, only the latest queued value is kept.
 */
export function pushCloudFeature<T>(
  name: string,
  value: T,
  clientArg?: SupabaseClient | null
): Promise<boolean> {
  const client = clientArg === undefined ? getSupabase() : clientArg;
  if (!client) return Promise.resolve(false);
  return new Promise<boolean>((resolve) => {
    const existing = pendingCloudWrites.get(name);
    if (existing) {
      existing.client = client;
      existing.value = value;
      existing.waiters.push(resolve);
    } else {
      pendingCloudWrites.set(name, { client, value, waiters: [resolve] });
    }
    if (!flushingCloudWrites) {
      flushingCloudWrites = true;
      void flushPendingCloudWrites();
    }
  });
}

export function mergeStringLists(a: string[], b: string[]): string[] {
  return Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
}

export function mergeByUpdatedAt<T extends { id: string; updatedAt?: string }>(
  a: T[],
  b: T[]
): T[] {
  const map = new Map<string, T>();
  for (const item of Array.isArray(a) ? a : []) {
    if (item && typeof item.id === "string") map.set(item.id, item);
  }
  for (const item of Array.isArray(b) ? b : []) {
    if (!item || typeof item.id !== "string") continue;
    const prev = map.get(item.id);
    if (!prev || (item.updatedAt ?? "") >= (prev.updatedAt ?? "")) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values()).sort((x, y) =>
    (y.updatedAt ?? "").localeCompare(x.updatedAt ?? "")
  );
}

/**
 * Local-first state with best-effort Supabase metadata sync.
 * The hook reads local data at once, pulls and merges the account copy before
 * any cloud write, and retries failed pushes when the browser goes online.
 */
export function useFlagshipState<T>(
  storageKey: string,
  cloudName: string,
  initial: T,
  merge: (local: T, cloud: T) => T
) {
  const initialRef = useRef(initial);
  const mergeRef = useRef(merge);
  mergeRef.current = merge;
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const valueRef = useRef(value);
  valueRef.current = value;
  const activeRef = useRef(true);
  const cloudReadyRef = useRef(false);
  const needsPullRef = useRef(false);
  const dirtyRef = useRef(false);

  const apply = useCallback((next: T) => {
    setValue((current) => {
      try {
        if (JSON.stringify(current) === JSON.stringify(next)) return current;
      } catch {
        /* compare failed: keep the new value */
      }
      return next;
    });
  }, []);

  const pushValue = useCallback(
    async (next: T) => {
      const ok = await pushCloudFeature(cloudName, next);
      if (activeRef.current) dirtyRef.current = !ok;
      return ok;
    },
    [cloudName]
  );

  const syncFromCloud = useCallback(async () => {
    const client = getSupabase();
    if (!client) {
      cloudReadyRef.current = true;
      needsPullRef.current = false;
      dirtyRef.current = false;
      return;
    }
    const result = await readCloudFeature<T>(cloudName);
    if (!activeRef.current) return;
    if (result.status === "error") {
      // Do not overwrite the cloud copy when it could not be read.
      cloudReadyRef.current = false;
      needsPullRef.current = true;
      return;
    }
    if (result.status === "signed-out") {
      cloudReadyRef.current = true;
      needsPullRef.current = false;
      return;
    }
    const current = readLocal<T>(storageKey, initialRef.current);
    const merged =
      result.status === "ok" && result.value !== null
        ? mergeRef.current(current, result.value)
        : current;
    cloudReadyRef.current = true;
    needsPullRef.current = false;
    if (JSON.stringify(merged) !== JSON.stringify(current)) {
      writeLocal(storageKey, merged);
      apply(merged);
    }
    // Push after a successful pull/missing read so guest data reaches the
    // account after sign-in, and merged data is stored back immediately.
    await pushValue(merged);
  }, [cloudName, storageKey, apply, pushValue]);

  // Load the local copy, then merge the signed-in cloud copy when available.
  useEffect(() => {
    activeRef.current = true;
    const local = readLocal<T>(storageKey, initialRef.current);
    apply(local);
    setReady(true);
    void syncFromCloud();

    const client = getSupabase();
    let subscription: { unsubscribe: () => void } | undefined;
    const timers: number[] = [];
    if (client) {
      const { data } = client.auth.onAuthStateChange((event) => {
        if (!activeRef.current) return;
        if (event === "SIGNED_IN") {
          cloudReadyRef.current = false;
          needsPullRef.current = true;
          // Supabase auth callbacks must not call auth methods synchronously.
          const timer = window.setTimeout(() => {
            if (activeRef.current) void syncFromCloud();
          }, 0);
          timers.push(timer);
        } else if (event === "SIGNED_OUT") {
          dirtyRef.current = false;
          needsPullRef.current = false;
          cloudReadyRef.current = true;
        }
      });
      subscription = data.subscription;
    }

    const onOnline = () => {
      if (!activeRef.current) return;
      if (needsPullRef.current) {
        void syncFromCloud();
      } else if (dirtyRef.current) {
        void pushValue(valueRef.current);
      }
    };
    window.addEventListener("online", onOnline);

    return () => {
      activeRef.current = false;
      window.removeEventListener("online", onOnline);
      subscription?.unsubscribe();
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [storageKey, cloudName, apply, syncFromCloud, pushValue]);

  // React to updates from other screens/tabs.
  useEffect(() => {
    const onCustom = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && detail.key !== storageKey) return;
      apply(readLocal<T>(storageKey, initialRef.current));
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      apply(readLocal<T>(storageKey, initialRef.current));
    };
    window.addEventListener(FLAGSHIP_EVENT, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(FLAGSHIP_EVENT, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, [storageKey, apply]);

  // Save locally at once. Push only after the cloud copy was checked, so an
  // empty new device cannot overwrite existing account data.
  useEffect(() => {
    if (!ready) return;
    writeLocal(storageKey, value);
    if (!cloudReadyRef.current) return;
    const timer = window.setTimeout(() => {
      void pushValue(value);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [value, ready, storageKey, cloudName, pushValue]);

  const update = useCallback(
    (updater: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next =
          typeof updater === "function"
            ? (updater as (p: T) => T)(prev)
            : updater;
        writeLocal(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );

  return { value, setValue: update, ready };
}
