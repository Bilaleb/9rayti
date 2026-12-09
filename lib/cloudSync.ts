import { getSupabase } from "./supabase";
import type { AppState } from "./types";

const CLOUD_KEY = "9rayti:state";

type CloudSnapshot = {
  state: AppState;
  savedAt: number;
};

function readSnapshot(metadata: unknown): AppState | null {
  if (!metadata || typeof metadata !== "object") return null;
  const snapshot = (metadata as Record<string, unknown>)[CLOUD_KEY];
  if (!snapshot || typeof snapshot !== "object") return null;
  const state = (snapshot as CloudSnapshot).state;
  return state && typeof state === "object" ? state : null;
}

/** Read the progress saved in the signed-in user's account. */
export async function loadCloudState(): Promise<AppState | null> {
  const client = getSupabase();
  if (!client) return null;
  try {
    const { data, error } = await client.auth.getSession();
    if (error || !data.session) return null;
    return readSnapshot(data.session.user?.user_metadata);
  } catch {
    return null;
  }
}

let writing = false;
let pending: AppState | null = null;

async function writeCloudState(state: AppState): Promise<boolean> {
  const client = getSupabase();
  if (!client) return false;
  if (typeof navigator !== "undefined" && !navigator.onLine) return false;
  try {
    const { data, error } = await client.auth.getSession();
    if (error || !data.session) return false;
    const snapshot: CloudSnapshot = { state, savedAt: Date.now() };
    const { error: updateError } = await client.auth.updateUser({
      data: { [CLOUD_KEY]: snapshot },
    });
    return !updateError;
  } catch {
    return false;
  }
}

/**
 * Save the current progress to the signed-in user's account.
 * Calls are serialized so a slow request cannot overwrite a newer one.
 */
export async function saveCloudState(state: AppState): Promise<boolean> {
  pending = state;
  if (writing) return true;
  writing = true;
  let ok = true;
  try {
    while (pending) {
      const next = pending;
      pending = null;
      ok = await writeCloudState(next);
    }
  } finally {
    writing = false;
  }
  return ok;
}
