import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import type { Profile } from "@/lib/types";

// Bottom bar on every page of one person's portfolio.
// Contact details come from the profile; empty ones are hidden.
export default function PortfolioFooter({ profile }: { profile: Profile }) {
  const links = (profile.links ?? []).filter((l) => l.url);
  const pill =
    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ring-1 ring-stone-300 transition hover:bg-stone-900 hover:text-white hover:ring-stone-900 dark:ring-stone-700 dark:hover:bg-stone-100 dark:hover:text-stone-900";

  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <p className="text-2xl font-bold">Let&apos;s work together.</p>
            <p className="text-stone-600 dark:text-stone-400">Hiring, collaborating or researching? I&apos;d love to hear from you.</p>
          </div>
          <Link
            href={`/${profile.username}/contact`}
            className="flex items-center gap-2 self-start rounded-lg bg-stone-900 px-5 py-2.5 font-medium text-white hover:bg-stone-700 sm:self-auto dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
          >
            Get in touch <ArrowUpRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center dark:border-stone-800">
          <ul className="flex flex-wrap gap-2">
            {profile.public_email && (
              <li>
                <a href={`mailto:${profile.public_email}`} className={pill}>
                  <Mail aria-hidden className="h-4 w-4" /> {profile.public_email}
                </a>
              </li>
            )}
            {links.map((l) => (
              <li key={l.label + l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className={pill}>
                  {l.label} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
            {profile.cv_url && (
              <li>
                <a href={profile.cv_url} target="_blank" rel="noopener noreferrer" className={pill}>
                  <Download aria-hidden className="h-4 w-4" /> CV
                </a>
              </li>
            )}
          </ul>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            © {new Date().getFullYear()} {profile.full_name} ·{" "}
            <Link href="/" className="hover:underline">
              Made with PortofoliYou
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
