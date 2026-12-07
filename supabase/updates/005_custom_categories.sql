-- =====================================================================
-- UPDATE 005: creators can add their OWN categories to a project
-- ("Other" in the project form, e.g. "Photography").
--
-- Run ONCE, after 001–004. Supabase -> SQL Editor -> New query -> paste -> Run.
-- Safe: no projects are changed or deleted. It only relaxes the rule that
-- said a category must be one of the five standard ones.
-- =====================================================================

-- Old rule: categories must be Film / Animation / Design / Content Creation / Research
alter table public.projects drop constraint if exists projects_category_check;

-- New rule: 1 to 8 categories per project, each 1–30 characters,
-- and no characters that would break the website's category filter.
create or replace function public.valid_categories(c text[])
returns boolean
language sql
immutable
set search_path = ''
as $$
  select cardinality(c) between 1 and 8
     and not exists (
       select 1 from unnest(c) as x
       where length(trim(x)) not between 1 and 30
          or x ~ '[{}",\\]'
     );
$$;

alter table public.projects
  add constraint projects_category_check check (public.valid_categories(category));
