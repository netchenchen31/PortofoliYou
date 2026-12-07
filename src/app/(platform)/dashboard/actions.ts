"use server";

// Everything a user can DO with their account and projects: sign up, log in
// and out, add, edit, delete and feature projects. Each action runs on the
// server and checks who is logged in; the database's own rules
// (003_platform.sql) also refuse changes to anyone else's data.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { MAX_CATEGORY_LENGTH, MAX_CUSTOM_CATEGORIES, cleanCategories, isStandardCategory } from "@/lib/types";
import { requireProfile, supabaseAuth } from "@/lib/supabase-server";
import type { LoginState, ProjectFormState } from "./state";

// ---------- Login / logout ----------

export async function signIn(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password.", email };

  const db = await supabaseAuth();
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) return { error: "Wrong email or password.", email };

  redirect("/dashboard");
}

export async function signUp(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and a password.", email };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please enter a valid email.", email };
  if (password.length < 8) return { error: "Use a password with at least 8 characters.", email };

  const db = await supabaseAuth();
  const { data, error } = await db.auth.signUp({ email, password });
  if (error) {
    console.error("Sign-up failed:", error.message);
    return {
      error: /registered|exists/i.test(error.message)
        ? "That email already has an account. Try logging in."
        : "Couldn't create the account. Please try again.",
      email,
    };
  }
  // If the project asks people to confirm their email first, there's no login yet
  if (!data.session) return { error: null, email, notice: "Check your email to confirm your account, then log in." };

  redirect("/onboarding");
}

export async function signOut() {
  const db = await supabaseAuth();
  await db.auth.signOut();
  redirect("/login");
}

// ---------- Projects ----------

// After any change: throw away every saved copy of the site's pages, so the
// dashboard and the public pages show the change straight away (no refresh needed)
function refreshSite() {
  revalidatePath("/", "layout");
}

const URL_OR_PATH = /^(https?:\/\/\S+|\/\S*)$/; // a web link, or a file in /public like /dummy/film.svg

// Add (no id) or edit (with id) a project
export async function saveProject(
  _previous: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const { db, profile } = await requireProfile();

  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const optional = (key: string) => text(key) || null; // empty box → stored as "nothing"
  // "Short Film, Documentary" → ["Short Film", "Documentary"]
  const commaList = (key: string) => text(key).split(",").map((t) => t.trim()).filter(Boolean);
  // one link per line → list of links
  const lineList = (key: string) => text(key).split(/\r?\n/).map((t) => t.trim()).filter(Boolean);
  const id = text("id");

  const project = {
    title: text("title"),
    year: Number(text("year")),
    // Ticked standard categories + the creator's own ("Other", comma-separated)
    category: cleanCategories([
      ...formData.getAll("category").map(String).filter(isStandardCategory),
      ...(formData.get("other") === "on" ? commaList("other_categories") : []),
    ]),
    thumbnail: text("thumbnail"),
    description: text("description"),
    role: optional("role"),
    tools: optional("tools"),
    creative_process: optional("creative_process"),
    final_result_media_url: optional("final_result_media_url"),
    featured: formData.get("featured") === "on",
    // Purpose-based detail page
    tagline: optional("tagline"),
    tags: commaList("tags"),
    duration: optional("duration"),
    gallery: lineList("gallery"),
    key_skills: optional("key_skills"),
    responsibilities: optional("responsibilities"),
    contribution: optional("contribution"),
    production_experience: optional("production_experience"),
    process_images: lineList("process_images"),
  };

  // Save is blocked until these are fixed
  const errors: ProjectFormState["errors"] = {};
  if (!project.title) errors.title = "Title is required.";
  const custom = project.category.filter((c) => !isStandardCategory(c));
  if (formData.get("other") === "on" && commaList("other_categories").length === 0)
    errors.category = "Type your own category next to \"Other\", or untick it.";
  else if (project.category.length === 0) errors.category = "Pick at least one category.";
  else if (custom.length > MAX_CUSTOM_CATEGORIES)
    errors.category = `You can add up to ${MAX_CUSTOM_CATEGORIES} of your own categories.`;
  else if (custom.some((c) => c.length > MAX_CATEGORY_LENGTH))
    errors.category = `Keep each category under ${MAX_CATEGORY_LENGTH} characters.`;
  if (!project.description) errors.description = "Description is required.";
  if (!Number.isInteger(project.year) || project.year < 1900 || project.year > 2100)
    errors.year = "Enter a year between 1900 and 2100.";
  if (!project.thumbnail) errors.thumbnail = "Thumbnail image link is required.";
  else if (!URL_OR_PATH.test(project.thumbnail))
    errors.thumbnail = "Must be a link starting with https://";
  if (project.final_result_media_url && !URL_OR_PATH.test(project.final_result_media_url))
    errors.final_result_media_url = "Must be a link starting with https://";
  if (project.gallery.some((link) => !URL_OR_PATH.test(link)))
    errors.gallery = "Each line must be a link starting with https://";
  if (project.process_images.some((link) => !URL_OR_PATH.test(link)))
    errors.process_images = "Each line must be a link starting with https://";
  if (Object.keys(errors).length > 0) return { errors };

  const { error } = id
    ? await db.from("projects").update(project).eq("id", id).eq("owner_id", profile.id)
    : await db.from("projects").insert({ ...project, owner_id: profile.id });
  if (error) {
    console.error("Could not save project:", error.message);
    return { errors: { form: "Couldn't save the project. Please try again." } };
  }

  refreshSite();
  redirect("/dashboard?saved=1");
}

export async function deleteProject(id: string) {
  const { db, profile } = await requireProfile();
  const { error } = await db.from("projects").delete().eq("id", id).eq("owner_id", profile.id);
  if (error) throw new Error(`Could not delete project: ${error.message}`);
  refreshSite();
  redirect("/dashboard?deleted=1");
}

export async function setFeatured(id: string, featured: boolean) {
  const { db, profile } = await requireProfile();
  const { error } = await db.from("projects").update({ featured }).eq("id", id).eq("owner_id", profile.id);
  if (error) throw new Error(`Could not update project: ${error.message}`);
  refreshSite();
  redirect("/dashboard");
}
