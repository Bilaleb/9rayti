import { test } from "node:test";
import assert from "node:assert/strict";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  mergeByUpdatedAt,
  mergeStringLists,
  pullCloudFeature,
  pushCloudFeature,
  readCloudFeature,
} from "../lib/flagship/storage";

type Metadata = Record<string, unknown>;

function makeClient(options: {
  signedIn?: boolean;
  metadata?: Metadata;
  updateError?: unknown;
  delayMs?: number;
  onWrite?: (key: string, value: unknown) => void;
} = {}) {
  const state = {
    metadata: { ...(options.metadata ?? {}) } as Metadata,
    writes: [] as string[],
    maxActive: 0,
    active: 0,
    updateCalls: 0,
  };
  const signedIn = options.signedIn !== false;
  const client = {
    auth: {
      getSession: async () => ({
        data: {
          session: signedIn
            ? { access_token: "token", user: { id: "user-1", user_metadata: state.metadata } }
            : null,
        },
        error: null,
      }),
      getUser: async () => ({
        data: {
          user: signedIn
            ? { id: "user-1", user_metadata: state.metadata }
            : null,
        },
        error: null,
      }),
      updateUser: async ({ data }: { data: Metadata }) => {
        state.active++;
        state.maxActive = Math.max(state.maxActive, state.active);
        state.updateCalls++;
        await new Promise((resolve) => setTimeout(resolve, options.delayMs ?? 5));
        state.active--;
        if (options.updateError) return { data: { user: null }, error: options.updateError };
        for (const [key, value] of Object.entries(data)) {
          state.metadata[key] = value;
          state.writes.push(key);
          options.onWrite?.(key, value);
        }
        return { data: { user: { id: "user-1", user_metadata: state.metadata } }, error: null };
      },
    },
  } as unknown as SupabaseClient;
  return { client, state };
}

test("readCloudFeature distinguishes signed-out, missing, ok and error", async () => {
  assert.equal((await readCloudFeature("trapMastery", null)).status, "signed-out");
  const signedOut = makeClient({ signedIn: false });
  assert.equal((await readCloudFeature("trapMastery", signedOut.client)).status, "signed-out");

  const missing = makeClient();
  assert.deepEqual(await readCloudFeature("trapMastery", missing.client), {
    status: "missing",
    value: null,
  });

  const ok = makeClient({ metadata: { "9rayti:flagship:trapMastery": ["trap-1"] } });
  assert.deepEqual(await readCloudFeature<string[]>("trapMastery", ok.client), {
    status: "ok",
    value: ["trap-1"],
  });
  assert.deepEqual(await pullCloudFeature<string[]>("trapMastery", ok.client), ["trap-1"]);

  const broken = {
    auth: {
      getSession: async () => ({
        data: { session: { access_token: "token" } },
        error: null,
      }),
      getUser: async () => {
        throw new Error("network down");
      },
    },
  } as unknown as SupabaseClient;
  assert.equal((await readCloudFeature("trapMastery", broken)).status, "error");
});

test("pushCloudFeature writes to the signed-in user metadata with the flagship prefix", async () => {
  const { client, state } = makeClient();
  const ok = await pushCloudFeature("trapMastery", ["a", "b"], client);
  assert.equal(ok, true);
  assert.equal(state.updateCalls, 1);
  assert.deepEqual(state.metadata["9rayti:flagship:trapMastery"], ["a", "b"]);
});

test("pushCloudFeature reports failure and does not trap later writes", async () => {
  const failing = makeClient({ updateError: new Error("denied") });
  assert.equal(await pushCloudFeature("bookmarks", ["x"], failing.client), false);

  const good = makeClient();
  assert.equal(await pushCloudFeature("bookmarks", ["y"], good.client), true);
  assert.deepEqual(good.state.metadata["9rayti:flagship:bookmarks"], ["y"]);
});

test("pushCloudFeature serializes writes so an older slow write cannot overwrite a newer value", async () => {
  const order: Array<{ key: string; value: unknown }> = [];
  const { client, state } = makeClient({
    delayMs: 25,
    onWrite: (key, value) => order.push({ key, value }),
  });

  const first = pushCloudFeature("focusLogs", [{ id: "old" }], client);
  const second = pushCloudFeature("trapMastery", ["m1"], client);
  const third = pushCloudFeature("errorVault", [{ id: "v1" }], client);
  const results = await Promise.all([first, second, third]);

  assert.deepEqual(results, [true, true, true]);
  assert.equal(state.maxActive, 1, "only one metadata update runs at a time");
  assert.deepEqual(
    order.map((x) => x.key),
    ["9rayti:flagship:focusLogs", "9rayti:flagship:trapMastery", "9rayti:flagship:errorVault"]
  );
  assert.deepEqual(state.metadata["9rayti:flagship:errorVault"], [{ id: "v1" }]);
});

test("pushCloudFeature coalesces queued values for the same feature to the latest one", async () => {
  const values: unknown[] = [];
  const { client, state } = makeClient({
    delayMs: 15,
    onWrite: (_key, value) => values.push(value),
  });
  const results = await Promise.all([
    pushCloudFeature("focusLogs", ["v1"], client),
    pushCloudFeature("focusLogs", ["v2"], client),
    pushCloudFeature("focusLogs", ["v3"], client),
  ]);
  assert.deepEqual(results, [true, true, true]);
  assert.equal(state.maxActive, 1);
  assert.deepEqual(values, [["v1"], ["v3"]]);
  assert.deepEqual(state.metadata["9rayti:flagship:focusLogs"], ["v3"]);
});

test("merge helpers stay additive and keep the newest entry per id", () => {
  assert.deepEqual(mergeStringLists(["a"], ["b", "a"]).sort(), ["a", "b"]);
  const merged = mergeByUpdatedAt(
    [
      { id: "1", updatedAt: "2027-01-01T00:00:00.000Z", value: "local" },
      { id: "2", updatedAt: "2027-01-03T00:00:00.000Z", value: "local-only" },
    ],
    [
      { id: "1", updatedAt: "2027-01-02T00:00:00.000Z", value: "cloud-newer" },
      { id: "3", updatedAt: "2027-01-01T00:00:00.000Z", value: "cloud-only" },
    ]
  );
  assert.equal(merged.length, 3);
  assert.equal(merged.find((x) => x.id === "1")?.value, "cloud-newer");
  assert.equal(merged[0].id, "2");
});
