import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Profile } from "./types";

// Supabase connection for the DASHBOARD (logged-in pages). Unlike
// src/lib/supabase.ts it remembers who is logged in (stored in a browser
// cookie), so the database knows whose data each request may change.
// A new one is made for every request, as Supabase requires.
export async function supabaseAuth() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => {
          try {
            toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Pages can't change cookies, only actions can. That's fine:
            // src/proxy.ts keeps the login fresh on every dashboard request.
          }
        },
      },
    },
  );
}

// The logged-in user, or null (no redirect). For pages that look different
// when someone is logged in, like the platform header.
export async function currentUser() {
  const db = await supabaseAuth();
  const {
    data: { user },
  } = await db.auth.getUser();
  return user;
}

// Use at the top of every dashboard page and action.
// Not logged in → login page. Returns the logged-in connection and user.
// The database rules (003_platform.sql) also make sure each user can only
// change their own profile and projects.
export async function requireUser() {
  const db = await supabaseAuth();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/login");
  return { db, user };
}

// Like requireUser, but also needs the user's portfolio profile.
// Logged in without a profile yet (just signed up) → onboarding.
export async function requireProfile() {
  const { db, user } = await requireUser();
  const { data: profile, error } = await db.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (error) throw new Error(`Could not load your profile: ${error.message}`);
  if (!profile) redirect("/onboarding");
  return { db, user, profile: profile as Profile };
}
