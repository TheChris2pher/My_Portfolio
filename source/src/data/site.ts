// =====================================================================
//  EDIT THIS FILE to update the website. No other code needs to change.
//  Images live in /public/images (see README: "Replacing your photo").
// =====================================================================

export const person = {
  name: 'Krishna Sapkota',
  display: 'KRISHNA SAPKOTA',
  initials: 'KS',
  age: 19,
  tagline: ['Student', 'Web & Game Developer', 'Vibe Coder'],
  roles: ['Game Developer', 'Software Developer', 'Web Developer', 'Content Creator', 'Student'],
  statement: 'Turning imagination into digital reality.',
  support: 'Exploring technology, creating digital experiences, and building ideas into reality.',
  philosophy: 'Imagine it. Build it. Make it real.',
  about:
    "I'm Krishna Sapkota, a creative individual passionate about technology, game development, software development, and digital innovation. I love using AI-powered tools to transform ideas into real games, websites, applications, and other digital experiences. I'm self-taught, continuously learning, experimenting, and building things that bring my imagination to life.",
  identity: 'A creative individual who combines imagination, technology, and AI to build digital experiences.',
  interests: ['Game development', 'Web design', 'AI-assisted creation', 'Realistic 3D in Godot 4', 'Digital content'],
  photo: 'images/portrait.webp', // replace the file in /public/images (keep the name) or change this path
  photoAlt: 'Krishna Sapkota in a cap and dark shirt, looking to the side',
  email: 'sapkotakrishna005@gmail.com',
}

// Social links: paste your real profile URLs. Links left empty ('') are hidden automatically.
export const socials: { name: string; url: string }[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/share/14zPyXD6p38/' },
  { name: 'Instagram', url: 'https://www.instagram.com/chris2pra' },
  { name: 'Discord', url: 'https://discord.gg/Qhhu4caHb' },
  { name: 'YouTube', url: 'https://www.youtube.com/@chrisexplainedwrong' },
  { name: 'WhatsApp', url: 'https://wa.me/9779845354121' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@_chris2pher_' },
  { name: 'GitHub', url: 'https://github.com/TheChris2pher' },
]

export const areas = [
  { n: '01', title: 'Game Development', text: 'Creating interactive gaming experiences and exploring game mechanics, environments, multiplayer systems, and digital entertainment.' },
  { n: '02', title: 'Software Development', text: 'Building software concepts and experimenting with technology and AI-assisted development.' },
  { n: '03', title: 'Web Development', text: 'Creating modern websites, interactive interfaces, and digital experiences.' },
  { n: '04', title: 'Content Creation', text: 'Creating digital content and developing online communities.' },
  { n: '05', title: 'Creative Technology', text: 'Exploring innovative tools and technologies to transform ideas into real projects.' },
]

// Projects: add another object to this list to show a new project. "featured" gets the cinematic layout.
export type Project = {
  id: string; title: string; category: string; description: string; status: string;
  tech: string[]; features: string[]; url?: string; urlLabel?: string; featured?: boolean; accent?: string;
  // thumb: small poster used on the project cards (falls back to the first screenshot). type: groups the projects page filter.
  thumb?: string; type?: 'Game' | 'Website';
  screenshots: { src: string; caption: string }[];
}
export const projects: Project[] = [
  {
    id: 'fun-games-with-friends',
    title: 'FUN GAMES WITH FRIENDS',
    category: 'Browser Games Website',
    description: 'My own website for free browser games, with ACHOTA DRIVES, QuizRush, Cart Rush, Flashlight Hide & Seek, Chess, Doodlemat, Last Station and Heist Crew 3D ready to play. Laid out like a big game portal: a search bar for games by name or genre, a side menu of genres, featured games, scrolling rows of new games, and a page for every game with controls, tips and guides.',
    status: 'Live · new games added over time',
    tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'Node.js'],
    features: ['Search games by name or genre', 'Side menu with every genre', 'Featured games and scrolling game rows', 'Play games right on the page', 'Guides, FAQ and game pages', 'Add a new game from one list'],
    url: 'https://chris2pr.com/fun-games-with-friends/',
    urlLabel: 'Visit website',
    featured: true,
    accent: '#ffc94d',
    type: 'Website',
    screenshots: [
      { src: 'images/fgwf-home.webp', caption: 'Home page with featured games and game rows — screen capture' },
      { src: 'images/fgwf-search.webp', caption: 'Searching for racing games — screen capture' },
      { src: 'images/fgwf-games.webp', caption: 'All games with genre filters — screen capture' },
      { src: 'images/fgwf-game.webp', caption: 'Game page with the play area — screen capture' },
      { src: 'images/fgwf-guides.webp', caption: 'Guides and tips — screen capture' },
    ],
  },
  {
    id: 'achota-drives',
    title: 'ACHOTA DRIVES',
    category: 'Multiplayer Racing Game',
    description: 'An ambitious multiplayer racing game project featuring different vehicles, racing environments, competitive gameplay, and online multiplayer experiences. Update 1.1 adds my own graphics pipeline: wet roads and the sea reflect the world, lights glow with bloom, sun rays and lamp beams light up fog and rain, grass sways in the wind, and every track has its own colour grade. Update 1.2 brings real 3D car models and real roadside scenery: palm trees, forests, cacti, boulders, houses, factories and road props, streamed in near the player so it stays fast. Player accounts save progress, garage and settings to the server and stay logged in across visits.',
    status: 'In active development · playable in the browser',
    tech: ['JavaScript', 'Three.js', 'GLSL shaders', 'Node.js', 'Socket.IO', 'HTML', 'CSS'],
    features: ['Online races for 1–5 players', '6 vehicles and 6 characters', '8 tracks plus a battle arena', 'Dynamic weather and time of day', 'Reflections, bloom, sun rays and colour grading', 'Real 3D cars and roadside scenery', 'Accounts that save progress and settings', 'Keyboard, gamepad and touch controls'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/achota-drives/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    thumb: 'images/achota-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/achota-desert.webp', caption: 'Desert Storm with real cacti and boulders — in-game capture' },
      { src: 'images/achota-neon-rain.webp', caption: 'Neon City in heavy rain — in-game capture' },
      { src: 'images/achota-sunset.webp', caption: 'Sunset Coast — in-game capture' },
    ],
  },
  {
    id: 'quizrush',
    title: 'QUIZ RUSH',
    category: 'Multiplayer Trivia Game',
    description: 'A real-time multiplayer trivia game where friends join a room with a code and race to answer 20 questions. Speed and streaks earn bonus points, with live rankings after every round.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    features: ['Rooms for 1–12 players with a share code', '19 categories, 1,900+ questions', 'Speed and streak bonus scoring', 'Live leaderboard and instant rematch', 'Solo practice mode', 'Mobile and desktop layouts'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/quizrush/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#57e7de',
    thumb: 'images/quizrush-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/quizrush-question.webp', caption: 'Live round with leaderboard — in-game capture' },
      { src: 'images/quizrush-reveal.webp', caption: 'Answer reveal and points — in-game capture' },
      { src: 'images/quizrush-lobby.webp', caption: 'Room lobby with share code — in-game capture' },
      { src: 'images/quizrush-home.webp', caption: 'Home screen: host or join — in-game capture' },
    ],
  },
  {
    id: 'cart-rush',
    title: 'CART RUSH',
    category: 'Multiplayer Stunt Racing Game',
    description: 'A downhill shopping-cart race in 3D. Dodge rocks and swinging hammers, grab coins for nitro, shove rivals off line, and backflip off ramps on rocky mountain tracks. Race 3 bots or create a room for up to 4 friends.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Three.js', 'Node.js', 'HTML', 'CSS'],
    features: ['Online rooms for 2–4 players with a share code', 'Solo races against 3 bots', '6 tracks, including 3 stunt courses', 'Backflips, frontflips and shoves', 'Drivers and carts to unlock in the Garage', 'Keyboard, gamepad and touch controls'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/cart-rush/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#dafe40',
    thumb: 'images/cartrush-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/cartrush-gorge.webp', caption: 'Kali Gorge with coins and a turbo pad — in-game capture' },
      { src: 'images/cartrush-flip.webp', caption: 'Backflip off a ramp on Mustang Scree — in-game capture' },
      { src: 'images/cartrush-khumbu.webp', caption: 'Landing a backflip on Khumbu Icefall — in-game capture' },
      { src: 'images/cartrush-summit.webp', caption: 'Air time on Summit Run — in-game capture' },
      { src: 'images/cartrush-home.webp', caption: 'Home screen: pick a track, race solo or create a room — in-game capture' },
    ],
  },
  {
    id: 'flashlight-hide-and-seek',
    title: 'FLASHLIGHT HIDE & SEEK',
    category: 'Multiplayer Hide and Seek Game',
    description: 'Hide and seek in the dark. One player is the seeker with a flashlight and everyone else hides behind walls, cars and inside bushes. Walls block the beam, and hiders caught in the light are out. 20 maps, from a small backyard to a huge maze.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Canvas', 'Node.js', 'WebSockets', 'HTML', 'CSS'],
    features: ['Rooms with a share code, up to 24 players', '20 maps in 4 sizes', 'Easy, Medium, Hard and Expert maps', 'Flashlight with real line of sight', 'Bot practice mode', 'Keyboard, mouse and touch controls'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/flashlight-hide-and-seek/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#ffd166',
    thumb: 'images/fhs-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/fhs-hide.webp', caption: 'Hiding in a bush while the seeker sweeps past — in-game capture' },
      { src: 'images/fhs-seek.webp', caption: 'The flashlight finds a hider in the Castle — in-game capture' },
      { src: 'images/fhs-maze.webp', caption: 'Searching The Maze on Expert — in-game capture' },
      { src: 'images/fhs-lobby.webp', caption: 'Room lobby with share code and map picker — in-game capture' },
      { src: 'images/fhs-menu.webp', caption: 'Home screen: 20 maps from Easy to Expert — in-game capture' },
    ],
  },
  {
    id: 'chess',
    title: 'CHESS',
    category: 'Online Chess Game',
    description: 'Classic chess on a walnut and maple board with every rule included. Practise against bots rated from 100 to 3000, play a friend with a room code or invite link, get a quick match with a random player, or pass one device between two players.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Web Workers', 'Node.js', 'HTML', 'CSS'],
    features: ['Bots rated from 100 to 3000', 'Friend rooms with a share code and invite link', 'Quick match with random players', 'Chess clocks: 3+2, 5, 10, 15+10 or no clock', 'Same-screen mode for two players', 'Move list and PGN copy'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/chess/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#3d9bff',
    thumb: 'images/chess-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/chess-cover.webp', caption: "Playing the 1800 bot, with the knight's moves shown — in-game capture" },
      { src: 'images/chess-online.webp', caption: 'An online game with a friend, with chess clocks — in-game capture' },
      { src: 'images/chess-room.webp', caption: 'Create a room and share the code — in-game capture' },
      { src: 'images/chess-bots.webp', caption: 'Pick a bot from 100 to 3000 — in-game capture' },
      { src: 'images/chess-mate.webp', caption: 'Checkmate — in-game capture' },
    ],
  },
  {
    id: 'doodlemat',
    title: 'DOODLEMAT',
    category: 'Multiplayer Drawing and Guessing Game',
    description: 'A drawing and guessing party game. One player picks a word and draws it while everyone else races to guess it in the chat. Over 11,000 English words go from Easy for beginners to Expert, and the player who draws sees what each word means. Stuck on a word? The game can draw it for you. Create a room for up to 20 friends with a share code, or play on one screen and pass the phone around.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Canvas', 'Node.js', 'Express', 'Socket.IO', 'HTML', 'CSS'],
    features: ['Online rooms for 2 to 20 players', 'One-screen mode for parties and family', 'Over 11,000 English words in four levels, plus custom words', 'The meaning of every word for the player who draws', 'Auto draw when you are stuck', 'Normal, Hidden and Combination modes', '24 colors, five brush sizes, fill, eraser and undo', 'Build your own avatar'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/doodlemat/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#ffc531',
    thumb: 'images/doodlemat-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/doodlemat-guess.webp', caption: "Guessing a friend's drawing before time runs out — in-game capture" },
      { src: 'images/doodlemat-draw.webp', caption: 'The word meaning and auto draw button — in-game capture' },
      { src: 'images/doodlemat-choose.webp', caption: 'Each word comes with its meaning — in-game capture' },
      { src: 'images/doodlemat-room.webp', caption: 'Set up a room and share the code — in-game capture' },
    ],
  },
  {
    id: 'last-station',
    title: 'LAST STATION',
    category: 'Multiplayer 3D Mystery Game',
    description: 'A 3D social deduction game on a runaway night train. Two to ten friends do missions in six carriages to slow the train before a broken bridge, while hidden saboteurs knock people out and cause fires, blackouts and breakdowns. Meetings, chat and voting decide who gets thrown off, and every surviving passenger has to pull the emergency brake together at the end.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Three.js', 'WebGL', 'Node.js', 'WebSocket', 'HTML', 'CSS'],
    features: ['Online rooms for 2 to 10 players with a code and invite link', 'Saboteur mode and co-op mode', '26 missions, 13 kinds of mini-game and two-person team missions', 'Six sabotages, meetings with chat and voting', 'Build your own 3D character', 'Keyboard, touch and game controller'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/last-station/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#ffc24a',
    thumb: 'images/last-station-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/last-station-play.webp', caption: 'Passengers in the dining car before the first mission — in-game capture' },
      { src: 'images/last-station-mission.webp', caption: 'Repeat the light pattern to arm the alarm — in-game capture' },
      { src: 'images/last-station-meeting.webp', caption: 'An emergency meeting with chat and voting — in-game capture' },
    ],
  },
  {
    id: 'heist-crew',
    title: 'HEIST CREW 3D',
    category: 'Multiplayer 3D Stealth Game',
    description: 'A co-op stealth heist for 1 to 4 friends, played through a third-person camera you can turn. Each player takes a role: the Hacker shuts off lasers and cameras, the Safecracker opens locked doors and the vault, the Lookout lures guards away with noisemakers and the Runner carries the most loot. Four jobs, from a night museum to a jewel tower, get harder and pay more, and solo players can switch between all four crew members. Get caught and the guards go back to their rounds while your crew sneaks over to free you, then everyone climbs into the van and drives off through the garage.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Three.js', 'WebGL', 'Node.js', 'WebSocket', 'HTML', 'CSS'],
    features: ['Online crews of 1 to 4 players with a code and invite link', 'Four roles that need each other', 'Four maps from Easy to Expert with bigger rewards', 'Minimap, goal marker and a how-to card', 'A catch ends the alarm: sneak over and free your teammate', 'Climb into the van and drive away together', 'Solo play: switch to any crew member with 1 to 4 or a tap', 'Pause menu with resume, restart and quit', 'Keyboard and mouse, touch and game controller'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/heist-crew/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#f4c95d',
    thumb: 'images/heist-crew-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/heist-crew-museum.webp', caption: 'The Night Museum, with the minimap and the next step for each role — in-game capture' },
      { src: 'images/heist-crew-casino.webp', caption: 'The Royal Casino floor and the getaway van — in-game capture' },
      { src: 'images/heist-crew-plan.webp', caption: 'Plan the heist: pick a job and a role — in-game capture' },
    ],
  },
  {
    id: 'loamline',
    title: 'LOAMLINE',
    category: 'Multiplayer 3D Bike Racing Game',
    description: 'A downhill mountain-bike race and battle for friends. Riders ready up in a lobby, wait for the 3-2-1 countdown and race down the same procedurally built trail; the first to the finish wins and the race ends for everyone, with a ranking and a rematch. Boost pads and orbs fill a boost meter, and riding up beside a rival lets you shove them off their line, or off their bike if they are in the air. Three trails each have their own light and look: a golden afternoon, a lantern-lit dusk and a misty dawn. It plays on a keyboard, on a phone with an on-screen stick, or on a game controller with rumble.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Three.js', 'WebGL', 'Node.js', 'WebSocket', 'HTML', 'CSS'],
    features: ['Race mode: ready up, countdown, first to the finish wins', 'Boost pads, a boost meter and shoving rivals', 'Ride together online, with crew codes and an invite link', 'Procedural trails with instanced forests, rocks and lanterns', 'Generated PBR textures for dirt, rock, bark and needles', 'Planar reflections on ponds', 'Emission bloom, light shafts through the trees and film-style colour grading', 'Kickers, spins, flips and a combo multiplier', 'Landing assist and auto pedal for new riders', 'Keyboard, touch and game controller'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/loamline/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#ff5a36',
    thumb: 'images/loamline-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/loamline-ember.webp', caption: 'Ember Ridge at dusk, with lanterns along the trail — in-game capture' },
      { src: 'images/loamline-frost.webp', caption: 'A reflecting pond on the misty Frost Hollow trail — in-game capture' },
      { src: 'images/loamline-menu.webp', caption: 'Pick a trail, your name and a crew code — in-game capture' },
    ],
  },
  {
    id: 'sinking-island',
    title: 'Sinking Island',
    category: 'Turn-based Survival Board Game',
    description: 'A dice game where every move changes the board. Players hop across a tropical island, leaving open water behind them. A high roll gives you more choices, but a single well-placed hop can cut off a rival. I built the island and animal pieces with Canvas, added bots that look for escape routes and choke points, and designed the controls for friends passing one phone around.',
    status: 'Live · playable in the browser',
    tech: ['JavaScript', 'Canvas 2D', 'Web Audio', 'HTML', 'CSS'],
    features: ['Solo play against bots or 2 to 8 players sharing one screen','Three board sizes based on player count, with 37, 61 or 91 tiles','Jump across gaps or use Smash to cut off a rival','Optional High Tide mode sinks extra coastal tiles after each round','Touch, mouse and keyboard controls'],
    url: 'https://chris2pr.com/fun-games-with-friends/games/sinking-island/',
    urlLabel: 'Play on Fun Games With Friends',
    featured: true,
    accent: '#22d3c5',
    thumb: 'images/sinking-island-thumb.webp',
    type: 'Game',
    screenshots: [
      { src: 'images/sinking-island-board.webp', caption: 'Four rivals and five treasure chests on a fresh island' },
      { src: 'images/sinking-island-path.webp', caption: 'The fox can reach the glowing tiles in one hop' },
      { src: 'images/sinking-island-jump.webp', caption: 'Blue tiles show where Jump can take the fox across a gap' },
    ],
  },
  {
    "id": "stickman-blitzknuckle",
    "title": "Stickman: Blitzknuckle",
    "category": "Local 2D Fighting Game",
    "description": "A rooftop duel where both fighters start with the same health and the same moves. I made Expert harder by changing how quickly the CPU reads a kick, guards or counters. Each fighter gets one charge every 15 seconds, so launching a Blast means giving up a Dash until the meter fills again. I built the arena and animated the fighters in Canvas, with controls for two gamepads, a shared keyboard or a touchscreen.",
    "status": "Live · playable in the browser",
    "tech": [
      "JavaScript",
      "Canvas 2D",
      "Gamepad API",
      "Web Audio",
      "HTML",
      "CSS"
    ],
    "features": [
      "Solo fights on Easy, Normal, Hard or Expert",
      "Local two-player matches on a shared screen",
      "Equal starting health, move damage and charge times for both fighters",
      "A shared charge for two different super moves",
      "Gamepad, keyboard and multi-touch controls"
    ],
    "url": "https://chris2pr.com/fun-games-with-friends/games/stickman-blitzknuckle/",
    "urlLabel": "Play on Fun Games With Friends",
    "featured": true,
    "accent": "#46f5ff",
    "thumb": "images/stickman-blitzknuckle-thumb.webp",
    "type": "Game",
    "screenshots": [
      {
        "src": "images/stickman-blitzknuckle-guard.webp",
        "caption": "Red lands a kick against Blue’s guard for one point of damage"
      },
      {
        "src": "images/stickman-blitzknuckle-counter.webp",
        "caption": "Blue connects with a quick punch at close range"
      },
      {
        "src": "images/stickman-blitzknuckle-blast.webp",
        "caption": "Blue launches an energy blast while Red still has a full charge"
      }
    ]
  },
  {
    "id": "jhapad-jatra",
    "title": "Jhapad Jatra (झापड जात्रा)",
    "category": "3D Arcade Fighting Game",
    "description": "I built a first-person arcade game around four 3D rivals and a choice of three moves. In Time Rush, players have to decide whether to repeat a familiar move or follow the changing gold prompt for a faster recovery. I added guest recovery codes so players can bring their scores to a new device before linking an account.",
    "status": "Live · playable in the browser",
    "tech": [
      "Three.js",
      "JavaScript",
      "Gamepad API",
      "Web Audio",
      "Cloudflare D1"
    ],
    "features": [
      "Four 3D rivals in a first-person arena",
      "Solo and Mixed matches from one to three rounds",
      "Time Rush challenges of 30, 60 or 90 seconds",
      "Unlimited play with a save after every online KO",
      "Overall and character leaderboards"
    ],
    "url": "https://chris2pr.com/fun-games-with-friends/games/jhapad-jatra/",
    "urlLabel": "Play on Fun Games With Friends",
    "featured": true,
    "accent": "#ffe650",
    "thumb": "images/jhapad-jatra-cover.webp",
    "type": "Game",
    "screenshots": [
      {
        "src": "images/jhapad-jatra-cover.webp",
        "caption": "The four rivals in Jhapad Jatra"
      },
      {
        "src": "images/jhapad-jatra-mixed.webp",
        "caption": "Mixed mode switches rivals between rounds"
      },
      {
        "src": "images/jhapad-jatra-rush.webp",
        "caption": "A 60-second Time Rush challenge"
      }
    ]
  },
]

// Tools: add a name to any group. No skill levels on purpose: these are tools I work with and explore.
export const skills = [
  { group: 'Development', items: ['JavaScript', 'HTML', 'CSS'] },
  { group: 'Software & tools', items: ['Visual Studio Code', 'GitHub', 'Godot'] },
  { group: 'AI tools', items: ['Claude AI', 'ChatGPT'] },
]

export const process = [
  { n: '01', title: 'Imagine', text: 'Every project starts with an idea.' },
  { n: '02', title: 'Explore', text: 'Research possibilities and technologies.' },
  { n: '03', title: 'Create', text: 'Turn concepts into real projects.' },
  { n: '04', title: 'Experiment', text: 'Test, learn, and improve.' },
  { n: '05', title: 'Build', text: 'Transform experiments into complete digital experiences.' },
]

// Achievements: add real milestones here, e.g. { year: '2027', title: 'Game jam winner', text: '...' }.
export const achievements: { year: string; title: string; text: string }[] = []
