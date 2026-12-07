import Link from "next/link";
import type { Profile } from "@/lib/types";

// Top bar on every page of one person's portfolio (/<username>/…)
export default function PortfolioHeader({ profile }: { profile: Profile }) {
  const base = `/${profile.username}`;
  const nav = [
    { href: `${base}/projects`, label: "Work" },
    { href: `${base}/about`, label: "About" },
    { href: `${base}/contact`, label: "Contact" },
  ];
  return (
    <header className="border-b border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link href={base} className="truncate text-lg font-bold">
          {profile.full_name}
        </Link>
        <nav className="flex shrink-0 gap-5 text-sm font-medium">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
