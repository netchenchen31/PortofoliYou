import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase-server";
import ProfileForm from "../dashboard/ProfileForm";

export const metadata: Metadata = { title: "Set up your portfolio", robots: { index: false } };

// Shown once, right after sign-up: pick a username and the basics.
export default async function OnboardingPage() {
  const { db, user } = await requireUser();
  const { data: existing } = await db.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (existing) redirect("/dashboard"); // already set up

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-12 sm:px-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-stone-400">Step 1 of 2</p>
        <h1 className="text-3xl font-bold">Set up your portfolio</h1>
        <p className="text-stone-600 dark:text-stone-400">
          Choose your address and introduce yourself. You can add your bio, experience and links later.
        </p>
      </div>
      <ProfileForm mode="create" userId={user.id} />
    </main>
  );
}
