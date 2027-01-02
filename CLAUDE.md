# Notes for Claude

- When adding a new game, always put it at the **end** of every list: `projects` in `source/src/data/site.ts`, and `content/games.json` in the FUN-GAMES-WITH-FRIENDS repository (plus its guide at the end of `content/guides.json`).
- Portfolio: after editing `source/`, run `npm run deploy` in `source/`, then delete the old hashed files in `assets/` that `index.html` no longer uses.
- Fun Games With Friends lives in its own repository, TheChris2pher/FUN-GAMES-WITH-FRIENDS (chris2pr.com/fun-games-with-friends/). After editing `content/` there, run `node build.mjs`.
- Projects: games ride on the rim of the chakra and Fun Games With Friends is its still centre; each project opens at `projects.html#<id>`. Game projects link to their page on chris2pr.com/fun-games-with-friends/games/<slug>/.
- Design: pure black background, gold, realistic 3D Arjuna archer who shoots the target of the page being opened. No achievements section.
