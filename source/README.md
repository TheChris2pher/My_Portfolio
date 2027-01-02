# Krishna Sapkota — Portfolio

**Imagine it. Build it. Make it real.**

A futuristic 3D portfolio built with React, Vite, TypeScript and Three.js.

## What's inside
- **Home**: a realistic 3D Arjuna on pure black. He aims at the mouse, and clicking a target on the right shoots it and opens that page. Gold embers and a turning chakra (with Bhagavad Gita 2.47 round its edge) move behind him.
- **About**: a clean reading page beside Krishna's peacock feather and flute. The words are in `aboutMe` in `src/data/site.ts`.
- **Projects**: a rolling chakra. Games ride on the rim, and Fun Games With Friends stays still at the centre. Each project has its own page at `projects.html#<id>`.
- **Skills**: quivers of arrows. An arrow's length shows how many projects used that tool.
- **Contact**: Krishna's conch, Panchajanya. Click it to hear it.
- Works with the keyboard, on phones, with reduced motion, and without WebGL.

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
Almost everything you see (name, texts, email, projects, tools, process, social links) lives there.

### Change social links
In `src/data/site.ts` → `socials`, paste your real URLs:
```ts
{ name: 'YouTube', url: 'https://youtube.com/@yourchannel' },
```
Links left as `''` are hidden automatically, so the site never shows a broken link.

### Add a new project
1. Put screenshots in `public/images/`, plus a 16:9 `thumb` picture for the chakra.
2. In `src/data/site.ts`, add an object at the **end** of `projects`, like the ones already there.
   `type: 'Game'` puts it on the rim of the chakra. The one `type: 'Website'` project is the centre.

### Add tools
Add a name to a group in `skills`. Project counts are worked out from each project's `tech` list.

### ACHOTA DRIVES screenshots
`public/images/achota-*.webp` are real captures from the game. Replace them with your own anytime (same names),
and update the captions in `projects` if needed. Remember to deploy the latest game version to Render so the
"Play in browser" link shows the same game.

## Folder structure
```
src/
  data/site.ts     all your content
  App.tsx          pages, targets and the page-opening effect
  pages/           Home, About, Projects, Skills, Contact
  components/      Chakra, Mandala (behind the archer), Backdrop (embers), Conch, ProjectSheet
  stage/           the 3D archer: layout.ts (positions), archer.ts, bolt.ts (lightning), gold.ts (jewellery), targets.ts
  index.css        colours, fonts and layout
public/arjun/      the archer's body, clothes and skin (MakeHuman assets, public domain CC0)
```
