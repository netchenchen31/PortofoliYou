"use client";

import { createBrowserClient } from "@supabase/ssr";

// Uploading images from the dashboard straight to Supabase Storage (bucket
// "media", see supabase/updates/004_image_uploads.sql). Runs in the browser
// with the logged-in user's session, so the storage rules only let people
// upload into their own folder.

export const MAX_IMAGE_MB = 5;
const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
export const ACCEPT = Object.keys(TYPES).join(",");

let client: ReturnType<typeof createBrowserClient> | null = null;
function browserClient() {
  client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
  return client;
}

// Uploads one image into the user's folder and returns its public web address.
// Throws an Error with a friendly message if the file isn't allowed or the upload fails.
export async function uploadImage(file: File, userId: string): Promise<string> {
  const ext = TYPES[file.type];
  if (!ext) throw new Error(`“${file.name}” isn't a JPG, PNG, WebP or GIF image.`);
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) throw new Error(`“${file.name}” is bigger than ${MAX_IMAGE_MB} MB.`);

  const path = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const db = browserClient();
  const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
  if (error) {
    console.error("Upload failed:", error.message);
    throw new Error(`Couldn't upload “${file.name}”. Please try again.`);
  }
  return db.storage.from("media").getPublicUrl(path).data.publicUrl;
}
