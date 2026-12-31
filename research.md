# Tasky website: research
23 December 2026 · Status: research done, nothing designed yet

## 1. What Tasky is (from github.com/teamblinto/tasky-app and the live preview)

- **Product:** project management for agencies and small teams. Workspaces, spaces, projects, tasks, subtasks, notes, inbox, timesheets, workload, team, sprints.
- **Stage:** design-phase frontend only (Next.js 16 App Router, React 19, Tailwind 4). Mock data in localStorage, mock Google sign-in. Deployed on Cloudflare Workers at tasky-app.teamblinto.workers.dev.
- **Brand assets already in the app:** logo = blue check mark (#168BFF) + lowercase "tasky" wordmark (#102039 navy). Tagline in the SVG title: "from to-do to done". Font: Inter (400 to 700, self-hosted).
- **App UI:** white, light grey panels, navy text, blue accent, flag-coloured priorities (red/orange/blue), rounded cards, left sidebar. Clean and calm. The website should look like the older sibling of this UI, not a different brand.
- **Features worth showing on the site** (these are what the app does well and what competitors don't all have):
  1. Workspace-wide sprints with a planning page: My tasks, Team load, Sprint overview, "Out of sprint" tasks, sprint outcome.
  2. Capacity rules: minimum and maximum percent of a person's time to plan, part-time hours, days off pulled from the HRMS. Amber/red warnings when someone is under- or over-planned.
  3. Manager time: a manager logs their own estimate and time on a task they don't own.
  4. Timesheet and Workload views, time report per person.
  5. Roles: Owner, Manager, Member, Guest (clients and interns see only shared projects).
  6. Inbox notifications: assignments, due-date changes, comments, @mentions.
  7. Notes with colours, rich text editor, attachments, trash with undo, keyboard shortcuts, command search.
- **Business facts from the Blinto brief:** Tasky is live and invitation only. Blinto is repositioning as an AI systems and custom software company; Tasky sits in its Products list next to HRMS, Bee Bot, SOP Library. Main Blinto audience: owners and operations leads at small and mid-size businesses. House style: UK spelling, sentence case, no em dashes, no jokes.

## 2. The six reference sites, side by side

| Site | Hero | Visual mood | Motion seen | Section pattern | Take |
|---|---|---|---|---|---|
| **Recupra** | Huge serif headline on a white card over a warm cream page, two CTAs, then a live-looking schedule with chips | Cream (#F5F0EB-ish) background, plum accent, serif display type, grey-tinted logos | Hero calendar "fills" itself, chat feed types, numbered how-it-works with soft screenshot reveals, tabbed scenarios, ROI sliders | Hero → logo strip → integrations → 4 steps → scenarios → founder video → case studies with metrics → calculator → comparison → compliance → FAQ → form → CTA | **Closest structural model.** One product, one outcome, product UI as the hero. Numbered steps with reveals. |
| **Notion** | Centred, very large sans headline ending in a period, two pill CTAs, then a desktop mockup with a nature wallpaper | Pure white, black text, one photo for colour, product screenshots, app-icon dock | Icon dock animates, "Connecting…" integration cards animate into a hub, tabbed workspace carousel, pause buttons on each animated block | Hero → dock strip → icon grid → three feature blocks → context hub → tabbed carousel → logo wall → CTA | **Typography scale and restraint.** Animated blocks each come with a pause control (accessibility, a nice touch). |
| **Jira** | Left headline + right email signup form, product screenshot below | White, Atlassian blue, then a dark band for "Jira for the AI era" with monospace heading | Marquee logo strip, 3D stacked video cards carousel, dark/light band switching | Hero → marquee logos → video carousel → dark AI band → team photo → three cards → stats + 7 quotes → resources → bundle → CTA | **Light-to-dark band rhythm** and the marquee. Too corporate overall. |
| **Airtable** | Centred headline, two CTAs, full-width product screenshot in a warm-brown frame | White, black, one warm colour behind the screenshot, Inter-like sans | Numbered tabbed feature switcher (01 to 04), GIF demos, announcement bar | Banner → hero → screenshot → logo strip → tabbed features → agent GIF → enterprise columns → cards → quote → CTA | **Tabbed numbered feature showcase** and the screenshot framed in a colour block. |
| **Odoo** | Hand-lettered headline with marker highlights, doodle arrow pointing at the price, two CTAs, then a grid of app icons | White, purple CTAs, yellow/blue/teal marker strokes, playful icon set, curved section dividers | Marker underline reveals, doodle arrows, GIF product demos, spinning icon ring loader | Hero → app grid → quote on yellow → "level up" → productivity GIFs → AI → "done right" list → 28M users → CTA | **Hand-drawn accents** as cheap personality. Too playful for Blinto's "composed" voice; take one accent, not the whole style. |
| **Zoho Projects** | Rotating word in the headline ("dynamic teams" in blue), three check bullets, red CTA, Forbes quote with laurels | Light mint gradient hero, navy app screenshots, red primary button | Rotating headline word, persona tabs, screenshot reveals, chat widget (annoying) | Hero → persona tabs → Gantt → timesheets → customisation → automation → AI cards → integrations → stats → badges → mobile → CTA → FAQ | **Persona or role tabs** that swap the screenshot. Everything else is dated: red CTAs, laurels, a chat popup over the hero. |

### What the six have in common
1. **The product UI is the hero visual.** Five of six show a real or simulated screen above the fold. No abstract illustrations.
2. **Big sentence-case headlines, usually ending with a period.** Notion, Recupra and Odoo all do this. It reads as confident and current.
3. **One accent colour on a near-white page.** Recupra plum, Jira blue, Odoo purple, Zoho red. Dark mode is used only as a band (Jira), never the whole page.
4. **Proof comes early:** a logo strip right under the hero, then numbers and quotes later.
5. **Motion is purposeful, not decorative:** things fill in, connect, type, or switch tabs. Nothing bounces for the sake of it.
6. **Pricing lives on its own page.** Only Odoo and Recupra put a price on the home page, and both have a very simple model.

### What to avoid
- Rotating headline words and laurel badges (Zoho): they feel like 2018.
- Chat widgets covering the hero (Zoho).
- Walls of enterprise compliance bullets (Airtable, Jira) unless Tasky actually has the certificates.
- Hand-lettered everything (Odoo): one marker stroke is charming, a page of them is noise.
- Claims with no source ("10x every person").

## 3. Trends across the wider market (December 2026)

From SaaSFrame, SaaS Hero, Muzli, Mockflow, Veza Digital and Pravin Kumar's trend posts (links at the end):
- **Bento grids** are the default feature layout on SaaS home pages. One caveat worth taking seriously: bento suits multi-product companies (Notion, Linear), while a single-product tool should let the layout follow the product's shape. For Tasky, a bento works for "everything in one place" but the sprint and capacity story needs a full-width walkthrough.
- **Restrained motion wins.** Scroll-triggered reveals, hover and press states on CTAs, animated icons when a block enters the viewport, and product demos that play themselves. Veza's counterpoint: animation and gradients alone don't move conversion; clarity does.
- **Interface visuals replace illustration.** Animated dashboards and real screens, not abstract blobs.
- **Dark mode with glass panels** is common for developer-facing tools (Linear). For an agency and operations audience, light wins, with optional dark bands.
- **Typography is doing the heavy lifting:** very large display sizes, tight tracking, sentence case.
- **Social proof as a band:** logo strip + stat tiles + one or two quotes, not seven.
- **Long FAQ at the bottom** for search and objections.

## 4. Where this leaves Tasky

**Position among the references.** Tasky is closer to Recupra (one product, one clear job, small-team buyer) than to Notion or Jira (platforms). Its distinct story is **capacity and sprints for small teams**: who has time this sprint, who is over-planned, what the sprint actually delivered, and manager time on top of assignee time. None of the six leads with that.

**Likely audience** (assumed, from the Blinto brief): agency owners and operations leads running 5 to 50 people, who juggle client projects, time logging and part-timers. They know Trello, Asana, ClickUp, Jira. They need to see in ten seconds that Tasky is simpler than Jira and more serious about time than Trello.

**Design direction I'd recommend** (for discussion, nothing is decided):
- **Light page, Tasky blue (#168BFF) as the one accent, navy (#102039) for text.** Inter for body to match the app; a display face with more character for headlines (candidates: Inter Display tight, Geist, or a soft grotesk like Satoshi) so the site feels like the app grew up.
- **Hero:** big sentence-case headline, one line under it, "Request an invite" primary CTA (because Tasky is invitation only) and "See how it works" secondary. Below: the real Tasky dashboard in a browser frame, with tasks ticking to Done and a sprint load bar filling from amber to green. Product UI as hero, animated (Recupra, Notion).
- **Rhythm:** white hero → logo or "built at Blinto, used daily by our team" strip → numbered walkthrough with sticky screenshots (Recupra) → one bento of smaller features (Notion/Airtable) → a dark band for the sprint and capacity story (Jira's band trick, Tasky's own content) → roles section → testimonials or team quote → pricing teaser or invite form → FAQ → CTA.
- **Motion plan:** scroll reveals with Framer Motion or GSAP ScrollTrigger, smooth scroll with Lenis, marquee for logos, a self-playing product demo built from real UI (not video), magnetic or pressed CTA states, a pause control on anything that loops.
- **One personality accent:** a single marker-style underline under the key word in the headline (Odoo's trick, used once).

## 5. Open questions before design starts

1. **What is this site for?** (a) A public product site with sign-up and pricing, like Zoho Projects, or (b) a showcase page for Tasky as a Blinto product, with "Request an invite" or "Book a call" as the action. The brief says Tasky is invitation only today. This decides whether there's a pricing section, whether the CTA is a form, and whether the site lives at its own domain or under blinto.co/products/tasky.
2. **Who is the buyer?** Other agencies and small teams (sell Tasky), or Blinto's custom-software prospects (show Tasky as proof of what Blinto builds)?
3. **Proof available:** are there teams outside Blinto using it, numbers (tasks, sprints, hours logged), or quotes?
4. **Pages:** a single long page, or home + features + pricing + about?
5. **Build target:** standalone Next.js site (same stack as the app, easy to share components and screenshots), or something the team can edit without code?

## Sources

Reference sites: [Recupra](https://recupra.com/), [Notion](https://www.notion.com/), [Jira](https://www.atlassian.com/software/jira), [Airtable](https://www.airtable.com/), [Odoo](https://www.odoo.com/), [Zoho Projects](https://www.zoho.com/projects/). Product: [teamblinto/tasky-app](https://github.com/teamblinto/tasky-app), [live preview](https://tasky-app.teamblinto.workers.dev).

Trend reading: [SaaSFrame, 10 SaaS landing page trends for 2026](https://www.saasframe.io/blog/10-saas-landing-page-trends-for-2026-with-real-examples) · [SaaSFrame, project and task management landing page examples](https://www.saasframe.io/landing-page-examples/project-task-management) · [SaaSFrame, design trends for 2027](https://www.saasframe.io/blog/design-trends-2027) · [SaaS Hero, landing page design inspiration 2026](https://www.saashero.net/design/landing-page-design-inspiration-2026/) · [SaaS Hero, top landing page design trends](https://www.saashero.net/design/top-landing-page-design-trends/) · [Muzli, landing page design trends 2026](https://store.muz.li/articles/landing-page-design-trends-2026) · [Mockflow, SaaS website design trends](https://mockflow.com/blog/saas-website-design-trends) · [Veza Digital, best SaaS homepage design examples](https://vezadigital.com/post/best-saas-homepage-design-examples) · [Veza Digital, best SaaS landing page examples](https://www.vezadigital.com/post/best-saas-landing-page-examples) · [Pravin Kumar, bento grids on B2B SaaS homepages](https://www.pravinkumar.co/blog/bento-grids-b2b-saas-homepage-design-trend-2026) · [Pravin Kumar, SaaS landing page conversion strategies 2026](https://www.pravinkumar.co/blog/saas-landing-page-conversion-strategies-2026) · [Pravin Kumar, web design trends that convert](https://www.pravinkumar.co/blog/web-design-trends-convert-2026-webflow) · [DEV, anatomy of a high-converting AI SaaS landing page](https://dev.to/thekitbase/the-anatomy-of-a-high-converting-ai-saas-landing-page-with-real-examples-5hj6) · [Webflow, SaaS website design examples](https://webflow.com/blog/saas-website-design-examples) · [AdminLTE, SaaS landing page design examples](https://adminlte.io/blog/saas-landing-page-design-examples/) · [eesel, Asana vs Linear](https://www.eesel.ai/blog/asana-vs-linear) · [Gupta Deepak, top 10 project management tools 2026](https://guptadeepak.com/tools/top-10-project-management-tools-2026/).
