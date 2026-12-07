// Your personal details, shown on Home and About.
// This is NOT in the database (the schema only stores projects and contact
// messages), so you change it by editing this file.

export const PROFILE = {
  name: "Nethania", // short name: "Hi, I'm Nethania." on Home, initials, link previews
  fullName: "Nethania Chenliasari Lovpinna",
  nickname: "Chenchen",
  headline: "Hybrid filmmaker · Animator · Illustrator · Researcher",
  intro: "A visual storyteller blending live action, 2D animation and AI, across film, design, content and research.",
  heroImage: "/dummy/hero.svg", // big photo at the top of Home (image link)
  photo: null as string | null, // image URL, or null to show initials

  // About page (from CV2026). Private details (address, phone, birthdate) are
  // deliberately left out: this page is public.
  bio:
    "I'm Nethania Chenliasari Lovpinna, Chenchen to most people: an Indonesian filmmaker " +
    "and researcher based in Busan. I'm an MFA candidate in Visual Contents (Film, Animation " +
    "and VFX) at Dongseo University, fully funded by the Global Korea Scholarship. My practice " +
    "and research focus on hybrid cinema, where live action, hand-drawn 2D animation and " +
    "AI-generated animation meet, with a focus on character-based emotional depth. I also work " +
    "across illustration, concept art, character design and brand content.",
  skills: [
    "Film direction",
    "Short-film production",
    "Hybrid filmmaking (live action + 2D)",
    "AI filmmaking: Higgsfield, Kling, GPT, Gemini",
    "Prompt engineering",
    "Illustration & concept art",
    "Character design",
    "2D animation",
    "3D modeling, rigging & animation",
    "Video editing",
    "Short-form content (TikTok, Reels)",
    "Brand content",
    "Academic writing & presenting",
    "Photoshop · Premiere Pro · Procreate · Canva",
  ],
  experience: [
    {
      title: "Content Creator",
      place: "AROMATICA · Busan (remote)",
      period: "Nov 2026 – now",
      detail: "Short-form promotional videos for TikTok and Instagram Reels.",
    },
    {
      title: "Graduate Student Researcher",
      place: "Graduate School of Arts and Culture, Dongseo University",
      period: "Aug 2025 – now",
      detail: "Hybrid cinema, human–AI emotional engagement and AI-generated animation; presented at ICCT 2026.",
    },
    {
      title: "AI Filmmaking Intern",
      place: "Studio Kay (Anchor Project Group) · Busan",
      period: "Jul 2026",
      detail: "Developed the AI short film TO/DAY: Outstanding Visual Achievement and a MORPHÉ Official Selection.",
    },
    {
      title: "Teaching Assistant, Film Lighting Skill and Application",
      place: "Dongseo University",
      period: "Mar – Jun 2026",
      detail: "Guided film and VFX students through their graduation short films.",
    },
    {
      title: "English Instructor (Volunteer)",
      place: "Yangjeong High School, 2024 YJ Global Meeting & Forum · Busan",
      period: "Nov – Dec 2024",
      detail: "One of eight international students selected to lead English discussions.",
    },
    {
      title: "Content Creator",
      place: "COSRX · Busan (remote)",
      period: "Dec 2022 – Jun 2023",
      detail: "TikTok campaign content.",
    },
    {
      title: "Freelance Graphic Designer",
      place: "Fiverr (remote)",
      period: "Jun 2019 – Aug 2025",
      detail: "Graphic design and creative content for international clients.",
    },
  ] as { title: string; place: string; period?: string; detail?: string }[],
  education: [
    {
      title: "MFA, Visual Contents (Film, Animation and VFX)",
      place: "Dongseo University, Busan",
      period: "Aug 2025 – Jul 2027 (expected)",
      detail: "Thesis: an AI-assisted 2D animation workflow for live-action film (Project Soto). GKS-G 2024 scholar.",
    },
    {
      title: "Korean Language Program",
      place: "Dongseo University, Busan",
      period: "Sep 2024 – Aug 2025",
    },
    {
      title: "B.Eng., Digital Contents (Animation & VFX), exchange",
      place: "Dongseo University, Busan",
      period: "Sep 2021 – Jun 2023",
    },
    {
      title: "B.Des., International Digital Media (Animation and Game Development)",
      place: "Petra Christian University, Surabaya",
      period: "Aug 2019 – Jun 2023",
      detail: "Graduation project: Returner of Ancestor (short animation).",
    },
  ] as { title: string; place: string; period?: string; detail?: string }[],
  awards: [
    "Official Selection, MORPHÉ International Independent Film Festival: TO/DAY (2026)",
    "Outstanding Visual Achievement, Studio Kay: TO/DAY (2026)",
    "Global Korea Scholarship (GKS-G) 2024, NIIED",
    "Paper: “The Human Touch vs. AI”, ICCT 2026 (with S. Cho)",
  ],
  languages: ["Indonesian (native)", "English (full professional, IELTS 6.5)", "Korean (TOPIK 3)"],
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
