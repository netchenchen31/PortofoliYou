import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import PlatformHeader from "@/components/PlatformHeader";

// Shown for any address that doesn't exist on the site (including unknown usernames)
export default function NotFound() {
  return (
    <>
      <PlatformHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ece5d8] dark:bg-stone-800">
          <Compass aria-hidden className="h-8 w-8" />
        </div>
        <p className="text-sm font-medium tracking-widest text-stone-500 uppercase dark:text-stone-400">
          404
        </p>
        <h1 className="text-3xl font-bold">This page doesn&apos;t exist</h1>
        <p className="text-stone-600 dark:text-stone-400">
          The link may be broken, or the page may have moved. Let&apos;s get you
          back to the work.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-2.5 font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" /> Back to Home
          </Link>
          <Link
            href="/#portfolios"
            className="rounded-lg px-5 py-2.5 font-medium ring-1 ring-stone-300 hover:ring-stone-500 dark:ring-stone-700"
          >
            Explore portfolios
          </Link>
        </div>
      </main>
    </>
  );
}
