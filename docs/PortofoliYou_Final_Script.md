# PortofoliYou — Final Presentation Script

Speak slowly. About 45–60 seconds per content slide, a few seconds for section slides (about 15–18 minutes in total). If you need to be shorter, skip slides 8 (AI-assisted) and 18 (challenges).

## Slide 1 — Title

Hello everyone. My name is Nethania, but please call me Chenchen. Today I'm presenting the final report of my project, PortofoliYou: a portfolio platform that adapts to who's looking.

It is live right now at portofoli-you.vercel.app, and anyone can sign up today.

I'll go through three parts: first a general overview of the project, then the final results and the current service status, and finally my plans for the future.

## Slide 2 — 1  General Project Overview

Let's start with the general overview of the project.

## Slide 3 — One link, and every visitor sees what matters

Here is the problem. Students like me work across many fields: film, animation, design, content creation and research. But a normal portfolio shows everything to everyone. A recruiter, a collaborator and a professor all have to dig through the same pile to find what they care about.

My solution is PortofoliYou. When a visitor arrives, it asks one question: "What brings you here?" Then it shows only the work that is relevant to them.

At the midterm it was my personal portfolio. For the final, I turned it into a platform: anyone can sign up and get their own portfolio at their own link.

The key target: a visitor reaches relevant work in three clicks or less.

## Slide 4 — Four goals guided every decision

I set four objectives.

One: relevant work in three clicks or less.

Two: anyone can publish. You sign up, choose a username and you have a portfolio.

Three: easy to manage without code. Everything is done in a dashboard.

Four: safe and private. Users can only change their own data, and I don't track visitors at all. The visitor's purpose is only stored in the page address.

## Slide 5 — What PortofoliYou offers

These are the main features.

First, the question "What brings you here?", with four purposes: hiring, collaborating, academic, or just exploring.

Second, filtered project lists. One tap on a category opens the matching projects.

Third, the project detail page changes depending on the purpose. Recruiters see skills and role. Collaborators see the process and my contribution.

Fourth, accounts: anyone can sign up and get their own portfolio.

Fifth, a dashboard to manage everything, including image uploads.

And sixth, an About page and a contact form. Messages go straight into the owner's dashboard.

## Slide 6 — From setup to a live platform

This is the development schedule.

I started on September 29th with Phase 1: setting up the project and designing the database.

On October 6th I built all the screens, connected the database, made the admin dashboard and deployed. I also redesigned the visitor flow on the same day.

On October 19th and 20th I did the midterm report. At that point it was my personal portfolio.

Then on December 7th came Phase 4: polish and security, my real profile from my CV, and the big change: turning it into a platform with accounts and image uploads. It went live the same day.

And today, December 8th, is the final presentation.

## Slide 7 — Technology and architecture

A bit about the technology.

Visitors and creators use any browser. The website is built with Next.js and Tailwind CSS and hosted on Vercel. Every time I push code to GitHub, Vercel deploys it automatically.

The data lives in Supabase: a Postgres database, login accounts, and storage for images. The access rules are inside the database itself, so even if someone tries to cheat from the browser, they cannot change another person's data.

I chose these tools because they are free to start, I don't need to maintain a server, and content changes show up on the live site immediately.

## Slide 8 — How it was built: AI-assisted, human-directed

I'm new to web development; my background is old C++. So I built this with an AI coding partner, Claude Code.

The way it works: I wrote a rule file that acts as the specification: the scope, the screens, the privacy rules and the phases. We built one screen at a time, and after each one I got exact steps to test it. Every change was tested in a real browser before going live.

But the decisions were mine: the visitor flow, the design, turning it into a platform, adding image uploads, and also what stays out of scope, like payments, chat and tracking.

## Slide 9 — 2  Final Results & Service Status

Now the second part: the final development results and the current service status.

## Slide 10 — From personal portfolio to live platform

Here are the final results at a glance.

All four completion tests passed on the live site. There are fifteen screens in total, four database updates, and twenty-four commits.

The table shows what changed since the midterm. At the midterm, only I could use it. Now anyone can sign up. Instead of one admin account, every user has their own dashboard. Images can now be uploaded directly, not only linked. The profile is real and editable. And I added security and polish: security headers, a spam trap on the contact form, a friendly 404 page, loading screens and link previews.

## Slide 11 — Relevant work in three clicks

This is the visitor flow on my own portfolio, slash netchenchen.

Step one: the visitor chooses a purpose, for example "I'm hiring".

Step two: they tap one category, for example Film. There's no extra "Show" button; one tap opens the list.

Step three: they see only the matching projects, newest first.

Academic visitors go straight to research projects, and explorers see everything. So in every case, relevant work is reached in three clicks or less.

## Slide 12 — The same project, told for each visitor

The project detail page changes with the purpose.

On the left is what a recruiter sees: key skills, responsibilities and duration, the things you need to make a hiring decision.

On the right is what a collaborator sees: the process, my contribution and production experience, so they know how I work.

Videos are embedded from YouTube, Vimeo or Google Drive. If the link doesn't work, the thumbnail is shown instead.

## Slide 13 — Anyone can get a portfolio in minutes

This is the biggest change for the final: PortofoliYou is now a platform.

Step one: a new user signs up with email and password.

Step two: they pick a username and fill in the basics.

Step three: they land in their own dashboard, and their portfolio is already live at slash their username.

Usernames are checked, so nobody can take a word the site itself uses, like "login". And the old links from my midterm still work; they redirect to my portfolio.

## Slide 14 — Managing a portfolio without code

In the dashboard, a creator manages everything without code.

They can add, edit and delete projects, mark projects as featured for their home page, and read messages that visitors sent them.

For images, they can upload directly from their computer: JPG, PNG, WebP or GIF up to five megabytes. The preview appears immediately.

And when creators look at their own portfolio while logged in, the site recognises them and shows a small bar with an "Edit this project" button. Visitors never see it. There are safety checks too: delete asks for confirmation, and you can't save a project without a title, category and description.

## Slide 15 — Everything in scope is built and tested

Here's the full list of implemented features. Everything in the planned scope is built, tested and live: the visitor flow, the project detail page, About and Contact, accounts, the dashboard, media, and quality details like the mobile layout, dark mode and the 404 page.

## Slide 16 — Safe by design

Because many people now use the same platform, security matters.

The most important part: the access rules are inside the database. Each user can only change their own profile and projects, and only read their own messages. Uploads work the same way: each user has their own folder.

The site also sends security headers, the contact form has a spam trap and length limits, and every dashboard page checks the login.

And for privacy: I don't track visitors at all. No analytics, no tracking cookies.

## Slide 17 — Live and open for sign-ups

The current service status: PortofoliYou has been online since December 7th and is open for sign-ups. The site is hosted on Vercel and the data is in Supabase, both on free plans.

Right now there is one portfolio on the platform, mine, with seven projects: films, animation and character design, and a research paper. Sign-ups are open, so classmates can join today.

There are also known limits. The free database pauses if nobody visits for seven days; I can restore it in one click. There's no email confirmation or password reset yet. It's English only. And videos are links, not uploads.

## Slide 18 — Challenges and how I solved them

Some challenges I faced.

Once the site suddenly said "Something went wrong". The reason: the free database pauses after a week without visits. I restored it, added a friendly error page, and now I visit it weekly.

Second, the visitor flow had one click too many, a "Show" button. I removed it: one tap opens the list.

Third, the dashboard didn't update right after a delete; you had to refresh. I fixed it so the pages refresh automatically after every change.

And the biggest one: the scope grew from one portfolio to a platform. I did that on a separate branch, tested everything, and only then switched the live site.

## Slide 19 — 3  Future Development & Service

And the third part: future development and service plans.

## Slide 20 — From a class project to a home for creative students

Where do I want to take this?

First, a pilot here at Dongseo: invite classmates in film, animation and design to build their portfolios and tell me what's missing.

Second, focus on international students like me, with Indonesian, English and Korean, so we can reach recruiters both at home and in Korea.

And third, if the pilot shows real use, I'd like to explore it as a student startup idea, for example through the 모두의 창업 program.

## Slide 21 — What comes next

These are the planned improvements, in order.

Next, and the one I'm most excited about: creators will be able to choose their own theme and layout: colours, fonts, and a grid or list of projects, so every portfolio feels like its owner. Also email confirmation and password reset, and three languages: Indonesian, English and Korean.

Soon: a custom domain, a full-screen gallery viewer, and automatic video thumbnails.

Later: a report button and moderation, because the platform is public; an accessibility check; and choosing several categories at once.

## Slide 22 — Running PortofoliYou as a real service

Finally, how I would run it as a real service.

Costs: right now it's free. When it grows, Supabase Pro is about twenty-five dollars a month, which stops the pausing and adds daily backups, plus a domain for about fifteen dollars a year.

Rules and trust: terms of use, a privacy policy, a moderation process, and users can delete their account and data.

Keeping it healthy: a weekly check, backups before every database change, and an alert when the site goes down.

And listening to users: a feedback form, and asking recruiters and professors what actually helps them.

## Slide 23 — Thank you + live demo

That's PortofoliYou. Thank you for listening.

You can try it right now: scan the QR code or go to portofoli-you.vercel.app, sign up, and you'll have your own portfolio in a few minutes.

Now I'd like to show a short live demo. [Demo: open /netchenchen → "I'm hiring" → Film → open a project → switch to collaborator view. Then show the dashboard.]

I'm happy to answer any questions.

---

## Possible questions (Q&A prep)

**Q: Why did you change from a personal portfolio to a platform?**
A: The course project is about building a platform. And the problem I solve is not only mine: every multidisciplinary student has it. So it made sense to let anyone sign up.

**Q: How do you make sure one user can't edit another user's portfolio?**
A: The rules are inside the database (row-level security). Even if someone changes the website code in their browser, the database only allows changes to rows that belong to the logged-in user. Image uploads work the same way: each user can only write into their own folder.

**Q: Do you track visitors?**
A: No. The visitor's purpose is only in the page address. There's no analytics and no tracking cookies. Only the creator has a login cookie.

**Q: Why are videos links and not uploads?**
A: Video files are big and storage costs money. YouTube, Vimeo and Google Drive already stream video well, so I embed them. Images are small, so those can be uploaded (up to 5 MB).

**Q: What happens if the free database pauses?**
A: Supabase's free plan pauses after 7 days without activity. I can restore it in one click, and the site shows a friendly error page meanwhile. With the paid plan (~$25/month) it never pauses.

**Q: Did you write all the code yourself?**
A: I built it with an AI coding assistant, Claude Code. I wrote the rules and the specification, made the design and product decisions, and tested every step in the browser. The AI wrote most of the code under my direction, and I learned how each part works along the way.

**Q: How is it different from Behance or a Notion page?**
A: Those show the same page to everyone. PortofoliYou asks why you're visiting and changes what you see. Even the project page is different for a recruiter and a collaborator.

**Q: What would you do next if you had one more month?**
A: Let creators choose their own theme and layout, add email confirmation and password reset and the three languages (Indonesian, English, Korean), and a pilot with classmates at Dongseo to get real feedback.
