import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, Download, GraduationCap, Languages, Sparkles, type LucideIcon } from "lucide-react";
import Avatar from "@/components/Avatar";
import { profileOrNotFound } from "@/lib/profiles";
import type { TimelineItem } from "@/lib/types";

export const metadata: Metadata = { title: "About" };

// About screen: profile, skills, experience, education, CV download link.
// Everything comes from the owner's profile (edited in their dashboard);
// empty sections are hidden.
export default async function AboutPage({ params }: PageProps<"/[username]/about">) {
  const profile = await profileOrNotFound((await params).username);
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-12 sm:px-8">
      {/* ---------- Profile ---------- */}
      <section className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
        <Avatar profile={profile} />
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-stone-400">About me</p>
          <h1 className="text-4xl font-bold tracking-tight">{profile.full_name}</h1>
          {profile.nickname && <p className="-mt-1 text-stone-500 dark:text-stone-400">a.k.a. {profile.nickname}</p>}
          <p className="text-lg text-stone-600 dark:text-stone-400">{profile.headline}</p>
          <p className="max-w-2xl leading-relaxed text-stone-700 dark:text-stone-300">{profile.bio}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            {profile.cv_url ? (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
              >
                <Download aria-hidden className="h-4 w-4" /> Download CV
              </a>
            ) : (
              <span className="rounded-lg bg-stone-200/70 px-4 py-2.5 text-sm text-stone-600 dark:bg-stone-800 dark:text-stone-400">
                CV coming soon
              </span>
            )}
            <Link href={`/${profile.username}/contact`} className="flex items-center gap-1.5 font-medium hover:underline">
              Get in touch <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
        {/* ---------- Left: skills, awards, languages ---------- */}
        <div className="flex flex-col gap-6">
          {profile.skills.length > 0 && (
            <Card icon={Sparkles} title="Skills">
              <ul className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <li key={skill} className="rounded-lg bg-[#efe8dc] px-3 py-1.5 text-sm dark:bg-stone-800">
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {profile.awards.length > 0 && (
            <Card icon={Award} title="Awards & recognition">
              <ul className="flex flex-col gap-2 text-sm text-stone-700 dark:text-stone-300">
                {profile.awards.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden className="text-[#b4633b]">★</span>
                    {a}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {profile.languages.length > 0 && (
            <Card icon={Languages} title="Languages">
              <ul className="flex flex-wrap gap-2">
                {profile.languages.map((l) => (
                  <li key={l} className="rounded-lg bg-[#efe8dc] px-3 py-1.5 text-sm dark:bg-stone-800">
                    {l}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        <div className="flex flex-col gap-6">
          {profile.experience.length > 0 && (
            <Card icon={BriefcaseBusiness} title="Experience">
              <Timeline items={profile.experience} />
            </Card>
          )}
          {profile.education.length > 0 && (
            <Card icon={GraduationCap} title="Education">
              <Timeline items={profile.education} />
            </Card>
          )}
        </div>
      </div>
    </main>
  );
}

function Card({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-xl bg-white p-5 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Icon aria-hidden className="h-5 w-5" /> {title}
      </h2>
      {children}
    </section>
  );
}

// A list of entries (job or school) with a title, place, period and optional detail.
function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="flex flex-col divide-y divide-stone-200 dark:divide-stone-800">
      {items.map((item) => (
        <li key={item.title + item.place} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="font-semibold">{item.title}</h3>
            {item.period && <span className="shrink-0 text-sm text-stone-500 dark:text-stone-400">{item.period}</span>}
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400">{item.place}</p>
          {item.detail && <p className="text-sm text-stone-700 dark:text-stone-300">{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
