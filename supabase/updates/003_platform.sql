-- =====================================================================
-- UPDATE 003 — turn PortofoliYou into a platform (many users, each with
-- their own portfolio at portofoliyou/<username>).
--
-- Run ONCE, after 001 and 002, and only when switching the live site to
-- the platform version. Supabase -> SQL Editor -> New query -> paste -> Run.
--
-- BEFORE RUNNING: your own account must already exist
-- (Authentication -> Users). This update makes the OLDEST account the
-- owner of every existing project and message, and creates its profile
-- ("chenchen") from the details that used to live in src/lib/profile.ts.
-- Safe: existing projects and messages are kept.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PROFILES — one per user; this is the "About" + footer content.
-- ---------------------------------------------------------------------
create table public.profiles (
  -- Same id as the login account, so "my profile" = "my account".
  id uuid primary key references auth.users (id) on delete cascade,

  -- Web address of the portfolio: portofoliyou/<username>.
  -- Lowercase letters, numbers, - and _; 3–30 long; not a word the site uses.
  username text not null unique check (
    username ~ '^[a-z0-9_-]{3,30}$'
    and username not in ('about', 'admin', 'api', 'contact', 'dashboard', 'explore', 'help',
      'icon', 'interests', 'login', 'logout', 'onboarding', 'opengraph-image', 'portofoliyou',
      'privacy', 'projects', 'settings', 'signup', 'terms', 'u', 'www')
  ),

  full_name    text not null check (length(trim(full_name)) between 1 and 100),
  short_name   text check (length(short_name) <= 40),   -- "Hi, I'm <short_name>." on the portfolio home
  nickname     text check (length(nickname) <= 40),
  headline     text check (length(headline) <= 120),
  intro        text check (length(intro) <= 300),       -- one line under "Hi, I'm …"
  bio          text check (length(bio) <= 2000),
  photo_url    text,                                    -- profile photo (image link)
  hero_url     text,                                    -- big photo on the portfolio home (image link)
  cv_url       text,
  public_email text check (length(public_email) <= 254), -- shown in the footer; optional

  links      jsonb  not null default '[]', -- [{ "label": "Instagram", "url": "https://…" }, …]
  skills     text[] not null default '{}',
  languages  text[] not null default '{}',
  awards     text[] not null default '{}',
  experience jsonb  not null default '[]', -- [{ "title", "place", "period", "detail" }, …]
  education  jsonb  not null default '[]', -- same shape as experience

  created_at timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- 2. OWNERS — every project and contact message belongs to one profile.
-- ---------------------------------------------------------------------
alter table public.projects
  add column owner_id uuid references public.profiles (id) on delete cascade;
alter table public.contact_submissions
  add column owner_id uuid references public.profiles (id) on delete cascade;

create index projects_owner_idx on public.projects (owner_id);
create index contact_owner_idx  on public.contact_submissions (owner_id);


-- ---------------------------------------------------------------------
-- 3. MOVE THE EXISTING PORTFOLIO TO ITS OWNER (the oldest account)
-- ---------------------------------------------------------------------
do $$
declare
  first_user uuid;
begin
  select id into first_user from auth.users order by created_at limit 1;
  if first_user is null then
    raise exception 'Create your own account first (Authentication -> Users), then run this again.';
  end if;

  insert into public.profiles (id, username, full_name, short_name, nickname, headline, intro, bio,
    public_email, links, skills, languages, awards, experience, education)
  values (
    first_user,
    'chenchen',
    'Nethania Chenliasari Lovpinna',
    'Nethania',
    'Chenchen',
    'Hybrid filmmaker · Animator · Illustrator · Researcher',
    'A visual storyteller blending live action, 2D animation and AI, across film, design, content and research.',
    'I''m Nethania Chenliasari Lovpinna, Chenchen to most people: an Indonesian filmmaker and researcher based in Busan. I''m an MFA candidate in Visual Contents (Film, Animation and VFX) at Dongseo University, fully funded by the Global Korea Scholarship. My practice and research focus on hybrid cinema, where live action, hand-drawn 2D animation and AI-generated animation meet, with a focus on character-based emotional depth. I also work across illustration, concept art, character design and brand content.',
    'nethaniachenliasari31@gmail.com',
    '[{"label":"Instagram","url":"https://www.instagram.com/netchenchen"},
      {"label":"LinkedIn","url":"https://www.linkedin.com/in/netchenchen"},
      {"label":"YouTube","url":"https://www.youtube.com/@netchenchen"}]',
    array['Film direction','Short-film production','Hybrid filmmaking (live action + 2D)',
      'AI filmmaking: Higgsfield, Kling, GPT, Gemini','Prompt engineering','Illustration & concept art',
      'Character design','2D animation','3D modeling, rigging & animation','Video editing',
      'Short-form content (TikTok, Reels)','Brand content','Academic writing & presenting',
      'Photoshop · Premiere Pro · Procreate · Canva'],
    array['Indonesian (native)','English (full professional, IELTS 6.5)','Korean (TOPIK 3)'],
    array['Official Selection, MORPHÉ International Independent Film Festival: TO/DAY (2026)',
      'Outstanding Visual Achievement, Studio Kay: TO/DAY (2026)',
      'Global Korea Scholarship (GKS-G) 2024, NIIED',
      'Paper: “The Human Touch vs. AI”, ICCT 2026 (with S. Cho)'],
    '[{"title":"Content Creator","place":"AROMATICA · Busan (remote)","period":"Nov 2026 – now","detail":"Short-form promotional videos for TikTok and Instagram Reels."},
      {"title":"Graduate Student Researcher","place":"Graduate School of Arts and Culture, Dongseo University","period":"Aug 2025 – now","detail":"Hybrid cinema, human–AI emotional engagement and AI-generated animation; presented at ICCT 2026."},
      {"title":"AI Filmmaking Intern","place":"Studio Kay (Anchor Project Group) · Busan","period":"Jul 2026","detail":"Developed the AI short film TO/DAY: Outstanding Visual Achievement and a MORPHÉ Official Selection."},
      {"title":"Teaching Assistant, Film Lighting Skill and Application","place":"Dongseo University","period":"Mar – Jun 2026","detail":"Guided film and VFX students through their graduation short films."},
      {"title":"English Instructor (Volunteer)","place":"Yangjeong High School, 2024 YJ Global Meeting & Forum · Busan","period":"Nov – Dec 2024","detail":"One of eight international students selected to lead English discussions."},
      {"title":"Content Creator","place":"COSRX · Busan (remote)","period":"Dec 2022 – Jun 2023","detail":"TikTok campaign content."},
      {"title":"Freelance Graphic Designer","place":"Fiverr (remote)","period":"Jun 2019 – Aug 2025","detail":"Graphic design and creative content for international clients."}]',
    '[{"title":"MFA, Visual Contents (Film, Animation and VFX)","place":"Dongseo University, Busan","period":"Aug 2025 – Jul 2027 (expected)","detail":"Thesis: an AI-assisted 2D animation workflow for live-action film (Project Soto). GKS-G 2024 scholar."},
      {"title":"Korean Language Program","place":"Dongseo University, Busan","period":"Sep 2024 – Aug 2025"},
      {"title":"B.Eng., Digital Contents (Animation & VFX), exchange","place":"Dongseo University, Busan","period":"Sep 2021 – Jun 2023"},
      {"title":"B.Des., International Digital Media (Animation and Game Development)","place":"Petra Christian University, Surabaya","period":"Aug 2019 – Jun 2023","detail":"Graduation project: Returner of Ancestor (short animation)."}]'
  )
  on conflict (id) do nothing;

  update public.projects            set owner_id = first_user where owner_id is null;
  update public.contact_submissions set owner_id = first_user where owner_id is null;
end $$;

alter table public.projects            alter column owner_id set not null;
alter table public.contact_submissions alter column owner_id set not null;


-- ---------------------------------------------------------------------
-- 4. ACCESS RULES — everyone can view portfolios; each user can change
--    only their own profile and projects and read only their own messages.
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;

create policy "Anyone can view profiles"
  on public.profiles for select using (true);
create policy "Users create their own profile"
  on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "Users edit their own profile"
  on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "Users delete their own profile"
  on public.profiles for delete to authenticated using (id = auth.uid());

-- Projects: replace the single-admin rules with owner rules
drop policy if exists "Admin can add projects"    on public.projects;
drop policy if exists "Admin can edit projects"   on public.projects;
drop policy if exists "Admin can delete projects" on public.projects;
create policy "Users add their own projects"
  on public.projects for insert to authenticated with check (owner_id = auth.uid());
create policy "Users edit their own projects"
  on public.projects for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "Users delete their own projects"
  on public.projects for delete to authenticated using (owner_id = auth.uid());

-- Contact messages: anyone can send one to a portfolio; only its owner reads it
drop policy if exists "Admin can read contact messages" on public.contact_submissions;
create policy "Users read messages sent to them"
  on public.contact_submissions for select to authenticated using (owner_id = auth.uid());
-- ("Anyone can send a contact message" from schema.sql stays as it is.)
