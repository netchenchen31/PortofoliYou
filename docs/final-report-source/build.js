// PortofoliYou — Final Report deck (Dec 8, 2026)
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const QRCode = require("qrcode");
const lu = require("react-icons/lu");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const IMG = path.join(__dirname, "img");
const CROP = path.join(__dirname, "crop");
fs.mkdirSync(CROP, { recursive: true });
const OUT = process.argv[2] || "PortofoliYou_Final_Report.pptx";
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "data.json"), "utf8"));

const THEME = {
  name: "PortofoliYou Paper",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1C1917", lt1: "FFFFFF", dk2: "57534E", lt2: "F7F4EF",
    accent1: "B4633B", accent2: "ECE5D8", accent3: "2F6B4F", accent4: "A86B12",
    accent5: "78716C", accent6: "D6D3D1", hlink: "B4633B", folHlink: "78716C",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "PortofoliYou — Final Report";
pres.author = "Nethania Chenliasari Lovpinna";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "Dark Title",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 4.6, h: 1.3, fontSize: 44, bold: true, color: C.background1, fontFace: "Cambria", valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.95, w: 4.4, h: 1.0, fontSize: 18, color: C.accent6, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Section",
  background: { color: C.accent1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.0, w: 8.4, h: 1.0, fontSize: 40, bold: true, color: C.background1, fontFace: "Cambria", valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.15, w: 8.4, h: 0.8, fontSize: 18, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "Content",
  background: { color: C.background2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.42, w: 9.0, h: 0.6, fontSize: 28, bold: true, color: C.text1, fontFace: "Cambria", valign: "top", align: "left", margin: 0 }, text: "" } },
    { text: { text: "PortofoliYou · Final Report", options: { x: 0.5, y: 5.25, w: 5, h: 0.25, fontSize: 9, color: C.accent5, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.25, w: 0.5, h: 0.25, fontSize: 9, color: C.accent5, align: "right" },
});

// ---------- helpers ----------
async function icon(Comp, hex = HEX.accent1) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
function kicker(s, text) {
  s.addText(text.toUpperCase(), { x: 0.5, y: 0.18, w: 6, h: 0.22, fontSize: 9, bold: true, color: C.accent1, charSpacing: 2, margin: 0, isTextBox: true, objectName: "kicker" });
}
function card(s, x, y, w, h, fill = C.background1, name = "card") {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: C.accent6, width: 0.75 }, objectName: name });
}
async function iconCircle(s, Comp, x, y, d = 0.48, fill = C.accent2, hex = HEX.accent1) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, objectName: "icon-bg" });
  s.addImage({ data: await icon(Comp, hex), x: x + d * 0.24, y: y + d * 0.24, w: d * 0.52, h: d * 0.52, objectName: "icon" });
}
// Crop an image from the top to the box's aspect ratio, then place it framed.
const cropped = {};
async function prep(file, aspect) {
  const key = file + aspect.toFixed(3);
  if (cropped[key]) return cropped[key];
  const src = path.join(IMG, file);
  const m = await sharp(src).metadata();
  let w = m.width, h = Math.round(m.width / aspect);
  if (h > m.height) { h = m.height; w = Math.round(h * aspect); }
  const out = path.join(CROP, file.replace(/\.png$/, "") + "-" + Math.round(aspect * 1000) + ".png");
  await sharp(src).extract({ left: Math.round((m.width - w) / 2), top: 0, width: w, height: h }).resize({ width: Math.min(w, 1600) }).png().toFile(out);
  return (cropped[key] = out);
}
async function shot(s, file, x, y, w, h, caption) {
  if (!fs.existsSync(path.join(IMG, file))) throw new Error("missing screenshot " + file);
  s.addShape(pres.shapes.RECTANGLE, { x: x - 0.04, y: y - 0.04, w: w + 0.08, h: h + 0.08, fill: { color: C.background1 }, line: { color: C.accent6, width: 0.75 }, shadow: { type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 }, objectName: "screenshot-frame" });
  s.addImage({ path: await prep(file, w / h), x, y, w, h, altText: caption || file, objectName: "screenshot" });
  if (caption) s.addText(caption, { x, y: y + h + 0.08, w, h: 0.25, fontSize: 10, color: C.text2, align: "center", margin: 0, isTextBox: true, objectName: "caption" });
}
function bullets(s, items, x, y, w, h, size = 14) {
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1, paraSpaceAfter: 6 } })), { x, y, w, h, fontSize: size, color: C.text1, valign: "top", margin: 0, isTextBox: true, objectName: "bullets" });
}
function txt(s, text, o) {
  s.addText(text, Object.assign({ margin: 0, isTextBox: true, color: C.text1, valign: "top" }, o));
}
const S1 = "1 · General Project Overview";
const S2 = "2 · Final Results & Service Status";
const S3 = "3 · Future Development & Service Plans";
const URL = "portofoli-you.vercel.app";

(async () => {
  let s;
  // ===== 1. Title =====
  pres.addSection({ title: "Opening" });
  s = pres.addSlide({ masterName: "Dark Title", sectionTitle: "Opening" });
  s.addText("PortofoliYou", { placeholder: "title" });
  s.addText("A portfolio platform that adapts to who's looking", { placeholder: "body" });
  txt(s, "FINAL REPORT · DECEMBER 8, 2026", { x: 0.6, y: 1.15, w: 4.5, h: 0.3, fontSize: 11, bold: true, color: C.accent1, charSpacing: 2 });
  txt(s, [
    { text: "Nethania Chenliasari Lovpinna (Chenchen)", options: { bold: true, breakLine: true } },
    { text: "MFA Visual Contents · Dongseo University" },
  ], { x: 0.6, y: 4.35, w: 4.5, h: 0.6, fontSize: 12, color: C.accent6 });
  await shot(s, "platform-home.png", 5.45, 1.55, 4.05, 2.53);
  txt(s, URL, { x: 5.45, y: 4.3, w: 4.05, h: 0.3, fontSize: 12, color: C.accent1, align: "center", bold: true });
  s.addNotes(`Hello everyone. My name is Nethania, but please call me Chenchen. Today I'm presenting the final report of my project, PortofoliYou: a portfolio platform that adapts to who's looking.
It is live right now at portofoli-you.vercel.app, and anyone can sign up today.
I'll go through three parts: first a general overview of the project, then the final results and the current service status, and finally my plans for the future.`);

  // ===== Section 1 =====
  pres.addSection({ title: S1 });
  s = pres.addSlide({ masterName: "Section", sectionTitle: S1 });
  s.addText("1  General Project Overview", { placeholder: "title" });
  s.addText("Overview · Objectives · Main features · Schedule · Tech & workflow", { placeholder: "body" });
  s.addNotes("Let's start with the general overview of the project.");

  // 2. Overview
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Project overview");
  s.addText("One link, and every visitor sees what matters", { placeholder: "title" });
  card(s, 0.5, 1.3, 4.3, 1.75);
  await iconCircle(s, lu.LuCircleAlert, 0.72, 1.5, 0.48, C.accent2);
  txt(s, "The problem", { x: 1.35, y: 1.55, w: 3.3, h: 0.35, fontSize: 15, bold: true });
  txt(s, "Creative students work across film, animation, design, content and research. One portfolio shows everything to everyone, so recruiters, collaborators and professors all dig through the same pile.", { x: 0.75, y: 2.05, w: 3.85, h: 0.95, fontSize: 12, color: C.text2 });
  card(s, 0.5, 3.2, 4.3, 1.85);
  await iconCircle(s, lu.LuLightbulb, 0.72, 3.4, 0.48, C.accent2);
  txt(s, "The solution", { x: 1.35, y: 3.45, w: 3.3, h: 0.35, fontSize: 15, bold: true });
  txt(s, "PortofoliYou asks visitors \"What brings you here?\" and shows only the relevant work. Since the final phase it is a platform: anyone can sign up and get their own portfolio at /username.", { x: 0.75, y: 3.95, w: 3.85, h: 1.0, fontSize: 12, color: C.text2 });
  const stats = [["≤ 3", "clicks to relevant work"], ["5", "disciplines: Film, Animation, Design, Content, Research"], ["4", "visitor purposes"], ["1", "link per creator: /username"]];
  for (let i = 0; i < 4; i++) {
    const x = 5.1 + (i % 2) * 2.25, y = 1.3 + Math.floor(i / 2) * 1.9;
    card(s, x, y, 2.1, 1.75, C.background1, "stat");
    txt(s, stats[i][0], { x: x + 0.2, y: y + 0.2, w: 1.7, h: 0.75, fontSize: 36, bold: true, color: C.accent1, fontFace: "Cambria" });
    txt(s, stats[i][1], { x: x + 0.2, y: y + 0.95, w: 1.75, h: 0.7, fontSize: 11, color: C.text2 });
  }
  s.addNotes(`Here is the problem. Students like me work across many fields: film, animation, design, content creation and research. But a normal portfolio shows everything to everyone. A recruiter, a collaborator and a professor all have to dig through the same pile to find what they care about.
My solution is PortofoliYou. When a visitor arrives, it asks one question: "What brings you here?" Then it shows only the work that is relevant to them.
At the midterm it was my personal portfolio. For the final, I turned it into a platform: anyone can sign up and get their own portfolio at their own link.
The key target: a visitor reaches relevant work in three clicks or less.`);

  // 3. Objectives
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Objectives");
  s.addText("Four goals guided every decision", { placeholder: "title" });
  const goals = [
    [lu.LuMousePointerClick, "Relevant in ≤ 3 clicks", "Visitors pick a purpose and a category, then land on matching work, with no endless scrolling."],
    [lu.LuUsers, "Anyone can publish", "Sign up with email, choose a username, and get a working portfolio at /username in minutes."],
    [lu.LuLayoutDashboard, "Easy to manage, no code", "A personal dashboard to add, edit, feature and delete projects and upload images."],
    [lu.LuShieldCheck, "Safe and private", "Each user can only change their own data. No visitor tracking: the purpose lives only in the URL."],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.28;
    card(s, x, 1.35, 2.12, 3.55);
    await iconCircle(s, goals[i][0], x + 0.22, 1.6, 0.6);
    txt(s, goals[i][1], { x: x + 0.22, y: 2.38, w: 1.75, h: 0.65, fontSize: 15, bold: true, fontFace: "Cambria" });
    txt(s, goals[i][2], { x: x + 0.22, y: 3.1, w: 1.72, h: 1.7, fontSize: 12, color: C.text2 });
  }
  s.addNotes(`I set four objectives.
One: relevant work in three clicks or less.
Two: anyone can publish. You sign up, choose a username and you have a portfolio.
Three: easy to manage without code. Everything is done in a dashboard.
Four: safe and private. Users can only change their own data, and I don't track visitors at all. The visitor's purpose is only stored in the page address.`);

  // 4. Main features & contents
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Main features and contents");
  s.addText("What PortofoliYou offers", { placeholder: "title" });
  const feats = [
    [lu.LuCompass, "\"What brings you here?\"", "Hiring, collaborating, academic or exploring: each purpose opens a different path."],
    [lu.LuLayoutGrid, "Filtered project lists", "One tap on a category opens matching projects, newest first."],
    [lu.LuFileText, "Purpose-based detail", "Recruiters see skills and role; collaborators see process and contribution."],
    [lu.LuUserPlus, "Accounts & own portfolio", "Email sign-up, onboarding, a public page at /username."],
    [lu.LuImageUp, "Dashboard & uploads", "Manage projects and profile; upload JPG/PNG/WebP/GIF up to 5 MB."],
    [lu.LuMail, "About & contact inbox", "Profile, skills, experience, CV; messages arrive in the owner's dashboard."],
  ];
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + (i % 3) * 3.03, y = 1.3 + Math.floor(i / 3) * 1.92;
    card(s, x, y, 2.88, 1.78);
    await iconCircle(s, feats[i][0], x + 0.2, y + 0.22, 0.5);
    txt(s, feats[i][1], { x: x + 0.82, y: y + 0.3, w: 1.95, h: 0.4, fontSize: 13, bold: true, valign: "middle" });
    txt(s, feats[i][2], { x: x + 0.2, y: y + 0.88, w: 2.5, h: 0.82, fontSize: 11.5, color: C.text2 });
  }
  s.addNotes(`These are the main features.
First, the question "What brings you here?", with four purposes: hiring, collaborating, academic, or just exploring.
Second, filtered project lists. One tap on a category opens the matching projects.
Third, the project detail page changes depending on the purpose. Recruiters see skills and role. Collaborators see the process and my contribution.
Fourth, accounts: anyone can sign up and get their own portfolio.
Fifth, a dashboard to manage everything, including image uploads.
And sixth, an About page and a contact form. Messages go straight into the owner's dashboard.`);

  // 5. Schedule
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Development schedule");
  s.addText("From setup to a live platform", { placeholder: "title" });
  const tl = [
    ["Sep 29", "Phase 1", "Next.js project, Tailwind, database design (Supabase schema)"],
    ["Oct 6", "Phases 2–3", "All screens, Supabase connection, admin dashboard, deploy; visitor-flow redesign"],
    ["Oct 19–20", "Midterm", "Progress report; personal portfolio live"],
    ["Dec 7", "Phase 4", "Polish & security, real profile, platform with accounts, image uploads: live"],
    ["Dec 8", "Final", "Final report and live demo"],
  ];
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 2.15, w: 8.2, h: 0, line: { color: C.accent6, width: 2 }, objectName: "timeline" });
  for (let i = 0; i < 5; i++) {
    const x = 0.5 + i * 1.83;
    const done = i < 4;
    s.addShape(pres.shapes.OVAL, { x: x + 0.29, y: 2.0, w: 0.3, h: 0.3, fill: { color: done ? C.accent1 : C.background1 }, line: { color: C.accent1, width: 2 }, objectName: "milestone" });
    txt(s, tl[i][0], { x, y: 1.4, w: 1.7, h: 0.4, fontSize: 16, bold: true, fontFace: "Cambria", color: C.accent1 });
    card(s, x, 2.6, 1.7, 2.3);
    txt(s, tl[i][1], { x: x + 0.15, y: 2.75, w: 1.45, h: 0.35, fontSize: 13, bold: true });
    txt(s, tl[i][2], { x: x + 0.15, y: 3.15, w: 1.42, h: 1.65, fontSize: 11, color: C.text2 });
  }
  s.addNotes(`This is the development schedule.
I started on September 29th with Phase 1: setting up the project and designing the database.
On October 6th I built all the screens, connected the database, made the admin dashboard and deployed. I also redesigned the visitor flow on the same day.
On October 19th and 20th I did the midterm report. At that point it was my personal portfolio.
Then on December 7th came Phase 4: polish and security, my real profile from my CV, and the big change: turning it into a platform with accounts and image uploads. It went live the same day.
And today, December 8th, is the final presentation.`);

  // 6. Tech & architecture
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Other relevant information");
  s.addText("Technology and architecture", { placeholder: "title" });
  const boxes = [
    [0.5, lu.LuMonitorSmartphone, "Visitors & creators", "Any browser, phone or laptop. Light and dark mode follow the device."],
    [3.55, lu.LuGlobe, "Next.js on Vercel", "Pages and server actions in TypeScript + Tailwind CSS. Auto-deploy on every push to GitHub."],
    [6.6, lu.LuDatabase, "Supabase", "Postgres database, Auth (email + password), Storage for images. Access rules in the database (RLS)."],
  ];
  for (const [x, ic, t, d] of boxes) {
    card(s, x, 1.35, 2.9, 2.15);
    await iconCircle(s, ic, x + 0.2, 1.55, 0.55);
    txt(s, t, { x: x + 0.9, y: 1.6, w: 1.9, h: 0.45, fontSize: 14, bold: true, valign: "middle" });
    txt(s, d, { x: x + 0.2, y: 2.25, w: 2.55, h: 1.2, fontSize: 11.5, color: C.text2 });
  }
  for (const x of [3.4, 6.45]) s.addShape(pres.shapes.RIGHT_ARROW, { x, y: 2.3, w: 0.15, h: 0.25, fill: { color: C.accent1 }, line: { type: "none" }, objectName: "arrow" });
  card(s, 0.5, 3.75, 9.0, 1.2, C.accent2);
  txt(s, [
    { text: "Why these tools? ", options: { bold: true } },
    { text: "All have free tiers, need no server to maintain, and update the live site without a redeploy when a creator edits content. Code lives in GitHub; database changes are numbered SQL files (001–005) so every step can be repeated." },
  ], { x: 0.75, y: 3.92, w: 8.5, h: 0.9, fontSize: 12.5, color: C.text1, valign: "middle" });
  s.addNotes(`A bit about the technology.
Visitors and creators use any browser. The website is built with Next.js and Tailwind CSS and hosted on Vercel. Every time I push code to GitHub, Vercel deploys it automatically.
The data lives in Supabase: a Postgres database, login accounts, and storage for images. The access rules are inside the database itself, so even if someone tries to cheat from the browser, they cannot change another person's data.
I chose these tools because they are free to start, I don't need to maintain a server, and content changes show up on the live site immediately.`);

  // 7. AI-assisted development
  s = pres.addSlide({ masterName: "Content", sectionTitle: S1 });
  kicker(s, "Other relevant information");
  s.addText("How it was built: AI-assisted, human-directed", { placeholder: "title" });
  card(s, 0.5, 1.3, 4.35, 3.7);
  await iconCircle(s, lu.LuBot, 0.72, 1.5, 0.5);
  txt(s, "Claude Code as a coding partner", { x: 1.35, y: 1.55, w: 3.4, h: 0.4, fontSize: 14, bold: true, valign: "middle" });
  bullets(s, [
    "A project rule file (CLAUDE.md) is the spec: scope, screens, privacy rules, phases",
    "One screen or feature at a time, then exact steps to test it",
    "Every change tested in a real browser before it went live",
    "24 commits on GitHub, each one a small, explained step",
  ], 0.75, 2.15, 3.9, 2.8, 12.5);
  card(s, 5.15, 1.3, 4.35, 3.7);
  await iconCircle(s, lu.LuUserCheck, 5.37, 1.5, 0.5);
  txt(s, "Decisions I made", { x: 6.0, y: 1.55, w: 3.4, h: 0.4, fontSize: 14, bold: true, valign: "middle" });
  bullets(s, [
    "The visitor flow: pick a purpose, then one tap on a category (no extra \"Show\" button)",
    "Warm paper design, dark mode follows the visitor's device",
    "Turning the portfolio into a platform for everyone",
    "Image uploads instead of only links; what stays out of scope (payments, chat, tracking)",
  ], 5.4, 2.15, 3.9, 2.8, 12.5);
  s.addNotes(`I'm new to web development; my background is old C++. So I built this with an AI coding partner, Claude Code.
The way it works: I wrote a rule file that acts as the specification: the scope, the screens, the privacy rules and the phases. We built one screen at a time, and after each one I got exact steps to test it. Every change was tested in a real browser before going live.
But the decisions were mine: the visitor flow, the design, turning it into a platform, adding image uploads, and also what stays out of scope, like payments, chat and tracking.`);

  // ===== Section 2 =====
  pres.addSection({ title: S2 });
  s = pres.addSlide({ masterName: "Section", sectionTitle: S2 });
  s.addText("2  Final Results & Service Status", { placeholder: "title" });
  s.addText("What was built · How it works · Where it stands today", { placeholder: "body" });
  s.addNotes("Now the second part: the final development results and the current service status.");

  // 8. Results at a glance
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Final development results");
  s.addText("From personal portfolio to live platform", { placeholder: "title" });
  const nums = [["4 / 4", "completion tests passed on the live site"], ["15", "screens: 6 platform + 7 portfolio + 2 dashboard forms"], ["5", "database updates, run once each"], ["24", "commits from setup to launch"]];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + i * 2.28;
    card(s, x, 1.3, 2.12, 1.45, C.background1, "stat");
    txt(s, nums[i][0], { x: x + 0.18, y: 1.42, w: 1.8, h: 0.6, fontSize: 30, bold: true, color: C.accent1, fontFace: "Cambria" });
    txt(s, nums[i][1], { x: x + 0.18, y: 2.05, w: 1.8, h: 0.62, fontSize: 10.5, color: C.text2 });
  }
  const rows = [
    ["", "Midterm (Oct 20)", "Final (Dec 8)"],
    ["Who can use it", "Only me (one portfolio)", "Anyone: sign up → /username"],
    ["Managing content", "One admin account", "Own dashboard per user, per-owner access rules"],
    ["Images", "Links only", "Upload from the computer (5 MB) or paste a link"],
    ["Profile & About", "Placeholder text", "Real profile, editable in the dashboard"],
    ["Polish & security", "Basic", "Security headers, spam trap, 404, loading, link previews"],
  ];
  s.addTable(rows.map((r, ri) => r.map((c, ci) => ({ text: c, options: { bold: ri === 0 || ci === 0, color: ri === 0 ? C.background1 : ci === 2 ? C.accent3 : C.text1, fill: { color: ri === 0 ? C.text1 : ri % 2 ? C.background1 : C.background2 } } }))), {
    x: 0.5, y: 2.95, w: 9.0, colW: [1.9, 2.8, 4.3], rowH: 0.34, fontSize: 11, border: { type: "solid", color: HEX.accent6, pt: 0.5 }, margin: [0.03, 0.1, 0.03, 0.1], valign: "middle", objectName: "midterm-vs-final",
  });
  s.addNotes(`Here are the final results at a glance.
All four completion tests passed on the live site. There are fifteen screens in total, five database updates, and twenty-four commits.
The table shows what changed since the midterm. At the midterm, only I could use it. Now anyone can sign up. Instead of one admin account, every user has their own dashboard. Images can now be uploaded directly, not only linked. The profile is real and editable. And I added security and polish: security headers, a spam trap on the contact form, a friendly 404 page, loading screens and link previews.`);

  // 9. Visitor flow
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features · visitor flow");
  s.addText("Relevant work in three clicks", { placeholder: "title" });
  const flow = [["portfolio-home.png", "1  Choose a purpose"], ["interests.png", "2  Tap one category"], ["list-film.png", "3  See matching projects"]];
  for (let i = 0; i < 3; i++) await shot(s, flow[i][0], 0.55 + i * 3.05, 1.3, 2.8, 1.75 * 1.0, flow[i][1]);
  card(s, 0.5, 3.6, 9.0, 1.4, C.accent2);
  txt(s, [
    { text: "Academic visitors ", options: { bold: true } }, { text: "go straight to Research projects; ", options: {} },
    { text: "explorers ", options: { bold: true } }, { text: "see everything. ", options: {} },
    { text: "\"Edit selection\" ", options: { bold: true } }, { text: "goes back one step. Projects with several categories appear in each of them. If nothing matches, a friendly empty state links back.", options: {} },
  ], { x: 0.75, y: 3.75, w: 8.5, h: 1.1, fontSize: 12.5, valign: "middle" });
  s.addNotes(`This is the visitor flow on my own portfolio, slash netchenchen.
Step one: the visitor chooses a purpose, for example "I'm hiring".
Step two: they tap one category, for example Film. There's no extra "Show" button; one tap opens the list.
Step three: they see only the matching projects, newest first.
Academic visitors go straight to research projects, and explorers see everything. So in every case, relevant work is reached in three clicks or less.`);

  // 10. Purpose-based detail
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features · project detail");
  s.addText("The same project, told for each visitor", { placeholder: "title" });
  await shot(s, "detail-hiring.png", 0.55, 1.3, 4.3, 2.7, "Recruiter view: key skills, responsibilities, duration");
  await shot(s, "detail-collab.png", 5.15, 1.3, 4.3, 2.7, "Collaborator view: process, contribution, production experience");
  txt(s, "Videos play from YouTube, Vimeo or Google Drive links; an invalid link falls back to the thumbnail. Each detail page also suggests the next project.", { x: 0.55, y: 4.55, w: 8.9, h: 0.5, fontSize: 12, color: C.text2, align: "center" });
  s.addNotes(`The project detail page changes with the purpose.
On the left is what a recruiter sees: key skills, responsibilities and duration, the things you need to make a hiring decision.
On the right is what a collaborator sees: the process, my contribution and production experience, so they know how I work.
Videos are embedded from YouTube, Vimeo or Google Drive. If the link doesn't work, the thumbnail is shown instead.`);

  // 11. Platform: sign up → onboarding → dashboard
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features · platform");
  s.addText("Anyone can get a portfolio in minutes", { placeholder: "title" });
  const pf = [["signup.png", "1  Sign up with email"], ["onboarding.png", "2  Pick a username"], ["dashboard-new.png", "3  Own dashboard"]];
  for (let i = 0; i < 3; i++) await shot(s, pf[i][0], 0.55 + i * 3.05, 1.3, 2.8, 1.75, pf[i][1]);
  card(s, 0.5, 3.6, 9.0, 1.4, C.accent2);
  txt(s, [
    { text: "Platform home ", options: { bold: true } }, { text: "explains how it works and lists every portfolio. ", options: {} },
    { text: "Usernames ", options: { bold: true } }, { text: "are checked: 3–30 lowercase letters, numbers, - or _, unique, and not a word the site uses (like \"login\"). ", options: {} },
    { text: "Old links ", options: { bold: true } }, { text: "from the midterm (/projects, /about) still work and redirect to /netchenchen.", options: {} },
  ], { x: 0.75, y: 3.75, w: 8.5, h: 1.1, fontSize: 12.5, valign: "middle" });
  s.addNotes(`This is the biggest change for the final: PortofoliYou is now a platform.
Step one: a new user signs up with email and password.
Step two: they pick a username and fill in the basics.
Step three: they land in their own dashboard, and their portfolio is already live at slash their username.
Usernames are checked, so nobody can take a word the site itself uses, like "login". And the old links from my midterm still work; they redirect to my portfolio.`);

  // 12. Dashboard & uploads
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features · dashboard");
  s.addText("Managing a portfolio without code", { placeholder: "title" });
  await shot(s, "dashboard.png", 0.55, 1.3, 4.6, 2.875, "Projects, featured toggle, edit / delete, messages");
  await shot(s, "upload.png", 5.45, 1.3, 4.0, 2.5, "Upload image: preview right away");
  bullets(s, [
    "On their own portfolio, creators see an Edit bar (visitors don't)",
    "Delete asks first; save is blocked if title, category or description is empty",
    "Edit profile: bio, skills, experience, education, CV, links",
  ], 5.45, 4.15, 4.05, 0.95, 11.5);
  s.addNotes(`In the dashboard, a creator manages everything without code.
They can add, edit and delete projects, mark projects as featured for their home page, and read messages that visitors sent them.
For images, they can upload directly from their computer: JPG, PNG, WebP or GIF up to five megabytes. The preview appears immediately.
And when creators look at their own portfolio while logged in, the site recognises them and shows a small bar with an "Edit this project" button. Visitors never see it. There are safety checks too: delete asks for confirmation, and you can't save a project without a title, category and description.`);

  // 13. Implemented features table
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features and functionalities");
  s.addText("Everything in scope is built and tested", { placeholder: "title" });
  const ft = [
    ["Area", "Implemented", "Status"],
    ["Visitor flow", "Purpose choice, category picker (incl. creators' own categories), filtered list, empty state", "Live"],
    ["Project detail", "Recruiter / collaborator panels, video embed, gallery, next project, not-found page", "Live"],
    ["About & Contact", "Profile, skills, experience, education, CV; form with inline errors and confirmation", "Live"],
    ["Accounts", "Sign up, log in, log out, onboarding with username rules", "Live"],
    ["Dashboard", "Add / edit / delete / feature projects, edit profile, read messages; owner-only edit bar on the portfolio", "Live"],
    ["Media", "Image uploads (5 MB, own folder) or links; video by YouTube / Vimeo / Drive link", "Live"],
    ["Quality", "Mobile layout, dark mode, loading screens, 404, link previews, favicon", "Live"],
  ];
  s.addTable(ft.map((r, ri) => r.map((c, ci) => ({ text: c, options: { bold: ri === 0 || ci === 0 || (ci === 2), color: ri === 0 ? C.background1 : ci === 2 ? C.accent3 : C.text1, align: ci === 2 ? "center" : "left", fill: { color: ri === 0 ? C.text1 : ri % 2 ? C.background1 : C.background2 } } }))), {
    x: 0.5, y: 1.3, w: 9.0, colW: [1.7, 6.3, 1.0], rowH: 0.42, fontSize: 11.5, border: { type: "solid", color: HEX.accent6, pt: 0.5 }, margin: [0.03, 0.1, 0.03, 0.1], valign: "middle", objectName: "features-table",
  });
  s.addNotes(`Here's the full list of implemented features. Everything in the planned scope is built, tested and live: the visitor flow, the project detail page, About and Contact, accounts, the dashboard, media, and quality details like the mobile layout, dark mode and the 404 page.`);

  // 14. Security & privacy
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Implemented features · security and privacy");
  s.addText("Safe by design", { placeholder: "title" });
  const sec = [
    [lu.LuLock, "Per-owner database rules", "Row-level security: users change only their own profile and projects and read only messages sent to them."],
    [lu.LuFolderLock, "Private upload folders", "Each user can upload only into their own storage folder; 5 MB and image types only."],
    [lu.LuShield, "Security headers", "Blocks clickjacking and content sniffing; HTTPS enforced; no server fingerprint."],
    [lu.LuBan, "Spam protection", "Hidden spam-trap field and length limits, checked in the browser and again in the database."],
    [lu.LuEyeOff, "No visitor tracking", "No analytics or cookies for visitors; the purpose exists only in the page address."],
    [lu.LuKeyRound, "Protected dashboard", "Every dashboard page and action checks the login; dashboard pages are hidden from search engines."],
  ];
  for (let i = 0; i < 6; i++) {
    const x = 0.5 + (i % 3) * 3.03, y = 1.3 + Math.floor(i / 3) * 1.92;
    card(s, x, y, 2.88, 1.78);
    await iconCircle(s, sec[i][0], x + 0.2, y + 0.22, 0.5, C.accent2, HEX.accent3);
    txt(s, sec[i][1], { x: x + 0.82, y: y + 0.3, w: 1.95, h: 0.4, fontSize: 13, bold: true, valign: "middle" });
    txt(s, sec[i][2], { x: x + 0.2, y: y + 0.88, w: 2.55, h: 0.85, fontSize: 11, color: C.text2 });
  }
  s.addNotes(`Because many people now use the same platform, security matters.
The most important part: the access rules are inside the database. Each user can only change their own profile and projects, and only read their own messages. Uploads work the same way: each user has their own folder.
The site also sends security headers, the contact form has a spam trap and length limits, and every dashboard page checks the login.
And for privacy: I don't track visitors at all. No analytics, no tracking cookies.`);

  // 15. Current service status
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Current service status");
  s.addText("Live and open for sign-ups", { placeholder: "title" });
  card(s, 0.5, 1.3, 4.4, 3.7);
  s.addShape(pres.shapes.OVAL, { x: 0.75, y: 1.58, w: 0.18, h: 0.18, fill: { color: C.accent3 }, line: { type: "none" }, objectName: "status-dot" });
  txt(s, "Online since Dec 7, 2026", { x: 1.05, y: 1.5, w: 3.6, h: 0.35, fontSize: 14, bold: true, color: C.accent3, valign: "middle" });
  txt(s, URL, { x: 0.75, y: 1.95, w: 4.0, h: 0.4, fontSize: 17, bold: true, color: C.accent1, fontFace: "Cambria" });
  const st = [
    ["Hosting", "Vercel (free), auto-deploy from GitHub"],
    ["Data", "Supabase (free): database, accounts, image storage"],
    ["Content", D.contentLine],
    ["Tested", "4 / 4 completion tests on the live site"],
  ];
  txt(s, st.map((r, i) => [{ text: r[0] + "  ", options: { bold: true } }, { text: r[1], options: { breakLine: i < st.length - 1 } }]).flat(), { x: 0.75, y: 2.5, w: 4.0, h: 2.35, fontSize: 12, paraSpaceAfter: 8 });
  card(s, 5.1, 1.3, 4.4, 3.7, C.accent2);
  await iconCircle(s, lu.LuTriangleAlert, 5.32, 1.48, 0.5, C.background1, HEX.accent4);
  txt(s, "Known limits", { x: 5.95, y: 1.53, w: 3.3, h: 0.4, fontSize: 14, bold: true, valign: "middle" });
  bullets(s, [
    "Free database pauses after 7 days without visits (restore in one click)",
    "No email confirmation or password reset yet",
    "English only; video only by link, not upload",
    "Free tier limits: 500 MB database, 1 GB image storage",
  ], 5.35, 2.15, 3.95, 2.75, 12);
  s.addNotes(`The current service status: PortofoliYou has been online since December 7th and is open for sign-ups. The site is hosted on Vercel and the data is in Supabase, both on free plans.
${D.contentNote}
There are also known limits. The free database pauses if nobody visits for seven days; I can restore it in one click. There's no email confirmation or password reset yet. It's English only. And videos are links, not uploads.`);

  // 16. Challenges
  s = pres.addSlide({ masterName: "Content", sectionTitle: S2 });
  kicker(s, "Lessons from development");
  s.addText("Challenges and how I solved them", { placeholder: "title" });
  const ch = [
    ["The site said \"Something went wrong\"", "The free database had paused after a week without visits.", "Restored it; added a friendly error page; I visit weekly."],
    ["One click too many", "Visitors had to pick categories, then press \"Show\".", "One tap on a category now opens the list directly."],
    ["Dashboard didn't update", "After delete or edit, the list only changed after a refresh.", "The server now refreshes every page right after a change."],
    ["Scope grew to a platform", "The course project needed a platform, not one portfolio.", "Added accounts and owners safely on a separate branch, then went live."],
  ];
  const hdr = ["Challenge", "Cause", "Solution"];
  for (let j = 0; j < 3; j++) txt(s, hdr[j].toUpperCase(), { x: 0.65 + [0, 2.9, 5.85][j], y: 1.25, w: 2.6, h: 0.25, fontSize: 9.5, bold: true, color: C.accent5, charSpacing: 1.5 });
  for (let i = 0; i < 4; i++) {
    const y = 1.55 + i * 0.87;
    card(s, 0.5, y, 9.0, 0.77);
    txt(s, ch[i][0], { x: 0.65, y, w: 2.65, h: 0.77, fontSize: 12, bold: true, valign: "middle" });
    txt(s, ch[i][1], { x: 3.55, y, w: 2.75, h: 0.77, fontSize: 11, color: C.text2, valign: "middle" });
    txt(s, ch[i][2], { x: 6.5, y, w: 2.9, h: 0.77, fontSize: 11, color: C.accent3, valign: "middle" });
  }
  s.addNotes(`Some challenges I faced.
Once the site suddenly said "Something went wrong". The reason: the free database pauses after a week without visits. I restored it, added a friendly error page, and now I visit it weekly.
Second, the visitor flow had one click too many, a "Show" button. I removed it: one tap opens the list.
Third, the dashboard didn't update right after a delete; you had to refresh. I fixed it so the pages refresh automatically after every change.
And the biggest one: the scope grew from one portfolio to a platform. I did that on a separate branch, tested everything, and only then switched the live site.`);

  // ===== Section 3 =====
  pres.addSection({ title: S3 });
  s = pres.addSlide({ masterName: "Section", sectionTitle: S3 });
  s.addText("3  Future Development & Service", { placeholder: "title" });
  s.addText("Development direction · Planned features · Service and operation plans", { placeholder: "body" });
  s.addNotes("And the third part: future development and service plans.");

  // 17. Direction
  s = pres.addSlide({ masterName: "Content", sectionTitle: S3 });
  kicker(s, "Future development direction");
  s.addText("From a class project to a home for creative students", { placeholder: "title" });
  const dir = [
    [lu.LuSchool, "Pilot at Dongseo", "Invite classmates in film, animation and design to build their portfolios and give feedback."],
    [lu.LuGlobe, "International students first", "Indonesian, English and Korean, so creators can reach recruiters at home and in Korea."],
    [lu.LuRocket, "Toward a startup idea", "Explore it as a student startup idea (e.g. through Korea's 모두의 창업 program) once the pilot shows real use."],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 3.03;
    card(s, x, 1.35, 2.88, 3.6);
    txt(s, String(i + 1).padStart(2, "0"), { x: x + 0.22, y: 1.55, w: 1, h: 0.5, fontSize: 26, bold: true, color: C.accent6, fontFace: "Cambria" });
    await iconCircle(s, dir[i][0], x + 2.1, 1.55, 0.55);
    txt(s, dir[i][1], { x: x + 0.22, y: 2.3, w: 2.45, h: 0.65, fontSize: 15, bold: true, fontFace: "Cambria" });
    txt(s, dir[i][2], { x: x + 0.22, y: 3.0, w: 2.45, h: 1.85, fontSize: 12, color: C.text2 });
  }
  s.addNotes(`Where do I want to take this?
First, a pilot here at Dongseo: invite classmates in film, animation and design to build their portfolios and tell me what's missing.
Second, focus on international students like me, with Indonesian, English and Korean, so we can reach recruiters both at home and in Korea.
And third, if the pilot shows real use, I'd like to explore it as a student startup idea, for example through the 모두의 창업 program.`);

  // 18. Planned improvements
  s = pres.addSlide({ masterName: "Content", sectionTitle: S3 });
  kicker(s, "Planned improvements and additional features");
  s.addText("What comes next", { placeholder: "title" });
  const pl = [
    ["Next", C.accent1, ["Creators choose their own theme and layout (colours, fonts, grid or list)", "Email confirmation and password reset", "3 languages: Indonesian · English · Korean"]],
    ["Soon", C.accent4, ["Custom domain (e.g. portofoliyou.com)", "Full-screen gallery viewer", "Automatic video thumbnails from YouTube / Vimeo"]],
    ["Later", C.accent3, ["Report button and moderation for public portfolios", "Accessibility check (screen readers, keyboard, contrast)", "Pick several categories at once"]],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.5 + i * 3.03;
    card(s, x, 1.3, 2.88, 3.7);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.3, w: 2.88, h: 0.08, fill: { color: pl[i][1] }, line: { type: "none" }, objectName: "band" });
    txt(s, pl[i][0], { x: x + 0.22, y: 1.55, w: 2.4, h: 0.45, fontSize: 18, bold: true, fontFace: "Cambria", color: pl[i][1] });
    bullets(s, pl[i][2], x + 0.22, 2.15, 2.5, 2.75, 12.5);
  }
  s.addNotes(`These are the planned improvements, in order.
Next, and the one I'm most excited about: creators will be able to choose their own theme and layout: colours, fonts, and a grid or list of projects, so every portfolio feels like its owner. Also email confirmation and password reset, and three languages: Indonesian, English and Korean.
Soon: a custom domain, a full-screen gallery viewer, and automatic video thumbnails.
Later: a report button and moderation, because the platform is public; an accessibility check; and choosing several categories at once.`);

  // 19. Service & operation
  s = pres.addSlide({ masterName: "Content", sectionTitle: S3 });
  kicker(s, "Future service and operation plans");
  s.addText("Running PortofoliYou as a real service", { placeholder: "title" });
  const ops = [
    [lu.LuWallet, "Costs", ["Now: $0 (free tiers)", "Growing: Supabase Pro ~$25/month (no pausing, daily backups) + domain ~$15/year"]],
    [lu.LuScale, "Rules and trust", ["Terms of use and a privacy policy", "Report and moderation process", "Users can delete their account and data"]],
    [lu.LuActivity, "Keeping it healthy", ["Weekly check of the live site", "Backups before every database change", "Uptime alert when the site goes down"]],
    [lu.LuMessageCircle, "Listening to users", ["Feedback form for creators", "Ask visitors (recruiters, professors) what helps", "Release small updates often"]],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.5 + (i % 2) * 4.55, y = 1.3 + Math.floor(i / 2) * 1.88;
    card(s, x, y, 4.45, 1.75);
    await iconCircle(s, ops[i][0], x + 0.2, y + 0.2, 0.5);
    txt(s, ops[i][1], { x: x + 0.85, y: y + 0.25, w: 3.4, h: 0.4, fontSize: 14, bold: true, valign: "middle" });
    bullets(s, ops[i][2], x + 0.85, y + 0.72, 3.45, 1.0, 11.5);
  }
  s.addNotes(`Finally, how I would run it as a real service.
Costs: right now it's free. When it grows, Supabase Pro is about twenty-five dollars a month, which stops the pausing and adds daily backups, plus a domain for about fifteen dollars a year.
Rules and trust: terms of use, a privacy policy, a moderation process, and users can delete their account and data.
Keeping it healthy: a weekly check, backups before every database change, and an alert when the site goes down.
And listening to users: a feedback form, and asking recruiters and professors what actually helps them.`);

  // 20. Thank you
  pres.addSection({ title: "Closing" });
  s = pres.addSlide({ masterName: "Dark Title", sectionTitle: "Closing" });
  s.addText("Thank you", { placeholder: "title" });
  s.addText("Try it now: sign up and get your own portfolio.", { placeholder: "body" });
  txt(s, "LIVE DEMO", { x: 0.6, y: 1.15, w: 4.5, h: 0.3, fontSize: 11, bold: true, color: C.accent1, charSpacing: 2 });
  txt(s, [
    { text: URL, options: { bold: true, color: C.accent1, breakLine: true } },
    { text: "My portfolio: " + URL + "/netchenchen", options: { color: C.accent6 } },
  ], { x: 0.6, y: 4.2, w: 4.6, h: 0.7, fontSize: 13 });
  const qr = await QRCode.toBuffer("https://" + URL, { margin: 1, width: 600, color: { dark: "#1C1917", light: "#FFFFFF" } });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.1, y: 1.05, w: 3.0, h: 3.45, rectRadius: 0.1, fill: { color: C.background1 }, line: { type: "none" }, objectName: "qr-card" });
  s.addImage({ data: "image/png;base64," + qr.toString("base64"), x: 6.3, y: 1.25, w: 2.6, h: 2.6, altText: "QR code to " + URL, objectName: "qr" });
  txt(s, "Scan to visit", { x: 6.1, y: 3.98, w: 3.0, h: 0.35, fontSize: 12, color: C.text2, align: "center" });
  s.addNotes(`That's PortofoliYou. Thank you for listening.
You can try it right now: scan the QR code or go to portofoli-you.vercel.app, sign up, and you'll have your own portfolio in a few minutes.
Now I'd like to show a short live demo. [Demo: open /netchenchen → "I'm hiring" → Film → open a project → switch to collaborator view. Then show the dashboard.]
I'm happy to answer any questions.`);

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
