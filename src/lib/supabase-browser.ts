"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

// Supabase connection that runs in the visitor's BROWSER and knows who is
// logged in (same login cookie as the dashboard). Used for image uploads and
// to recognise a creator looking at their own portfolio. What anyone may
// change is still decided by the database rules, not by this connection.
let client: SupabaseClient | null = null;
export function browserClient() {
  client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
  return client;
}
