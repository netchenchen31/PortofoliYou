// Shapes of the data, matching the tables in supabase/schema.sql.
// Keep these two files in sync if a field is ever added or changed.

export const CATEGORIES = [
  "Film",
  "Animation",
  "Design",
  "Content Creation",
  "Research",
] as const;

export type Category = (typeof CATEGORIES)[number];

// Creators can also add their OWN categories ("Other" in the project form),
// e.g. "Photography". Limits match supabase/updates/005_custom_categories.sql.
export const MAX_CUSTOM_CATEGORIES = 3;
export const MAX_CATEGORY_LENGTH = 30;

export function isStandardCategory(c: string): c is Category {
  return (CATEGORIES as readonly string[]).includes(c);
}

// Tidies a list of category names: trims spaces, removes characters that
// would break the database filter, matches "film" to "Film", drops duplicates.
export function cleanCategories(values: string[]): string[] {
  const out: string[] = [];
  for (const raw of values) {
    let c = raw.replace(/[{}",\\]/g, " ").replace(/\s+/g, " ").trim();
    if (!c) continue;
    c = CATEGORIES.find((s) => s.toLowerCase() === c.toLowerCase()) ?? c;
    if (!out.some((o) => o.toLowerCase() === c.toLowerCase())) out.push(c);
  }
  return out;
}

// Categories asked for in a page address (?category=…), safely limited.
export function categoriesFromUrl(value: string | string[] | undefined): string[] {
  return cleanCategories([value ?? []].flat()).filter((c) => c.length <= MAX_CATEGORY_LENGTH).slice(0, 5);
}

// All categories one creator uses: the five standard ones first (always),
// then their own categories found on their projects, A–Z.
export function portfolioCategories(projects: Pick<Project, "category">[]): string[] {
  const custom = cleanCategories(projects.flatMap((p) => p.category)).filter((c) => !isStandardCategory(c));
  return [...CATEGORIES, ...custom.sort((a, b) => a.localeCompare(b))];
}

export type Project = {
  id: string;
  owner_id: string; // the profile this project belongs to
  title: string;
  year: number;
  category: string[]; // one or more, no priority order; standard (CATEGORIES) or the creator's own
  thumbnail: string; // image URL
  description: string;
  role: string | null;
  tools: string | null;
  creative_process: string | null;
  final_result_media_url: string | null; // external link only (YouTube / Vimeo / Google Drive)
  featured: boolean;

  // Purpose-based detail pages (supabase/updates/001_detail_fields.sql).
  // Optional (?) so the site still works before that update is run.
  tagline?: string | null;
  tags?: string[];
  duration?: string | null;
  gallery?: string[]; // image links
  key_skills?: string | null; // For Recruiters
  responsibilities?: string | null; // For Recruiters
  contribution?: string | null; // For Collaborators
  production_experience?: string | null; // For Collaborators
  process_images?: string[]; // For Collaborators
};

export type ContactSubmission = {
  id: string;
  owner_id: string; // the profile the message was sent to
  name: string;
  email: string;
  project_type: string | null;
  message: string;
  submitted_at: string; // set automatically by the database
};

// One entry in Experience or Education
export type TimelineItem = { title: string; place: string; period?: string; detail?: string };

// A user's portfolio profile (table "profiles", supabase/updates/003_platform.sql)
export type Profile = {
  id: string; // same as the login account id
  username: string; // portfolio address: /<username>
  full_name: string;
  short_name: string | null; // "Hi, I'm <short_name>."
  nickname: string | null;
  headline: string | null;
  intro: string | null;
  bio: string | null;
  photo_url: string | null;
  hero_url: string | null;
  cv_url: string | null;
  public_email: string | null;
  links: { label: string; url: string }[];
  skills: string[];
  languages: string[];
  awards: string[];
  experience: TimelineItem[];
  education: TimelineItem[];
  created_at: string;
};

// Words the site itself uses, so they can't be usernames (same list as the database rule)
export const RESERVED_USERNAMES = [
  "about", "admin", "api", "contact", "dashboard", "explore", "help", "icon", "interests",
  "login", "logout", "onboarding", "opengraph-image", "portofoliyou", "privacy", "projects",
  "settings", "signup", "terms", "u", "www",
];
export const USERNAME_PATTERN = /^[a-z0-9_-]{3,30}$/;
