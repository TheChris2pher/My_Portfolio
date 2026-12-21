# Notes for Claude

- When adding a new game, always put it at the **end** of every list: `projects` in `source/src/data/site.ts`, and `fun-games-with-friends/content/games.json` (plus its guide at the end of `content/guides.json`).
- Portfolio: after editing `source/`, run `npm run deploy` in `source/`, then delete the old hashed files in `assets/` that `index.html` no longer uses.
- Fun Games With Friends: after editing `content/`, run `node build.mjs` in `fun-games-with-friends/`.
