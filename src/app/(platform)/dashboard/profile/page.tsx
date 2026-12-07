import type { Metadata } from "next";
import { requireProfile } from "@/lib/supabase-server";
import ProfileForm from "../ProfileForm";

export const metadata: Metadata = { title: "Edit profile" };

export default async function EditProfilePage() {
  const { profile } = await requireProfile();
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-12 sm:px-8">
      <h1 className="text-3xl font-bold">Edit profile</h1>
      <ProfileForm mode="edit" profile={profile} userId={profile.id} />
    </main>
  );
}
