import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;
let initialized = false;

export function getSupabase(): SupabaseClient | null {
  if (initialized) return client;
  initialized = true;
  if (!SUPABASE_URL || !SUPABASE_ANON) return null;
  try {
    if (!/^https?:\/\//i.test(SUPABASE_URL)) return null;
    client = createClient(SUPABASE_URL, SUPABASE_ANON, {
      auth: {
        flowType: "implicit",
        detectSessionInUrl: true,
        persistSession: true,
      },
    });
    return client;
  } catch {
    return null;
  }
}

export function isAuthAvailable(): boolean {
  return !!getSupabase();
}

export const GUEST_KEY = "9rayti:guest";