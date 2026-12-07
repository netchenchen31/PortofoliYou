-- =====================================================================
-- UPDATE 004 — image uploads (Supabase Storage)
-- Run ONCE, after 003. Supabase -> SQL Editor -> New query -> paste -> Run.
--
-- Creates a public "media" storage bucket. Each user uploads into their
-- own folder (<their user id>/…) and can only add, replace or delete files
-- there. Anyone can view the images (they're shown on public portfolios).
-- Limits: 5 MB per file; JPG, PNG, WebP or GIF only.
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "Users upload into their own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users replace files in their own folder"
  on storage.objects for update to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users delete files in their own folder"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
