import { cache } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { supabase } from "./supabase";
import type { Profile } from "./types";

// Reading portfolio profiles. Like projects.ts, always fresh (connection()),
// so profile edits show up right away.

// One portfolio by its username, or null. cache(): the layout, page and link
// preview all ask for the same profile in one visit; this makes it one call.
export const getProfile = cache(async (username: string): Promise<Profile | null> => {
  await connection();
  const { data, error } = await supabase()
    .from("profiles")
    .select("*")
    .eq("username", username.toLowerCase())
    .maybeSingle();
  if (error) throw new Error(`Could not load profile: ${error.message}`);
  return data as Profile | null;
});

// All portfolios, newest first (for the platform home page)
export async function getProfiles(): Promise<Profile[]> {
  await connection();
  const { data, error } = await supabase()
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) throw new Error(`Could not load portfolios: ${error.message}`);
  return data as Profile[];
}

// The name shown in "Hi, I'm …"
export function shortName(p: Pick<Profile, "short_name" | "full_name">) {
  return p.short_name || p.full_name.split(" ")[0];
}

// "Nethania Chenliasari" → "NC" (used when there's no photo)
export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// For portfolio pages: the profile for /<username>, or the 404 page.
// (The [username] layout already checks; this gives each page the data.)
export async function profileOrNotFound(username: string): Promise<Profile> {
  const profile = await getProfile(username);
  if (!profile) notFound();
  return profile;
}
