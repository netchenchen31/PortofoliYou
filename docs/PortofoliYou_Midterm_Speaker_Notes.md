# PortofoliYou — Midterm presentation: speaker notes

From docs/PortofoliYou_Midterm_Report.pptx (16 slides).

## Slide 1: PortofoliYou

Hi everyone. My project is PortofoliYou, a portfolio website for a multidisciplinary creator like me. Today I'll cover the overview and objectives, how I used generative AI, where the project stands now, and what comes next. The site is already live at portofoli-you.vercel.app.

## Slide 2: Project overview

The problem: my work covers five very different fields, but each visitor usually cares about one. A recruiter for a film role does not want to scroll through research papers. So the idea is simple: ask the visitor why they are here, then show only the work that matters to them. The success goal is that a visitor reaches relevant work in three clicks or fewer.

## Slide 3: Objectives

I have four objectives. First, speed: relevant work in three clicks or fewer. Second, perspective: the same project shows different details depending on who is looking. Third, I can manage everything myself through an admin dashboard. Fourth, privacy: there is no tracking and no visitor accounts.

## Slide 4: Main features and contents

These are the six main features. Purpose selection and the category filter decide what the visitor sees. The detail page changes based on purpose. About and Contact are standard pages, but contact messages are stored in my database. The admin dashboard lets me manage everything.

## Slide 5: How a visitor moves through the site

Here is the actual flow on the live site. A recruiter clicks I'm hiring, taps Film, sees only film projects, and opens one. That's three clicks. Academic visitors go straight to my research projects, and explorers see everything, so they need only two clicks. Originally there was a Show Projects button after choosing a type; I removed it so one tap goes straight to the list.

## Slide 6: Same work, different perspectives

This is the core idea of the project. Both screenshots show the same film, but the right-hand panel changes. A recruiter sees my role, key skills and responsibilities. A collaborator sees my contribution, production experience and creative process, with process images. Academic visitors and explorers see a general panel.

## Slide 7: Technology and architecture

The stack is Next.js with TypeScript and Tailwind, hosted on Vercel, with Supabase for the database and login. When I push to GitHub, Vercel deploys automatically. Security is handled in the database itself with row-level security: visitors can only read projects and send messages, and only my admin account can change anything.

## Slide 8: Development schedule

Phase 1 was setup in late September. On October 6 I built all the screens, connected the database, built the admin dashboard, and redesigned the visitor flow based on my mockups. This week is the midterm. Next come real content, polish, user testing with five people, and final checks before the final exam around December 21. The professor asked for weekly updates, so I'm working step by step.

## Slide 9: How I use generative AI

For AI-assisted development I use Claude Code, an AI coding agent that works directly in my GitHub repository. I act as the product owner: I set the rules, design the mockups, decide, and test. The AI writes and tests the code and explains every step. The key prompt specification is a file called CLAUDE.md. The AI reads it at the start of every session, so it works like a permanent system prompt: plain-language explanations, one feature at a time, check in before big decisions, and a strict scope and privacy list.

## Slide 10: Prompt specifications by stage

This table shows the actual prompts I gave, in order. They are short, because the rules file supplies the context. For the redesign, I attached my five mockup figures as images, and the AI built the purpose flow from them. When something did not feel right, like the extra Show Projects click, I wrote a short correction prompt and the AI changed it.

## Slide 11: Prompt structure and human decisions

My prompts follow a simple structure: context, goal, constraints, and how I will check the result. An important part of the specification is that the AI must check in before big decisions. During the redesign it asked me four questions before writing any code, and these are my answers. So the product decisions stay mine.

## Slide 12: Current development status

Nine screens are built: Home, type selection, project list, project detail, About, Contact, admin login, dashboard, and the project form. The site has been live since October 6. Of my four completion checks, two already work on the live site. The admin ones are built and tested, but I still need to create my admin account in Supabase and run one database update. That is this week's task.

## Slide 13: Next steps in development

The next steps are concrete. First, make the admin work live. Then replace all sample projects and the profile with my real work. Finally, remove the sample files and run the completion checks again. My goal is that by November 9 the site shows only my real work.

## Slide 14: Planned improvements and additional features

After the content is in, I plan these improvements: proper link previews for when I share the site, faster loading, an accessibility check, and better admin tools. A new addition is three languages: I'm Indonesian and live in Korea, so my visitors may be Indonesian, Korean or international. I plan a language switcher for Indonesian, English and Korean. Multi-language was originally out of scope, so this is a deliberate scope change, planned after the real content is in. Multi-select categories is an open question that I'll decide after user testing. I'm also keeping a clear out-of-scope list so the project stays finishable in eleven weeks.

## Slide 15: Future service and deployment plans

For deployment, the site already runs on Vercel with automatic deploys, and the data lives in Supabase in the Singapore region. Both free tiers are enough for a personal portfolio. I might add a custom domain for the final version. After the course, this becomes my real portfolio, the one link I share for internships and jobs.

## Slide 16: Thank you

Thank you. If there's time, I can show the live site: choosing a purpose, picking Film, and opening a project. I'd love any feedback, especially on the purpose-based detail panels.
