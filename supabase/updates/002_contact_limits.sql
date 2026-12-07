-- =====================================================================
-- UPDATE 002 — anti-spam limits on contact messages
-- How to use: Supabase -> SQL Editor -> New query -> paste -> Run. Run ONCE
-- (after 001). Safe: existing messages are kept.
-- The site already checks these lengths; this makes the database refuse
-- oversized messages too, even if someone bypasses the site.
-- =====================================================================
alter table public.contact_submissions
  add constraint contact_name_length    check (length(name) <= 100),
  add constraint contact_email_length   check (length(email) <= 254),
  add constraint contact_message_length check (length(message) <= 5000),
  add constraint contact_project_type_allowed check (
    project_type is null
    or project_type in ('Film', 'Animation', 'Design', 'Content Creation', 'Research', 'Other')
  );
