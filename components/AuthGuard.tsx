"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";

const GUEST_KEY = "9rayti:guest";
const PUBLIC_PATHS = ["/login", "/bac-libre", "/offline"];

export default function AuthGuard() {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
      setChecked(true);
      return;
    }
    // Guest mode: allow.
    try {
      if (localStorage.getItem(GUEST_KEY) === "true") {
        setChecked(true);
        return;
      }
    } catch {
      /* ignore */
    }
    const client = getSupabase();
    if (!client) {
      // Auth not configured: allow guest usage.
      setChecked(true);
      return;
    }
    client.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/login");
      } else {
        setChecked(true);
      }
    }).catch(() => setChecked(true));
  }, [pathname, router]);

  // Avoid flashing content before check (optional). We still render children.
  return null;
}