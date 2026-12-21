// Builds every page of the site from content/site.json and content/games.json.
// Run:  node build.mjs      (Node 18+, no packages needed)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';

const site = JSON.parse(readFileSync('content/site.json', 'utf8'));
const games = JSON.parse(readFileSync('content/games.json', 'utf8'));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const base = site.url.endsWith('/') ? site.url : site.url + '/';
const client = (site.adsense?.client || '').trim();
const slots = site.adsense?.slots || {};
const year = new Date().getFullYear();

function adUnit(name, root) {
  const slot = (slots[name] || '').trim();
  if (!client || !slot) return '';
  const size = name === 'side'
    ? `style="display:inline-block;width:300px;height:600px"`
    : `style="display:block" data-ad-format="auto" data-full-width-responsive="true"`;
  return `<div class="ad"><span class="lbl">Advertisement</span><ins class="adsbygoogle" ${size} data-ad-client="${esc(client)}" data-ad-slot="${esc(slot)}"></ins></div>`;
}

function page({ root, path, title, desc, image, body, current, jsonld, scene }) {
  const canonical = base + path;
  const og = image ? base + 'assets/img/' + image : base + 'assets/img/' + games[0].og;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="A dark, colourful website of free browser games to play with friends. Visitors pick a game card, read its controls and tips, and press Play to start it in the page. Similar to an HTML5 game portal or arcade site.">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(og)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#07081a">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/css/site.css">
${client ? `<meta name="google-adsense-account" content="${esc(client)}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(client)}" crossorigin="anonymous"></script>` : '<!-- AdSense: set "client" in content/site.json and run node build.mjs -->'}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="logo" href="${root}index.html"><i aria-hidden="true">▶</i><span>Fun Games <b>With Friends</b></span></a>
<nav class="nav" aria-label="Main">
<a href="${root}index.html#games"${current === 'games' ? ' aria-current="page"' : ''}>Games</a>
<a class="opt" href="${root}about.html"${current === 'about' ? ' aria-current="page"' : ''}>About</a>
<a href="${root}contact.html"${current === 'contact' ? ' aria-current="page"' : ''}>Contact</a>
</nav></div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
<span>© ${year} ${esc(site.name)} · Games made by ${esc(site.owner)}</span>
<nav aria-label="Footer"><a href="${root}about.html">About</a><a href="${root}contact.html">Contact</a><a href="${root}privacy.html">Privacy Policy</a><a href="${root}terms.html">Terms of Use</a></nav>
</div></footer>
${scene ? `<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
<script src="${root}assets/js/scene.js" defer></script>
` : ''}<script src="${root}assets/js/site.js" defer></script>
</body>
</html>
`;
}

const card = (g, root) => `<a class="card tilt rv" data-tilt="8" href="${root}games/${g.slug}/index.html" style="--acc:${g.accent}">
<img class="thumb" src="${root}assets/img/${g.cover}" alt="${esc(g.title)} gameplay" width="1280" height="720" loading="lazy">
<div class="body"><div class="tags">${g.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
<h3>${esc(g.title)}</h3><p>${esc(g.short)}</p><span class="btn">▶ Play now</span></div></a>`;

// ---------- home ----------
const marquee = [...new Set(games.flatMap((g) => g.tags)), 'Free', 'No download', 'Play with friends'];
const spot = (g, i) => `<article class="spot rv${i % 2 ? ' flip' : ''}" style="--acc:${g.accent}">
<a class="stack tilt" data-tilt="14" href="games/${g.slug}/index.html" aria-label="Play ${esc(g.title)}">
<img class="l3" src="assets/img/${g.screenshots[1]?.[0] || g.cover}" alt="" width="1280" height="720" loading="lazy">
<img class="l2" src="assets/img/${g.screenshots[0]?.[0] || g.cover}" alt="" width="1280" height="720" loading="lazy">
<img class="l1" src="assets/img/${g.cover}" alt="${esc(g.title)} gameplay" width="1280" height="720" loading="lazy">
<span class="glare" aria-hidden="true"></span><span class="playdot" aria-hidden="true">▶</span></a>
<div class="info"><span class="genre">${esc(g.genre)}</span>
<h3>${esc(g.title)}</h3><p>${esc(g.short)}</p>
<ul class="chips">${g.features.slice(0, 4).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<a class="btn" href="games/${g.slug}/index.html">▶ Play ${esc(g.title)}</a></div></article>`;
const home = `<section class="hero3d">
<canvas class="scene3d" aria-hidden="true"></canvas>
<div class="shade" aria-hidden="true"></div>
<div class="wrap hin">
<span class="kicker">Free · No download · No sign-up</span>
<h1><span class="w1">Fun Games</span><span class="w2">With Friends</span></h1>
<p>${esc(site.tagline)}. Race through neon cities, battle in live trivia, and play right in your browser on any phone or computer.</p>
<div class="ctas"><a class="btn big" href="#games">▶ Start playing</a><a class="btn ghost big" href="games/${games.find((g) => g.slug === 'quizrush')?.slug || games[0].slug}/index.html">👥 Play with friends</a></div>
<div class="float"><span>🎮 ${games.length} games</span><span>👥 Multiplayer rooms</span><span>📱 Phone &amp; computer</span></div>
</div>
<a class="cue" href="#games" aria-label="Scroll to games"><span></span></a>
</section>
<div class="marq" aria-hidden="true"><div>${[...marquee, ...marquee, ...marquee].map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>
<div class="wrap">${adUnit('top')}</div>
<section class="sec wrap" id="games" aria-labelledby="games-h">
<h2 class="big-h rv" id="games-h">Pick a game. <em>Bring your friends.</em></h2>
<div class="spots">${games.map(spot).join('\n')}</div>
</section>
<section class="stats wrap rv" aria-label="Numbers">
<div><b data-count="1900" data-suffix="+">1,900+</b><span>trivia questions</span></div>
<div><b data-count="12">12</b><span>players in one room</span></div>
<div><b data-count="9">9</b><span>race tracks and arenas</span></div>
<div><b data-count="0">0</b><span>downloads needed</span></div>
</section>
<section class="sec wrap" aria-labelledby="all-h">
<h2 class="rv" id="all-h">All games</h2>
<div class="grid">${games.map((g) => card(g, '')).join('\n')}
<div class="card soon rv"><p><b style="color:var(--tx)">More games coming soon</b><br>New games are added here as they are made.</p></div></div>
</section>
<section class="sec wrap" aria-labelledby="how-h">
<h2 class="rv" id="how-h">How to play with friends</h2>
<div class="steps">
<div class="step tilt rv" data-tilt="8"><i>1</i><h3>Open a game</h3><p>Pick a game and press Play. It runs in your browser, so there is nothing to install.</p></div>
<div class="step tilt rv" data-tilt="8"><i>2</i><h3>Share the code</h3><p>In multiplayer games one player creates a room and sends the room code to friends.</p></div>
<div class="step tilt rv" data-tilt="8"><i>3</i><h3>Play together</h3><p>Friends join from their own phone or computer. No friends online? Try solo or AI mode.</p></div>
</div>
<div class="panel rv"><p style="margin:0">Fun Games With Friends is a small home for games made by ${esc(site.owner)}, a self-taught game developer from ${esc(site.country)}. Each game page has the controls, tips and screenshots, so you know what to expect before you press Play. <a href="about.html">About the creator →</a></p></div>
</section>
<div class="wrap">${adUnit('bottom')}</div>`;

const out = {};
out['index.html'] = page({
  root: '', path: '', title: `${site.name} | Free browser games to play with friends`, desc: site.description, body: home, current: 'games', scene: true,
  jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: base, description: site.description },
});

// ---------- game pages ----------
for (const g of games) {
  const root = '../../';
  const others = games.filter((o) => o.slug !== g.slug);
  const tall = g.orientation !== 'landscape';
  const body = `<div class="wrap" style="--acc:${g.accent}">
</div><section class="gband" style="--acc:${g.accent}"><canvas class="scene3d" data-lite="1" data-accent="${g.accent}" aria-hidden="true"></canvas><div class="shade" aria-hidden="true"></div>
<div class="wrap"><p class="crumbs"><a href="${root}index.html">Home</a> › <a href="${root}index.html#games">Games</a> › ${esc(g.title)}</p>
<div class="gh"><div><span class="genre">${esc(g.genre)}</span><h1>${esc(g.title)}</h1><p>${esc(g.short)}</p></div><div class="tags">${g.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div></div></div></section>
<div class="wrap" style="--acc:${g.accent}">
${adUnit('top')}
<div class="layout"><div>
<div class="pframe"><div class="player${tall ? ' tall' : ''}" id="player" data-src="${esc(g.playUrl)}" data-title="${esc(g.title)}">
<button class="start" type="button" aria-label="Play ${esc(g.title)}"><img src="${root}assets/img/${g.cover}" alt="" width="1280" height="720">
<span class="in"><span class="playbig" aria-hidden="true">▶</span><strong>Play ${esc(g.title)}</strong><small>Free · runs in your browser</small></span></button>
</div></div>
<div class="bar"><span id="status" role="status">Press Play to start. The first load can take up to a minute.</span>
<span class="acts"><button class="btn ghost" id="fullscreen" type="button">⛶ Fullscreen</button><a class="btn ghost" href="${esc(g.playUrl)}" target="_blank" rel="noopener">Open in new tab ↗</a></span></div>
${adUnit('bottom')}
<section class="panel rv" aria-labelledby="about-h"><h2 id="about-h">About ${esc(g.title)}</h2>${g.description.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
<div class="cols">
<section class="panel rv" aria-labelledby="feat-h"><h2 id="feat-h">Features</h2><ul class="list">${g.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
<section class="panel rv" aria-labelledby="ctrl-h"><h2 id="ctrl-h">How to play</h2><table class="keys"><tbody>${g.controls.map(([a, b]) => `<tr><td>${esc(a)}</td><td><kbd>${esc(b)}</kbd></td></tr>`).join('')}</tbody></table></section>
</div>
<section class="panel rv" aria-labelledby="tips-h"><h2 id="tips-h">Tips</h2><ul class="list">${g.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>
<section class="panel rv" aria-labelledby="shots-h"><h2 id="shots-h">Screenshots</h2><div class="shots">${g.screenshots.map(([s, c]) => `<figure><img src="${root}assets/img/${s}" alt="${esc(g.title)}: ${esc(c)}" width="1280" height="720" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>
</div>
<aside class="side" aria-label="More games"><div class="sticky">
${adUnit('side')}
<h2 style="font-size:1.1rem;margin:0">More games</h2>
${others.map((o) => `<a class="mini" href="${root}games/${o.slug}/index.html"><img src="${root}assets/img/${o.cover}" alt="" width="1280" height="720" loading="lazy"><span><b>${esc(o.title)}</b><small>${esc(o.genre)}</small></span></a>`).join('\n')}
${others.length ? '' : '<p class="pill">More games coming soon</p>'}
</div></aside>
</div></div>`;
  out[`games/${g.slug}/index.html`] = page({
    root, path: `games/${g.slug}/`, title: `${g.title}: play free online | ${site.name}`, desc: `${g.short} Play ${g.title} free in your browser on ${site.name}.`, image: g.og, body, current: 'games', scene: true,
    jsonld: { '@context': 'https://schema.org', '@type': 'VideoGame', name: g.title, description: g.short, genre: g.genre, url: base + `games/${g.slug}/`, image: base + 'assets/img/' + g.og, playMode: 'MultiPlayer', gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', author: { '@type': 'Person', name: site.owner }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
  });
}

// ---------- text pages ----------
const doc = (h, inner) => `<article class="doc wrap"><h1>${h}</h1>${inner}</article>`;
const updated = '21 December 2026';
out['about.html'] = page({ root: '', path: 'about.html', title: `About | ${site.name}`, desc: `About ${site.name} and its creator ${site.owner}.`, current: 'about', body: doc('About', `
<p>${esc(site.name)} is a home for free browser games made by <b>${esc(site.owner)}</b>, a self-taught game and web developer from ${esc(site.country)}.</p>
<p>The idea is simple: games you can open in a browser and play with your friends straight away. No downloads, no installs and no accounts needed to start. Multiplayer games use room codes, so you can play with friends on any phone or computer.</p>
<h2>The games</h2><ul>${games.map((g) => `<li><a href="games/${g.slug}/index.html">${esc(g.title)}</a>: ${esc(g.short)}</li>`).join('')}</ul>
<p>New games are added as they are made. Have an idea for a game, or found a bug? <a href="contact.html">Get in touch</a>.</p>
<h2>How the site is funded</h2><p>The games are free to play. The site may show ads to cover server costs and support new games. Ads are kept outside the game area so they do not get in the way of playing.</p>`) });
out['contact.html'] = page({ root: '', path: 'contact.html', title: `Contact | ${site.name}`, desc: `Contact ${site.name}.`, current: 'contact', body: doc('Contact', `
<p>Questions, bug reports, game ideas or business enquiries are all welcome.</p>
<p><b>Email:</b> <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
<p>When you report a bug, please include the game name, your device and browser, and what happened. A screenshot helps a lot.</p>`) });
out['privacy.html'] = page({ root: '', path: 'privacy.html', title: `Privacy Policy | ${site.name}`, desc: `Privacy Policy of ${site.name}.`, body: doc('Privacy Policy', `
<p class="upd">Last updated: ${updated}</p>
<p>This Privacy Policy explains what information is collected when you visit ${esc(site.name)} (the "Site") and play the games on it, and how it is used. The Site is run by ${esc(site.owner)} (${esc(site.country)}). Contact: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>
<h2>Information you give</h2>
<p>The games do not require an account. In multiplayer games you choose a nickname, which is shown to the other players in your room. Do not use your real full name or other personal details as a nickname. If a game offers an optional account, the username and game progress you choose are stored on that game's server.</p>
<h2>Information collected automatically</h2>
<p>Like most websites, the hosting providers of the Site and of the game servers may record technical data such as IP address, browser type and the pages requested, in order to deliver the pages and keep the service secure. The games store small amounts of data in your browser (local storage), such as your settings, progress and the room you joined, so that a refresh does not lose your game. You can clear this in your browser settings.</p>
<h2>Advertising and cookies</h2>
<p>The Site uses, or may use, Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this Site and/or other sites on the Internet.</p>
<p>You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">www.aboutads.info</a>. To learn how Google uses information from sites that use its services, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">How Google uses information from sites or apps that use our services</a>.</p>
<p>Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent before personalised ads are shown, through a consent message.</p>
<h2>Children</h2>
<p>The Site is meant for a general audience. It is not directed at children under 13, and it does not knowingly collect personal information from them. If you believe a child has given personal information, contact us and it will be deleted.</p>
<h2>Third-party links and game servers</h2>
<p>Each game runs on its own game server and may open in a frame on this Site. Links to other websites are covered by those websites' own privacy policies.</p>
<h2>Changes</h2>
<p>This policy may be updated from time to time. The date at the top shows the latest version.</p>`) });
out['terms.html'] = page({ root: '', path: 'terms.html', title: `Terms of Use | ${site.name}`, desc: `Terms of Use of ${site.name}.`, body: doc('Terms of Use', `
<p class="upd">Last updated: ${updated}</p>
<p>By using ${esc(site.name)} you agree to these terms.</p>
<h2>Playing the games</h2><p>The games are free to play for personal, non-commercial use. They are provided "as is", without warranties. Game servers can be offline or restart, and progress or rooms may be lost.</p>
<h2>Fair play</h2><p>Do not cheat, attack the servers, or use offensive nicknames. Players who break these rules may be removed from games.</p>
<h2>Content</h2><p>The games, artwork and text on this Site belong to ${esc(site.owner)} unless stated otherwise. Do not copy or re-upload the games elsewhere without permission.</p>
<h2>Contact</h2><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>`) });
out['404.html'] = page({ root: (site.url.match(/github\.io\/([^/]+)\//) ? '/' + site.url.match(/github\.io\/([^/]+)\//)[1] + '/' : '/'), path: '404.html', title: `Page not found | ${site.name}`, desc: 'Page not found.', body: doc('Page not found', `<p>That page does not exist. <a href="${base}">Go to all games</a>.</p>`) });

// ---------- extras ----------
out['ads.txt'] = client ? `google.com, ${client.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n` : '# Add your AdSense line here once approved, e.g.\n# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n';
out['robots.txt'] = `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`;
const urls = ['', ...games.map((g) => `games/${g.slug}/`), 'about.html', 'contact.html', 'privacy.html', 'terms.html'];
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>\n`;
out['.nojekyll'] = '';
out['favicon.svg'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcc4d"/><stop offset="1" stop-color="#ff5fa2"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><path d="M25 18l22 14-22 14z" fill="#1a0f2e"/></svg>\n`;

if (existsSync('games')) rmSync('games', { recursive: true });
for (const [p, c] of Object.entries(out)) { const d = p.split('/').slice(0, -1).join('/'); if (d) mkdirSync(d, { recursive: true }); writeFileSync(p, c); }
console.log('Built', Object.keys(out).length, 'files for', games.length, 'games.');
