// Your personal details, shown on Home and About.
// This is NOT in the database (the schema only stores projects and contact
// messages), so you change it by editing this file.

export const PROFILE = {
  name: "Nethania", // short name: "Hi, I'm Nethania." on Home, initials, link previews
  fullName: "Nethania Chenliasari Lovpinna",
  nickname: "Chenchen",
  headline: "Filmmaker · Animator · Designer · Researcher",
  intro: "A visual storyteller across film, animation, design, and more.",
  heroImage: "/dummy/hero.svg", // big photo at the top of Home (image link)
  photo: null as string | null, // image URL, or null to show initials

  // About page
  bio:
    "I'm Nethania Chenliasari Lovpinna, Chenchen to most people: an Indonesian visual " +
    "storyteller based in Korea. I study Visual Contents (Film, Animation and VFX) at " +
    "Dongseo University, and I work across film, animation, design, content creation " +
    "and research. Same work, different perspectives: tell me what brings you here and " +
    "I'll show you what matters to you.",
  // TODO(owner): replace with your real skills (e.g. from LinkedIn)
  skills: ["Filmmaking", "Animation", "VFX", "Design", "Content creation", "Research"],
  // TODO(owner): add your jobs, internships, clubs or volunteer work.
  // Each one: { title, place, period, detail }. While empty, the Experience box is hidden.
  experience: [] as { title: string; place: string; period?: string; detail?: string }[],
  education: [
    {
      title: "Visual Contents (Film, Animation and VFX)",
      place: "Dongseo University, Busan, Korea",
      period: "", // TODO(owner): e.g. "2023 – now"
    },
  ],
  // Link to your CV, e.g. a Google Drive "Anyone with the link" PDF.
  // Leave as null to show "CV coming soon" instead of the download button.
  cvUrl: null as string | null,

  // Shown in the footer on every page. Any link left as null is hidden.
  email: "nethaniachenliasari31@gmail.com" as string | null,
  links: [
    { label: "Instagram", url: "https://www.instagram.com/netchenchen" as string | null },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/netchenchen" as string | null },
    { label: "YouTube", url: "https://www.youtube.com/@netchenchen" as string | null },
  ],
};

// "Your Name" → "YN" (used when there's no photo)
export function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
