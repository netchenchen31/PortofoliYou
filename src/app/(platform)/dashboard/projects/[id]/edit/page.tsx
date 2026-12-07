import type { Metadata } from "next";
import Link from "next/link";
import { requireProfile } from "@/lib/supabase-server";
import type { Project } from "@/lib/types";
import ProjectForm from "../../ProjectForm";

export const metadata: Metadata = { title: "Edit project" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function EditProjectPage({ params }: PageProps<"/dashboard/projects/[id]/edit">) {
  const { db, profile } = await requireProfile();
  const { id } = await params;

  const { data, error } = UUID.test(id)
    ? await db.from("projects").select("*").eq("id", id).eq("owner_id", profile.id).maybeSingle()
    : { data: null, error: null };
  if (error) throw new Error(error.message);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-12 sm:px-8">
      {data ? (
        <>
          <h1 className="text-3xl font-bold">Edit project</h1>
          <ProjectForm project={data as Project} userId={profile.id} />
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold">Project not found</h1>
          <Link href="/dashboard" className="underline">Back to dashboard</Link>
        </>
      )}
    </main>
  );
}
