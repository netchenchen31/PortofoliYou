"use server";

// Creating (onboarding) and editing a user's portfolio profile.
// The database rules only let users write their own profile row.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase-server";
import { RESERVED_USERNAMES, USERNAME_PATTERN, type TimelineItem } from "@/lib/types";
import { LINK_LABELS, type ProfileFormState } from "./state";

const URL_OR_PATH = /^(https?:\/\/\S+|\/\S*)$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// "Title | Place | Period | Detail" per line → timeline items
function timeline(text: string): TimelineItem[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.split("|").map((p) => p.trim()))
    .filter(([title]) => title)
    .map(([title, place = "", period = "", detail = ""]) => ({
      title,
      place,
      ...(period && { period }),
      ...(detail && { detail }),
    }));
}

function readProfile(formData: FormData) {
  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const optional = (key: string) => text(key) || null;
  const list = (key: string, sep: RegExp) => text(key).split(sep).map((t) => t.trim()).filter(Boolean);

  const values = {
    username: text("username").toLowerCase(),
    full_name: text("full_name"),
    short_name: optional("short_name"),
    nickname: optional("nickname"),
    headline: optional("headline"),
    intro: optional("intro"),
    bio: optional("bio"),
    photo_url: optional("photo_url"),
    hero_url: optional("hero_url"),
    cv_url: optional("cv_url"),
    public_email: optional("public_email"),
    links: LINK_LABELS.map((label) => ({ label, url: text(`link_${label}`) })).filter((l) => l.url),
    skills: list("skills", /,/),
    languages: list("languages", /,/),
    awards: list("awards", /\r?\n/),
    experience: timeline(text("experience")),
    education: timeline(text("education")),
  };

  const errors: ProfileFormState["errors"] = {};
  if (!USERNAME_PATTERN.test(values.username))
    errors.username = "3–30 characters: lowercase letters, numbers, - or _ (no spaces).";
  else if (RESERVED_USERNAMES.includes(values.username)) errors.username = "That name is used by the site. Pick another.";
  if (!values.full_name) errors.full_name = "Please enter your name.";
  else if (values.full_name.length > 100) errors.full_name = "Please keep your name under 100 characters.";
  if (values.intro && values.intro.length > 300) errors.intro = "Please keep this under 300 characters.";
  if (values.bio && values.bio.length > 2000) errors.bio = "Please keep your bio under 2000 characters.";
  if (values.headline && values.headline.length > 120) errors.headline = "Please keep this under 120 characters.";
  for (const key of ["photo_url", "hero_url", "cv_url"] as const) {
    if (values[key] && !URL_OR_PATH.test(values[key]!)) errors[key] = "Must be a link starting with https://";
  }
  if (values.links.some((l) => !/^https?:\/\/\S+$/.test(l.url))) errors.links = "Each link must start with https://";
  if (values.public_email && !EMAIL.test(values.public_email)) errors.public_email = "Please enter a valid email.";

  return { values, errors };
}

function databaseError(message: string, code?: string): ProfileFormState {
  if (code === "23505") return { errors: { username: "That username is taken. Try another." } };
  console.error("Could not save profile:", message);
  return { errors: { form: "Couldn't save your profile. Please try again." } };
}

// First time after sign-up: create the profile, then go to the dashboard
export async function createProfile(_previous: ProfileFormState, formData: FormData): Promise<ProfileFormState> {
  const { db, user } = await requireUser();
  const { values, errors } = readProfile(formData);
  if (Object.keys(errors).length > 0) return { errors };

  const { error } = await db.from("profiles").insert({ ...values, id: user.id });
  if (error) return databaseError(error.message, error.code);
  revalidatePath("/", "layout"); // show the change everywhere right away
  redirect("/dashboard?welcome=1");
}

// Later edits from Dashboard → Edit profile
export async function saveProfile(_previous: ProfileFormState, formData: FormData): Promise<ProfileFormState> {
  const { db, user } = await requireUser();
  const { values, errors } = readProfile(formData);
  if (Object.keys(errors).length > 0) return { errors };

  const { error } = await db.from("profiles").update(values).eq("id", user.id);
  if (error) return databaseError(error.message, error.code);
  revalidatePath("/", "layout"); // show the change everywhere right away
  redirect("/dashboard?profile=1");
}
