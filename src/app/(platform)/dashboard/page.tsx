import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, UserPen } from "lucide-react";
import Avatar from "@/components/Avatar";
import { shortName } from "@/lib/profiles";
import { requireProfile } from "@/lib/supabase-server";
import type { ContactSubmission, Project } from "@/lib/types";
import { setFeatured, signOut } from "./actions";
import DeleteButton from "./DeleteButton";
import { primaryButton, secondaryButton } from "./ui";

export const metadata: Metadata = { title: "Dashboard" };

const NOTICES: Record<string, string> = {
  welcome: "Your portfolio is live! Add your first project, then fill in your profile.",
  saved: "Project saved.",
  deleted: "Project deleted.",
  profile: "Profile saved.",
};

// A user's dashboard: their portfolio link, profile, projects and messages.
export default async function Dashboard({ searchParams }: PageProps<"/dashboard">) {
  const { db, profile } = await requireProfile();
  const params = await searchParams;
  const notice = Object.keys(NOTICES).find((k) => params[k]);

  const [projectsResult, messagesResult] = await Promise.all([
    db.from("projects").select("*").eq("owner_id", profile.id).order("year", { ascending: false }).order("title"),
    // the database only returns messages sent to this user
    db.from("contact_submissions").select("*").eq("owner_id", profile.id).order("submitted_at", { ascending: false }),
  ]);
  if (projectsResult.error) throw new Error(projectsResult.error.message);
  if (messagesResult.error) throw new Error(messagesResult.error.message);
  const projects = projectsResult.data as Project[];
  const messages = messagesResult.data as ContactSubmission[];
  const base = `/${profile.username}`;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-4 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar profile={profile} size="h-14 w-14 text-lg" />
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold">Hi, {shortName(profile)}</h1>
            <Link href={base} className="flex items-center gap-1 text-sm text-stone-500 hover:underline dark:text-stone-400">
              portofoli-you.vercel.app{base} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={base} className={secondaryButton}>View my portfolio</Link>
          <Link href="/dashboard/profile" className={`${secondaryButton} flex items-center gap-1.5`}>
            <UserPen aria-hidden className="h-4 w-4" /> Edit profile
          </Link>
          <form action={signOut}>
            <button type="submit" className={secondaryButton}>Log out</button>
          </form>
        </div>
      </div>

      {notice && (
        <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-green-800 dark:bg-green-950 dark:text-green-200">
          {NOTICES[notice]}
        </p>
      )}

      {/* ---------- Projects ---------- */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Projects ({projects.length})</h2>
          <Link href="/dashboard/projects/new" className={primaryButton}>+ Add project</Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-stone-500">No projects yet. Click “Add project” to create your first one.</p>
        ) : (
          <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 dark:divide-stone-800 dark:border-stone-800">
            {projects.map((p) => (
              <li key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <Link href={`${base}/projects/${p.id}`} className="font-semibold hover:underline">
                    {p.title}
                  </Link>
                  <p className="text-sm text-stone-500 dark:text-stone-400">
                    {p.year} · {p.category.join(", ")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <form action={setFeatured.bind(null, p.id, !p.featured)}>
                    <button
                      type="submit"
                      aria-pressed={p.featured}
                      title={p.featured ? "Shown on your portfolio home — click to remove" : "Click to show on your portfolio home"}
                      className={`${secondaryButton} ${p.featured ? "border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950 dark:text-amber-100" : ""}`}
                    >
                      {p.featured ? "★ Featured" : "☆ Feature"}
                    </button>
                  </form>
                  <Link href={`/dashboard/projects/${p.id}/edit`} className={secondaryButton}>Edit</Link>
                  <DeleteButton id={p.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------- Contact messages (read-only) ---------- */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Messages ({messages.length})</h2>
        {messages.length === 0 ? (
          <p className="text-stone-500">No messages yet.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {messages.map((m) => (
              <li key={m.id} className="flex flex-col gap-2 rounded-xl border border-stone-200 p-4 dark:border-stone-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold">
                    {m.name}{" "}
                    <a href={`mailto:${m.email}`} className="font-normal text-stone-500 underline dark:text-stone-400">
                      {m.email}
                    </a>
                  </p>
                  <time dateTime={m.submitted_at} className="text-sm text-stone-500 dark:text-stone-400">
                    {new Date(m.submitted_at).toLocaleString("en-GB", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Jakarta",
                    })}
                  </time>
                </div>
                {m.project_type && (
                  <p className="text-sm text-stone-500 dark:text-stone-400">Project type: {m.project_type}</p>
                )}
                <p className="whitespace-pre-wrap">{m.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
