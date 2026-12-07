"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, Pencil, UserPen } from "lucide-react";
import { browserClient } from "@/lib/supabase-browser";

// A small bar that only the portfolio's OWNER sees, when they are logged in
// and looking at their own portfolio. Visitors never see it, and nothing about
// visitors is stored: it only reads the owner's own login cookie in their browser.
// On a project page it links straight to editing that project.
export default function OwnerBar({ ownerId, username }: { ownerId: string; username: string }) {
  const [isOwner, setIsOwner] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const db = browserClient();
    db.auth.getSession().then(({ data }) => setIsOwner(data.session?.user.id === ownerId));
    const { data: sub } = db.auth.onAuthStateChange((_event, session) => setIsOwner(session?.user.id === ownerId));
    return () => sub.subscription.unsubscribe();
  }, [ownerId]);

  if (!isOwner) return null;

  // /<username>/projects/<id> → that project's edit page
  const parts = pathname.split("/");
  const projectId = parts[1] === username && parts[2] === "projects" && parts[3] ? parts[3] : null;

  const button =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition hover:bg-white/15";
  return (
    <div className="bg-stone-900 text-stone-100 dark:bg-stone-100 dark:text-stone-900">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-8">
        <p className="text-xs">
          <span className="font-semibold">This is your portfolio.</span>{" "}
          <span className="opacity-70">Only you see this bar.</span>
        </p>
        <nav className="flex flex-wrap gap-1">
          {projectId && (
            <Link href={`/dashboard/projects/${projectId}/edit`} className={`${button} bg-white/10 dark:bg-black/10`}>
              <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit this project
            </Link>
          )}
          <Link href="/dashboard/profile" className={button}>
            <UserPen className="h-3.5 w-3.5" aria-hidden /> Edit profile
          </Link>
          <Link href="/dashboard" className={button}>
            <LayoutDashboard className="h-3.5 w-3.5" aria-hidden /> Dashboard
          </Link>
        </nav>
      </div>
    </div>
  );
}
