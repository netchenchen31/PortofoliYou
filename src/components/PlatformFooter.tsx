import Link from "next/link";

// Bottom bar on the platform pages
export default function PlatformFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-3 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:px-8 dark:text-stone-400">
        <p>© {new Date().getFullYear()} PortofoliYou · Same work. Different perspectives.</p>
        <div className="flex gap-4">
          <Link href="/signup" className="hover:underline">Create your portfolio</Link>
          <Link href="/login" className="hover:underline">Log in</Link>
        </div>
      </div>
    </footer>
  );
}
