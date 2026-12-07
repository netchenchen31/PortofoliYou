import Link from "next/link";
import { ArrowRight, Link2, SquarePen, UserPlus } from "lucide-react";
import Avatar from "@/components/Avatar";
import { PURPOSE_ICONS } from "@/components/icons";
import { getProfiles } from "@/lib/profiles";
import { PURPOSES } from "@/lib/purposes";

// Platform home: what PortofoliYou is, how it works, and the portfolios on it.
export default async function PlatformHome() {
  const profiles = await getProfiles();
  const example = profiles.find((p) => p.username === "chenchen") ?? profiles.at(-1);

  const steps = [
    { icon: UserPlus, title: "Sign up & pick your address", text: "portofoli-you.vercel.app/yourname, ready in a minute." },
    { icon: SquarePen, title: "Add your work once", text: "Film, animation, design, content or research, plus what recruiters and collaborators each need to know." },
    { icon: Link2, title: "Share one link", text: "Every visitor says why they're there, and sees only the work that matters to them." },
  ];

  return (
    <main className="flex w-full flex-1 flex-col">
      {/* ---------- Hero ---------- */}
      <section className="bg-gradient-to-br from-[#f7f4ef] via-[#efe8dc] to-[#e4d9c8] dark:from-[#141210] dark:via-stone-900 dark:to-stone-800">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-20 sm:px-8 sm:py-28">
          <p className="text-sm font-medium tracking-widest text-stone-500 uppercase dark:text-stone-400">
            Same work. Different perspectives.
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            A portfolio that adapts to who&apos;s looking.
          </h1>
          <p className="max-w-2xl text-lg text-stone-600 dark:text-stone-300">
            PortofoliYou is a portfolio platform for multidisciplinary students and early-career creators. Visitors
            tell your portfolio why they&apos;re here (hiring, collaborating, research or just exploring) and see
            only the work that matters to them, in three clicks or fewer.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-lg bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
            >
              Create your portfolio <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            {example && (
              <Link href={`/${example.username}`} className="rounded-lg px-6 py-3 font-medium ring-1 ring-stone-400 hover:bg-white/60 dark:ring-stone-600 dark:hover:bg-stone-800">
                See an example
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-20 px-4 py-16 sm:px-8">
        {/* ---------- How it works ---------- */}
        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold">How it works</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex flex-col gap-3 rounded-xl bg-white p-5 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#b4633b]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ece5d8] dark:bg-stone-800">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- What visitors see ---------- */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">Your visitors choose their path</h2>
            <p className="text-stone-600 dark:text-stone-400">
              Every portfolio opens with “What brings you here?”, and each answer shows the same projects from a different angle.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {PURPOSES.map((p) => {
              const Icon = PURPOSE_ICONS[p.id];
              return (
                <div key={p.id} className="flex flex-col items-center gap-3 rounded-xl bg-white px-4 py-6 text-center ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
                  <Icon aria-hidden className="h-7 w-7" />
                  <span className="text-sm font-medium">{p.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- Portfolios ---------- */}
        <section id="portfolios" className="flex scroll-mt-8 flex-col gap-6">
          <h2 className="text-2xl font-semibold">Portfolios on PortofoliYou</h2>
          {profiles.length === 0 ? (
            <p className="text-stone-500">No portfolios yet. Be the first!</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profiles.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/${p.username}`}
                    className="group flex h-full items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-stone-900 dark:ring-stone-800"
                  >
                    <Avatar profile={p} size="h-14 w-14 text-lg" />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate font-semibold group-hover:underline">{p.full_name}</span>
                      <span className="line-clamp-2 text-sm text-stone-600 dark:text-stone-400">{p.headline || `/${p.username}`}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
