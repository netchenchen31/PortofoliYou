import Link from "next/link";
import { currentUser } from "@/lib/supabase-server";

// Top bar on the platform pages (home, login, sign-up, dashboard)
export default async function PlatformHeader() {
  const user = await currentUser();
  return (
    <header className="border-b border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <Link href="/" className="text-lg font-bold">
          PortofoliYou
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/#portfolios" className="hidden hover:underline sm:inline">Explore</Link>
          {user ? (
            <Link href="/dashboard" className="rounded-lg bg-stone-900 px-4 py-2 text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900">
              My dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Log in</Link>
              <Link href="/signup" className="rounded-lg bg-stone-900 px-4 py-2 text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900">
                Create your portfolio
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
