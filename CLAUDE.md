@AGENTS.md

# PortofoliYou — project notes

Solo university project: PortofoliYou, a portfolio PLATFORM for multidisciplinary students
and early-career creators (Film, Animation, Design, Content Creation, Research). Anyone can
sign up and get their own portfolio at /<username>; visitors say why they're there and see
only relevant work. Success = visitor reaches relevant work in under 3 clicks.
(Started as a single-owner portfolio; became a platform in Dec 2026 at the owner's request,
because the course project is a platform. The owner's own portfolio is /netchenchen (renamed from /chenchen on Dec 7).)

## Working rules
- Owner is new to web dev (old C++ background). Explain steps in plain language.
- Build one screen/feature at a time; after each, give exact steps to run and verify.
- Check in before big structural decisions.
- Do not build anything outside the scope below. If asked for something out of scope,
  flag it and ask for confirmation first.
- Explicitly excluded: AI recommendations, payment, real-time chat, complex analytics,
  video uploads (videos are YouTube/Vimeo/Drive links), multi-language (planned, not built).
  Image uploads ARE in scope (Dec 2026, owner's request): Supabase Storage bucket `media`,
  5 MB, JPG/PNG/WebP/GIF, each user writes only to their own folder (`updates/004_image_uploads.sql`,
  `src/lib/upload.ts`, `dashboard/ImageInputs.tsx`); pasting an image link still works.
  User accounts ARE in scope now: email + password sign-up, one profile per account.
- Privacy: store only the fields in `supabase/schema.sql`; no visitor tracking.

## Stack
Next.js (App Router, TypeScript, `src/`) · Tailwind CSS · Supabase (Postgres + Auth) · Vercel.

## Where things live
- `supabase/schema.sql` — database tables + access rules (run in Supabase SQL Editor).
- `src/lib/types.ts` — TypeScript shapes matching the tables. Keep in sync with schema.
- `src/app/` — pages (one folder per route).
- `src/lib/profiles.ts` — reads portfolio profiles (table `profiles`: name, bio, skills, experience,
  education, links…). Users edit their profile in the dashboard.
- Routes: `src/app/(platform)/` = platform home, login, signup, onboarding, dashboard;
  `src/app/[username]/` = one portfolio (home, interests, projects, detail, about, contact).
  Old single-portfolio URLs (/projects, /about, /admin…) redirect in `next.config.ts`.
- `next.config.ts` — security headers; Contact has a hidden spam-trap field + length limits (DB mirror: `supabase/updates/002_contact_limits.sql`).
- `src/lib/projects.ts` — reads projects from Supabase (`src/lib/supabase.ts` = connection).
- `src/app/(platform)/dashboard/` — actions, project + profile forms; `src/lib/supabase-server.ts` =
  logged-in connection + `requireUser()` / `requireProfile()`; `src/proxy.ts` guards dashboard/onboarding.
- Every project and contact message has an `owner_id`; database rules (RLS, `updates/003_platform.sql`)
  let users change only their own profile/projects and read only messages sent to them.
- `supabase/updates/` — numbered SQL changes for an existing database (run once each, in order).
  `schema.sql` covers up to update 002; a fresh project runs `schema.sql` then `updates/003_platform.sql`.
- `supabase/seed.sql` — old single-owner sample projects (pre-platform; needs an owner_id now).
- Env vars (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
  They are baked in at build time, so Vercel must redeploy after they change.

## Screens & logic (summary)
- Owner bar (`src/components/OwnerBar.tsx`): a logged-in creator viewing their own portfolio sees
  "This is your portfolio" + Edit this project / Edit profile / Dashboard. Browser-only check of
  their own login cookie; visitors see nothing and nothing is tracked.
- Visitor flow (owner's redesign): Home "What brings you here?" → hiring/collaborator pick ONE
  category on `/interests` — one tap opens `/projects?purpose=…&category=…` (no "Show" button;
  "Other" = all; newest first; "Edit selection" goes back).
  Academic → Research projects; explore → everything. Purpose lives only in the URL (no tracking).
  Detail view varies by purpose (Recruiters / Collaborators panels) — see `src/lib/purposes.ts`.
- Home: intro, profile, category selector → Projects filtered; featured projects (`featured = true`).
- Projects: show project if selected category ∈ project.category. Friendly empty state.
- Categories: 5 standard + up to 3 of the creator's own per project ("Other" in the form,
  comma-separated; `cleanCategories` in `types.ts`; DB rule `updates/005_custom_categories.sql`).
  /interests and the Work chips show the standard ones plus that creator's own.
- Project Detail: all fields; media is an external link (YouTube/Vimeo/Drive); if invalid,
  show thumbnail only. Not-found state with link back to Projects.
- About: profile, skills, experience, education, CV download link.
- Contact: name/email/message required (inline errors); success confirmation; no email sent.
- Platform home (/): what PortofoliYou is, how it works, list of portfolios, sign-up.
- Sign up → onboarding (username + basics) → Dashboard: own projects add/edit/delete
  (confirm before delete: "Are you sure you want to delete this project? This can't be
  undone."), toggle featured, edit profile, read-only messages sent to them. Save blocked if
  title, category, or description empty. All dashboard routes require a session.

## Phases
1. Setup: project, schema ✅
2. UI screens with dummy data (no database yet) ✅
3. Connect Supabase, admin, deploy checks ✅
4. Platform: accounts, per-user portfolios and dashboards, image uploads ✅ (live since Dec 7, 2026)

## Completion proof
1. Home → select "Animation" → Projects shows only Animation-tagged projects (incl. multi-tagged).
2. Submit Contact form → confirmation shown → entry visible in that owner's Dashboard.
3. Owner edits a title → appears on public Projects + Project Detail without redeploy.
4. A new visitor signs up, picks a username and has a working portfolio at /<username>.
