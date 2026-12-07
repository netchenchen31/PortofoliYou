import { cache } from "react";
import { connection } from "next/server";
import { supabase } from "./supabase";
import type { Category, Project } from "./types";

// Reading projects from the database. Every function first calls connection(),
// which tells Next.js to fetch fresh data on every visit — so an edit in the
// dashboard shows up right away, without redeploying.

// "*" = every column, so new columns added to the table show up automatically
const COLUMNS = "*";

// One owner's projects, newest first, then A–Z
function query(ownerId: string) {
  return supabase()
    .from("projects")
    .select(COLUMNS)
    .eq("owner_id", ownerId)
    .order("year", { ascending: false })
    .order("title", { ascending: true });
}

// One owner's projects: all of them (no categories given), or those tagged
// with ANY of `categories`
export async function getProjects(ownerId: string, categories: Category[] = []): Promise<Project[]> {
  await connection();
  const { data, error } = categories.length
    ? await query(ownerId).overlaps("category", categories)
    : await query(ownerId);
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return data as Project[];
}

export async function getFeaturedProjects(ownerId: string): Promise<Project[]> {
  await connection();
  const { data, error } = await query(ownerId).eq("featured", true);
  if (error) throw new Error(`Could not load featured projects: ${error.message}`);
  return data as Project[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// One project by id, or null if it doesn't exist. (Callers check owner_id
// matches the portfolio being viewed.)
// cache(): the page and its link preview ask for the same project in one
// visit; this makes that a single database call.
export const getProject = cache(async (id: string): Promise<Project | null> => {
  await connection();
  if (!UUID.test(id)) return null; // not even a valid id → not found
  const { data, error } = await supabase()
    .from("projects")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Could not load project: ${error.message}`);
  return data as Project | null;
});
