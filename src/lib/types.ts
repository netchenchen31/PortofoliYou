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

export type Project = {
  id: string;
  owner_id: string; // the profile this project belongs to
  title: string;
  year: number;
  category: Category[]; // one or more, no priority order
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
