# Krishna Sapkota — Portfolio

**Imagine it. Build it. Make it real.**

A futuristic 3D portfolio built with React, Vite, TypeScript, Tailwind CSS, Three.js (React Three Fiber + Drei) and Framer Motion.

## What's inside
- Cinematic loading screen and animated title reveal
- 3D hero: chrome sculpture, glowing core, orbit rings, pillars, particles, reflective floor — reacts to the mouse and to scrolling
- About ("Behind the creation") with your photo (colour on hover, depth parallax)
- What I Create: 5 disciplines, each with its own morphing 3D object (die, code blocks, globe, play button, infinity knot)
- ACHOTA DRIVES showcase: promotional 3D car on a neon turntable (clearly labelled as a render) + **real in-game captures**
- Tools: interactive 3D constellation, synced with a keyboard-friendly list (no fake skill bars)
- Process timeline that fills as you scroll, Achievements (real milestones only), Contact with copy-email
- Glass navigation with active-section indicator, dark/light mode (remembered), mobile menu
- Custom cursor on desktop (off on touch screens), reduced-motion support, WebGL fallback
- 3D scenes only run while visible (keeps phones cool and fast); SEO + Open Graph tags; favicon

## Run it on your computer
1. Install **Node.js 20+** from https://nodejs.org (once).
2. In this folder:
   ```
   npm install
   npm run dev
   ```
3. Open the address it prints (usually http://localhost:5173).

Production build: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## Publish changes to the live site
This project sits in the `source/` folder of the **My_Portfolio** repository; the built website sits in the repository root,
which GitHub Pages serves at **https://portfolio.chris2pr.com/** (custom domain; the old https://thechris2pher.github.io/My_Portfolio/ address redirects there). chris2pr.com itself is the Fun Games With Friends site..

After editing (for example `src/data/site.ts`):
```
cd source
npm install        # first time only
npm run deploy     # builds the site straight into the repository root
```
Then commit and push all changes (GitHub Desktop or `git add -A && git commit -m "Update site" && git push`).
GitHub Pages updates within a minute or two.

GitHub Pages setting (one time): **Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root)**.

## Edit your content — one file: `src/data/site.ts`
Everything you see (name, texts, email, projects, tools, process, achievements, social links) lives there.

### Replace your photograph
Put your new photo in `public/images/` named **`portrait.webp`** (overwrite the old one).
Best: a cut-out (transparent or plain background), at least 1000 px tall, `.webp` or `.png`.
Using another name or format? Change `photo:` in `src/data/site.ts`, e.g. `photo: 'images/me.png'`.

### Change social links
In `src/data/site.ts` → `socials`, paste your real URLs:
```ts
{ name: 'YouTube', url: 'https://youtube.com/@yourchannel' },
```
Links left as `''` are hidden automatically, so the site never shows a broken link.

### Add a new project
1. Put screenshots in `public/images/` (e.g. `myproject-1.webp`).
2. In `src/data/site.ts` → `projects`, add an object:
```ts
{
  id: 'my-project', title: 'MY PROJECT', category: 'Web App',
  description: 'What it is in one or two sentences.',
  status: 'Live', tech: ['HTML', 'CSS', 'JavaScript'], features: ['Feature one', 'Feature two'],
  url: 'https://link-to-it.com', urlLabel: 'Open project',
  screenshots: [{ src: 'images/myproject-1.webp', caption: 'Home screen' }],
},
```
Without `featured: true` it appears as a card below ACHOTA DRIVES; with it, it gets the full cinematic layout.

### Add tools or achievements
- Tools: add a name to a group in `skills` (or add a new group) — the 3D constellation updates itself.
- Achievements: add `{ year: '2027', title: 'Game jam winner', text: 'What happened.' }` to `achievements`.

### ACHOTA DRIVES screenshots
`public/images/achota-*.webp` are real captures from the game. Replace them with your own anytime (same names),
and update the captions in `projects` if needed. Remember to deploy the latest game version to Render so the
"Play in browser" link shows the same game.

## Folder structure
```
src/
  data/site.ts            ← all your content
  components/             ← Navbar, LoadingScreen, CustomCursor, Hero, About, WhatICreate, Work,
                             Achievements, Skills, Process, Contact, Footer, Reveal
  components/3d/          ← HeroScene, CreateScene, CarScene, SkillsScene, Studio (lighting)
  hooks/                  ← theme, WebGL check, pointer, in-view
  index.css               ← design tokens (colours, fonts) for dark + light mode
public/
  images/                 ← portrait, game screenshots, social preview (og.jpg)
  favicon.svg
```
Colours and fonts: edit the variables at the top of `src/index.css` (`--accent` is the electric blue).
