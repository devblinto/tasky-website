# Tasky website

Marketing site for Tasky, Blinto's project management tool. Single page, built from the copy in the
"Tasky Landing Page" Google Doc.

## Stack
- Vite + React 19
- Tailwind CSS 4 (design tokens in `src/index.css` under `@theme`)
- Motion (`motion/react`) for entrance, scroll and loop animations
- Lenis for smooth scrolling (anchor links scroll with it)

## Run it
```powershell
npm install
npm run dev
```
Open http://localhost:5173.

## Build it
```powershell
npm run build
```
Static output lands in `dist/`. Deploy it anywhere that serves static files (Cloudflare Pages, Netlify, Vercel).

## Where things live
- `src/components/Hero.jsx` – headline, CTA and the video frame (`public/video/tasky-hero.mp4`)
- `src/components/Problem.jsx` – "Monday starts with a plan" animated week board
- `src/components/Solution.jsx` – "One workspace" hub
- `src/components/Features.jsx` – six-tile bento with animated UI vignettes
- `src/components/Capacity.jsx` – dark band with the interactive "new project" slider
- `src/components/HowItWorks.jsx`, `Faq.jsx`, `FinalCta.jsx`, `Footer.jsx`, `Nav.jsx`
- `src/components/ui.jsx` – shared pieces: Reveal, Eyebrow, Logo, Avatar, icons, demo people

## Links used
- Preview CTA: https://tasky-app.teamblinto.workers.dev
- "Discuss a Project" and "Built by Blinto": https://blinto.co (swap for the contact page URL when it exists)

## Brand
Blue `#168BFF`, navy `#102039`, Inter for body, Inter Tight for headlines, JetBrains Mono for eyebrows.
All reduced-motion preferences are respected (marquee, floats and smooth scroll switch off).
