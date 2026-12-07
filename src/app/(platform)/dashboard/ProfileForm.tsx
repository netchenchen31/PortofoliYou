"use client";

// Profile form. `mode="create"` is the short version shown once after sign-up
// (onboarding); `mode="edit"` is the full version in Dashboard → Edit profile.

import Link from "next/link";
import { startTransition, useActionState } from "react";
import type { Profile, TimelineItem } from "@/lib/types";
import { createProfile, saveProfile } from "./profile-actions";
import { emptyProfileFormState, LINK_LABELS, type ProfileField } from "./state";
import { ImageInput } from "./ImageInputs";
import { inputClass, primaryButton, secondaryButton } from "./ui";

// timeline items → "Title | Place | Period | Detail" lines (the format the box expects)
const toLines = (items: TimelineItem[] = []) =>
  items.map((i) => [i.title, i.place, i.period ?? "", i.detail ?? ""].join(" | ").replace(/( \| )+$/, "")).join("\n");

export default function ProfileForm({ mode, profile, userId }: { mode: "create" | "edit"; profile?: Profile; userId: string }) {
  const [state, formAction, pending] = useActionState(mode === "create" ? createProfile : saveProfile, emptyProfileFormState);
  const errors = state.errors;
  const full = mode === "edit";

  const error = (field: ProfileField) =>
    errors[field] && <p id={`${field}-error`} className="text-sm text-red-600 dark:text-red-400">{errors[field]}</p>;
  const invalid = (field: ProfileField) => ({
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    className: `${inputClass} ${errors[field] ? "!border-red-500" : ""}`,
  });
  const link = (label: string) => profile?.links?.find((l) => l.label === label)?.url ?? "";

  return (
    <form
      noValidate
      // Submitting this way keeps what you typed in the boxes if there's an error
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="flex flex-col gap-6"
    >
      <Field label="Username *" htmlFor="username" hint="Your portfolio's address: portofoli-you.vercel.app/username">
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-sm text-stone-500 dark:text-stone-400">…/</span>
          <input id="username" name="username" autoComplete="username" placeholder="e.g. chenchen"
            defaultValue={profile?.username} {...invalid("username")} />
        </div>
        {error("username")}
      </Field>

      <Field label="Full name *" htmlFor="full_name">
        <input id="full_name" name="full_name" autoComplete="name" defaultValue={profile?.full_name} {...invalid("full_name")} />
        {error("full_name")}
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Short name" htmlFor="short_name" hint="Used in “Hi, I'm …” on your portfolio.">
          <input id="short_name" name="short_name" defaultValue={profile?.short_name ?? ""} {...invalid("short_name")} />
        </Field>
        <Field label="Nickname" htmlFor="nickname" hint="Shown as “a.k.a. …” on About.">
          <input id="nickname" name="nickname" defaultValue={profile?.nickname ?? ""} {...invalid("nickname")} />
        </Field>
      </div>

      <Field label="Headline" htmlFor="headline" hint="e.g. Filmmaker · Animator · Illustrator">
        <input id="headline" name="headline" defaultValue={profile?.headline ?? ""} {...invalid("headline")} />
        {error("headline")}
      </Field>

      <Field label="Intro" htmlFor="intro" hint="One sentence under “Hi, I'm …” on your portfolio home.">
        <textarea id="intro" name="intro" rows={2} defaultValue={profile?.intro ?? ""} {...invalid("intro")} />
        {error("intro")}
      </Field>

      {full && (
        <>
          <Section title="About page" />
          <Field label="Bio" htmlFor="bio">
            <textarea id="bio" name="bio" rows={6} defaultValue={profile?.bio ?? ""} {...invalid("bio")} />
            {error("bio")}
          </Field>
          <Field label="Skills" htmlFor="skills" hint="Separate with commas.">
            <input id="skills" name="skills" defaultValue={(profile?.skills ?? []).join(", ")} {...invalid("skills")} />
          </Field>
          <Field label="Languages" htmlFor="languages" hint="Separate with commas, e.g. Indonesian (native), English">
            <input id="languages" name="languages" defaultValue={(profile?.languages ?? []).join(", ")} {...invalid("languages")} />
          </Field>
          <Field label="Awards & recognition" htmlFor="awards" hint="One per line.">
            <textarea id="awards" name="awards" rows={3} defaultValue={(profile?.awards ?? []).join("\n")} {...invalid("awards")} />
          </Field>
          <Field label="Experience" htmlFor="experience"
            hint="One per line: Title | Place | Period | Detail. Example: Content Creator | AROMATICA | 2026 – now | Short-form videos">
            <textarea id="experience" name="experience" rows={6} defaultValue={toLines(profile?.experience)} {...invalid("experience")} />
          </Field>
          <Field label="Education" htmlFor="education" hint="One per line: Degree | School | Period | Detail">
            <textarea id="education" name="education" rows={4} defaultValue={toLines(profile?.education)} {...invalid("education")} />
          </Field>

          <Section title="Images & files" />
          <Field label="Profile photo" htmlFor="photo_url" hint="Leave empty to show your initials.">
            <ImageInput id="photo_url" name="photo_url" userId={userId} defaultValue={profile?.photo_url} invalid={!!errors.photo_url} />
            {error("photo_url")}
          </Field>
          <Field label="Home background photo" htmlFor="hero_url" hint="The big photo behind “Hi, I'm …”. Leave empty for a plain warm background.">
            <ImageInput id="hero_url" name="hero_url" userId={userId} defaultValue={profile?.hero_url} invalid={!!errors.hero_url} />
            {error("hero_url")}
          </Field>
          <Field label="CV link" htmlFor="cv_url" hint="e.g. a Google Drive PDF shared as “Anyone with the link”. Remove your address and phone number first!">
            <input id="cv_url" name="cv_url" type="url" placeholder="https://…" defaultValue={profile?.cv_url ?? ""} {...invalid("cv_url")} />
            {error("cv_url")}
          </Field>

          <Section title="Contact links (footer)" hint="Shown at the bottom of every page of your portfolio. Leave empty to hide." />
          <Field label="Public email" htmlFor="public_email">
            <input id="public_email" name="public_email" type="email" defaultValue={profile?.public_email ?? ""} {...invalid("public_email")} />
            {error("public_email")}
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            {LINK_LABELS.map((label) => (
              <Field key={label} label={label} htmlFor={`link_${label}`}>
                <input id={`link_${label}`} name={`link_${label}`} type="url" placeholder="https://…" defaultValue={link(label)} className={inputClass} />
              </Field>
            ))}
          </div>
          {error("links")}
        </>
      )}

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {errors.form ?? "Please fix the highlighted fields before saving."}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className={primaryButton}>
          {pending ? "Saving…" : full ? "Save profile" : "Create my portfolio"}
        </button>
        {full && <Link href="/dashboard" className={secondaryButton}>Cancel</Link>}
      </div>
    </form>
  );
}

function Section({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mt-4 flex flex-col gap-1 border-t border-stone-200 pt-6 dark:border-stone-800">
      <h2 className="text-lg font-semibold">{title}</h2>
      {hint && <p className="text-sm text-stone-500 dark:text-stone-400">{hint}</p>}
    </div>
  );
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="font-medium">{label}</label>
      {hint && <p className="text-sm text-stone-500 dark:text-stone-400">{hint}</p>}
      {children}
    </div>
  );
}
