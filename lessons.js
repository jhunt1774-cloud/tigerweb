window.LESSONS = [
  {
    id: 'l1',
    track: 'Foundations',
    title: 'HTML Basics: Build the Team Homepage',
    estimate: '45–60 min',
    skill: 'HTML structure',
    instructions: `
## What you'll build
A simple homepage for your high school baseball team.

## Do this
1. Open **index.html** in the editor.
2. Change the title and heading to your school/team.
3. Add a short welcome paragraph.
4. Add a navigation list with links to:
   - Players
   - Schedule
   - Stats
   - Highlights

> You’ll build those pages in later lessons.

## Run it
Click **Run / Preview** and make sure your links appear and the page looks right.
`,
    hint: `
Use semantic tags:
- \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`
And a list inside nav:
- \`<ul><li><a href="players.html">Players</a></li> ...\`
`,
    solution: `
Example nav:
\n\n\`\`\`
<nav>
  <ul>
    <li><a href="players.html">Players</a></li>
    <li><a href="schedule.html">Schedule</a></li>
    <li><a href="stats.html">Stats</a></li>
    <li><a href="highlights.html">Highlights</a></li>
  </ul>
</nav>
\`\`\`
`,
    starterFiles: {
      'index.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="site-header">
    <h1>Ironton Tiger Baseball</h1>
    <p class="tagline">Work. Hustle. Team.</p>

    <nav class="nav">
      <ul>
        <li><a href="players.html">Players</a></li>
        <li><a href="schedule.html">Schedule</a></li>
        <li><a href="stats.html">Stats</a></li>
        <li><a href="highlights.html">Highlights</a></li>
      </ul>
    </nav>
  </header>

  <main class="container">
    <section class="card">
      <h2>Welcome</h2>
      <p>Update this paragraph with your team message, announcements, and goals for the season.</p>
    </section>

    <section class="grid">
      <div class="card">
        <h2>Latest Score</h2>
        <p>Add your latest game result here.</p>
      </div>
      <div class="card">
        <h2>Next Game</h2>
        <p>Add your next game date/opponent here.</p>
      </div>
    </section>
  </main>

  <footer class="footer">
    <p>© <span id="year"></span> Ironton Tiger Baseball</p>
  </footer>

  <script>
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.site-header{padding:22px 18px;border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin-top:6px}
.nav ul{display:flex;gap:14px;list-style:none;padding:0;margin:14px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.footer{padding:18px;color:var(--muted);text-align:center}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
`
    },
    goals: [
      {
        title: 'Page has a nav with 4 links',
        desc: 'Your homepage should contain a <nav> and links to players, schedule, stats, and highlights.',
        check: (files) => {
          const html = files['index.html'] || '';
          const hasNav = /<nav[\s\S]*?<\/nav>/i.test(html);
          const hasPlayers = /href=["']players\.html["']/i.test(html);
          const hasSchedule = /href=["']schedule\.html["']/i.test(html);
          const hasStats = /href=["']stats\.html["']/i.test(html);
          const hasHighlights = /href=["']highlights\.html["']/i.test(html);
          const pass = hasNav && hasPlayers && hasSchedule && hasStats && hasHighlights;
          return { pass, message: pass ? 'Nav + all 4 links found.' : 'Make sure your <nav> includes links to players.html, schedule.html, stats.html, highlights.html.' };
        }
      },
      {
        title: 'Uses a CSS file',
        desc: 'Your HTML should link a stylesheet and the CSS file should include at least one rule.',
        check: (files) => {
          const html = files['index.html'] || '';
          const css = files['style.css'] || '';
          const linked = /<link[^>]+href=["']\.\/style\.css["']/i.test(html);
          const hasRule = /\{[\s\S]*?\}/.test(css);
          const pass = linked && hasRule;
          return { pass, message: pass ? 'style.css linked and has rules.' : 'Link ./style.css in index.html and add at least one CSS rule.' };
        }
      }
    ],
    quiz: [
      { prompt: 'What tag is best for your site navigation?', options: ['<nav>', '<aside>', '<span>', '<meta>'], answerIndex: 0 },
      { prompt: 'Where does the CSS link tag belong?', options: ['Inside <head>', 'Inside <footer>', 'After </html>', 'Inside <nav>'], answerIndex: 0 },
    ]
  },

  {
    id: 'l2',
    track: 'Foundations',
    title: 'CSS Layout: Orange & Black Theme + Cards',
    estimate: '45–60 min',
    skill: 'CSS selectors and layout',
    instructions: `
## Goal
Make the homepage look like a modern team site.

## Do this
1. In **style.css**, change:
   - background colors
   - link button styles
   - card spacing / borders
2. Add a **hero section**:
   - big title
   - short subtitle
   - one call-to-action link (ex: "See the Roster")

## Run it
Use preview and resize your browser. Make sure it looks good on mobile.
`,
    hint: `
Use:
- \`max-width\`, \`margin: 0 auto\`, \`padding\`
- \`display: grid\` and \`gap\`
- Media query: \`@media (max-width: 700px)\`
`,
    solution: `
A good pattern is:
\n\n\`\`\`
.container{max-width:980px;margin:0 auto;padding:18px;}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
\`\`\`
`,
    starterFiles: {
      'index.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="hero">
    <div class="container">
      <h1>Ironton Tiger Baseball</h1>
      <p class="tagline">Orange & Black. Built for the season.</p>
      <a class="cta" href="players.html">See the Roster</a>

      <nav class="nav">
        <ul>
          <li><a href="players.html">Players</a></li>
          <li><a href="schedule.html">Schedule</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="grid">
      <div class="card">
        <h2>Announcements</h2>
        <p>Add tryout info, practice times, and reminders.</p>
      </div>
      <div class="card">
        <h2>Next Game</h2>
        <p>Opponent, date, and location.</p>
      </div>
    </section>
  </main>

  <footer class="footer">
    <p>© <span id="year"></span> Ironton Tiger Baseball</p>
  </footer>

  <script>document.getElementById('year').textContent = new Date().getFullYear();</script>
</body>
</html>
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --orange2:#ffd36d;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.hero{border-bottom:2px solid rgba(255,122,0,.55);
  background: radial-gradient(900px 360px at 10% 0%, rgba(255,122,0,.25), transparent 60%);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.cta{display:inline-block;background:linear-gradient(180deg,var(--orange),rgba(255,122,0,.7));
  color:#1b0f00;font-weight:800;padding:10px 12px;border-radius:12px;text-decoration:none;border:1px solid rgba(255,255,255,.14)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10)}
.footer{padding:18px;color:var(--muted);text-align:center}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
`
    },
    goals: [
      {
        title: 'Has a hero section with CTA link',
        desc: 'Your HTML should include a hero header with a call-to-action link.',
        check: (files) => {
          const html = files['index.html'] || '';
          const pass = /class=["']hero["']/.test(html) && /class=["']cta["']/.test(html);
          return { pass, message: pass ? 'Hero + CTA found.' : 'Add a hero section (class="hero") and a CTA link (class="cta").' };
        }
      },
      {
        title: 'Uses a media query for mobile',
        desc: 'Your CSS should include at least one @media rule.',
        check: (files) => {
          const css = files['style.css'] || '';
          const pass = /@media\s*\(/.test(css);
          return { pass, message: pass ? 'Media query found.' : 'Add an @media (max-width: ...) block to style.css.' };
        }
      }
    ],
    quiz: [
      { prompt: 'Which CSS property creates a 2-column layout easily?', options: ['display: grid', 'float: left', 'position: fixed', 'text-decoration'], answerIndex: 0 },
      { prompt: 'What does @media do?', options: ['Changes styles based on screen size', 'Adds JavaScript', 'Creates a link', 'Stores data'], answerIndex: 0 },
    ]
  },

  {
    id: 'l3',
    track: 'Pages',
    title: 'Roster Page: Player Cards + Bio Links',
    estimate: '60–75 min',
    skill: 'Multi-page sites',
    instructions: `
## Goal
Create **players.html** that shows player cards. Each card links to a player bio page.

## Do this
1. Create \`players.html\` with:
   - Page title
   - A grid of player cards (name, year, position)
   - Each card links to \`player.html?id=12\` (we’ll build dynamic bios next)
2. Add shared styles to **style.css** so cards look consistent.

## Run it
Click a player — it should go to the bio page (it won’t be dynamic yet).
`,
    hint: `
Use a card link like:
\n\n\`\`\`
<a class="player-card" href="player.html?id=1">
  <h3>Jordan Smith</h3>
  <p>Year: 11 • Position: SS</p>
</a>
\`\`\`
`,
    solution: `
Make the whole card clickable by using an <a> wrapper with display:block.
`,
    starterFiles: {
      'players.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Players — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Players</h1>
      <p class="tagline">Click a player for their bio.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="schedule.html">Schedule</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="player-grid">
      <a class="player-card" href="player.html?id=1">
        <h3>Jordan Smith</h3>
        <p>Year: 11 • Position: SS</p>
      </a>
      <a class="player-card" href="player.html?id=2">
        <h3>Alex Johnson</h3>
        <p>Year: 12 • Position: P</p>
      </a>
      <a class="player-card" href="player.html?id=3">
        <h3>Chris Lee</h3>
        <p>Year: 10 • Position: C</p>
      </a>
    </section>
  </main>
</body>
</html>
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.subheader{border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}

.player-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.player-card{
  display:block;
  background:var(--card);
  padding:14px;
  border-radius:14px;
  border:1px solid rgba(255,255,255,.10);
  text-decoration:none;
  color:var(--text);
}
.player-card:hover{border-color:rgba(255,122,0,.7);transform: translateY(-1px)}
.player-card p{color:var(--muted);margin:6px 0 0}
@media(max-width:850px){.player-grid{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.player-grid{grid-template-columns:1fr}}
`
    },
    goals: [
      {
        title: 'Roster uses clickable player cards',
        desc: 'players.html should include at least 3 .player-card links.',
        check: (files) => {
          const html = files['players.html'] || '';
          const matches = html.match(/class=["']player-card["']/g) || [];
          const pass = matches.length >= 3 && /href=["']player\.html\?id=/.test(html);
          return { pass, message: pass ? `Found ${matches.length} player cards linking to player.html?id=...` : 'Add at least 3 player cards (<a class="player-card" href="player.html?id=...">).' };
        }
      },
      {
        title: 'Uses responsive grid',
        desc: 'style.css should include at least one @media rule for the player grid.',
        check: (files) => {
          const css = files['style.css'] || '';
          const pass = /@media\(/.test(css) && /player-grid/.test(css);
          return { pass, message: pass ? 'Responsive player grid found.' : 'Add a media query that changes .player-grid columns on smaller screens.' };
        }
      }
    ],
    quiz: [
      { prompt: 'What makes an entire card clickable?', options: ['Wrap the card in an <a> tag', 'Use <b>', 'Use <meta>', 'Use <script>'], answerIndex: 0 },
      { prompt: 'Which attribute creates a link destination?', options: ['href', 'src', 'alt', 'rel'], answerIndex: 0 },
    ]
  },

  {
    id: 'l4',
    track: 'JavaScript',
    title: 'Dynamic Player Bio Page: Read data by id',
    estimate: '75–90 min',
    skill: 'JS + URL params',
    instructions: `
## Goal
Create a single bio page (**player.html**) that shows a player based on \`?id=\`.

## Do this
1. Open **player.html** and **players-data.js**.
2. Add a few players into the data array.
3. In player.html, JS should:
   - read \`id\` from the URL
   - find the matching player
   - render name, year, position, and bio

## Run it
Try:
- \`player.html?id=1\`
- \`player.html?id=2\`
`,
    hint: `
Read URL params:
\n\n\`\`\`
const params = new URLSearchParams(location.search);
const id = Number(params.get('id'));
\`\`\`
Find player:
\n\n\`\`\`
const p = PLAYERS.find(x => x.id === id);
\`\`\`
`,
    solution: `
If no player is found, show a friendly message and link back to players.html.
`,
    starterFiles: {
      'players-data.js': `export const PLAYERS = [
  { id: 1, name: "Jordan Smith", year: 11, position: "SS", bio: "Quick hands and a strong arm. Leads by example." },
  { id: 2, name: "Alex Johnson", year: 12, position: "P", bio: "A power pitcher with a sharp breaking ball." },
  { id: 3, name: "Chris Lee", year: 10, position: "C", bio: "Great game-caller and blocks everything in the dirt." }
];`,
      'player.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Player Bio — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1 id="player-name">Player</h1>
      <p class="tagline" id="player-meta"></p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>Bio</h2>
      <p id="player-bio">Loading…</p>
      <p><a class="link" href="players.html">← Back to Players</a></p>
    </section>
  </main>

  <script type="module">
    import { PLAYERS } from './players-data.js';

    const params = new URLSearchParams(location.search);
    const id = Number(params.get('id'));

    const p = PLAYERS.find(x => x.id === id);

    const nameEl = document.getElementById('player-name');
    const metaEl = document.getElementById('player-meta');
    const bioEl = document.getElementById('player-bio');

    if(!p){
      nameEl.textContent = 'Player not found';
      metaEl.textContent = '';
      bioEl.textContent = 'No player matched that id. Try going back to the roster.';
    }else{
      nameEl.textContent = p.name;
      metaEl.textContent = `Year: ${p.year} • Position: ${p.position}`;
      bioEl.textContent = p.bio;
    }
  </script>
</body>
</html>
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.subheader{border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10)}
.link{color:var(--orange);text-decoration:none}
.link:hover{text-decoration:underline}
`
    },
    goals: [
      {
        title: 'Reads id from URL',
        desc: 'player.html should use URLSearchParams to get ?id=.',
        check: (files) => {
          const html = files['player.html'] || '';
          const pass = /URLSearchParams\(location\.search\)/.test(html) && /params\.get\(['"]id['"]\)/.test(html);
          return { pass, message: pass ? 'URL param logic found.' : 'Use new URLSearchParams(location.search) and params.get("id").' };
        }
      },
      {
        title: 'Loads player data from players-data.js',
        desc: 'player.html should import PLAYERS and find by id.',
        check: (files) => {
          const html = files['player.html'] || '';
          const pass = /import\s+\{\s*PLAYERS\s*\}/.test(html) && /PLAYERS\.find/.test(html);
          return { pass, message: pass ? 'Imports + finds player by id.' : 'Import { PLAYERS } and use PLAYERS.find(x => x.id === id).' };
        }
      }
    ],
    quiz: [
      { prompt: 'Where is the query string stored in the browser?', options: ['location.search', 'location.hash', 'document.title', 'navigator.userAgent'], answerIndex: 0 },
      { prompt: 'What does Array.find return?', options: ['The first matching item (or undefined)', 'A new array', 'A number', 'Nothing'], answerIndex: 0 },
    ]
  },

  {
    id: 'l5',
    track: 'Data',
    title: 'CSV Import: Load Stats into a Table',
    estimate: '90–120 min',
    skill: 'CSV → table rendering',
    instructions: `
## Goal
Build **stats.html** that can import stats from a CSV file.

You’ll support this workflow:
- Coach (or you) uploads a CSV
- The page shows a table immediately (no backend needed)

## CSV format (example)
\n\n\`\`\`
number,name,ab,h,r,avg
12,Jordan Smith,34,10,14,.412
7,Alex Johnson,22,6,7,.318
\`\`\`

## Do this
1. Open **stats.html** and **stats.js**
2. Use the file input to load a CSV.
3. Parse it with PapaParse (already included) and render a table.

## Run it
Use the sample CSV file in this lesson: **sample-stats.csv**
`,
    hint: `
Read a file:
\n\n\`\`\`
input.addEventListener('change', async () => {
  const file = input.files[0];
  const text = await file.text();
});
\`\`\`
Parse CSV with PapaParse:
\n\n\`\`\`
const parsed = Papa.parse(text, { header:true, skipEmptyLines:true });
\`\`\`
`,
    solution: `
Render a header row using the keys from parsed.data[0], then render each row.
`,
    starterFiles: {
      'stats.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Stats — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Stats</h1>
      <p class="tagline">Upload a CSV to update stats.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>Upload stats CSV</h2>
      <input id="csv" type="file" accept=".csv" />
      <p class="note">Tip: Keep the first row as headers (number,name,ab,h,r,avg, etc.).</p>
    </section>

    <section class="card">
      <h2>Team Stats</h2>
      <div id="table"></div>
    </section>
  </main>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>
  <script type="module" src="./stats.js"></script>
</body>
</html>
`,
      'stats.js': `const input = document.getElementById('csv');
const tableWrap = document.getElementById('table');

function renderTable(rows){
  if(!rows.length){
    tableWrap.innerHTML = '<p class="note">No rows found.</p>';
    return;
  }
  const cols = Object.keys(rows[0]);
  const thead = '<tr>' + cols.map(c => \`<th>\${c}</th>\`).join('') + '</tr>';
  const tbody = rows.map(r => '<tr>' + cols.map(c => \`<td>\${r[c] ?? ''}</td>\`).join('') + '</tr>').join('');
  tableWrap.innerHTML = \`
    <table class="table">
      <thead>\${thead}</thead>
      <tbody>\${tbody}</tbody>
    </table>
  \`;
}

input.addEventListener('change', async () => {
  const file = input.files?.[0];
  if(!file) return;

  const text = await file.text();
  const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });

  if(parsed.errors?.length){
    tableWrap.innerHTML = '<p class="note">CSV parse error — check formatting.</p>';
    console.log(parsed.errors);
    return;
  }
  renderTable(parsed.data);
});
`,
      'sample-stats.csv': `number,name,ab,h,r,avg
12,Jordan Smith,34,10,14,.412
7,Alex Johnson,22,6,7,.318
3,Chris Lee,18,4,5,.278
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.subheader{border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10);margin-top:12px}
.note{color:var(--muted)}
.table{width:100%;border-collapse:collapse;margin-top:10px}
.table th,.table td{border:1px solid rgba(255,255,255,.10);padding:8px;text-align:left}
.table th{background:rgba(255,122,0,.14)}
`
    },
    goals: [
      {
        title: 'Uses file input + PapaParse',
        desc: 'stats.html should include a file input and load PapaParse.',
        check: (files) => {
          const html = files['stats.html'] || '';
          const pass = /type=["']file["']/.test(html) && /papaparse/i.test(html);
          return { pass, message: pass ? 'File input + PapaParse present.' : 'Add <input type="file"> and include PapaParse script.' };
        }
      },
      {
        title: 'Renders a table from parsed CSV rows',
        desc: 'stats.js should call Papa.parse and create a <table>.',
        check: (files) => {
          const js = files['stats.js'] || '';
          const pass = /Papa\.parse/.test(js) && /<table/.test(js);
          return { pass, message: pass ? 'Parsing + table render found.' : 'Parse with Papa.parse(...{header:true}) and render a <table>.' };
        }
      }
    ],
    quiz: [
      { prompt: 'What does header:true do in PapaParse?', options: ['Uses first row as keys', 'Sorts rows', 'Downloads the file', 'Adds styling'], answerIndex: 0 },
      { prompt: 'What kind of site is this (no backend) stats uploader?', options: ['Client-side only', 'Database-driven', 'Server-rendered only', 'A mobile app'], answerIndex: 0 },
    ]
  },

  {
    id: 'l6',
    track: 'Video',
    title: 'Highlights Page: 3 Ways to Add Videos',
    estimate: '60–90 min',
    skill: 'Embeds + file-based playlists',
    instructions: `
## Goal
Build **highlights.html** with multiple ways to add videos.

We’ll support 3 options:
1) **YouTube embed** (easy for players)
2) **Direct video file** (MP4 hosted in the repo or elsewhere)
3) **CSV playlist** (upload a CSV of highlight links)

## Do this
1. Open highlights.html + highlights.js
2. Add at least:
   - one YouTube embed
   - one <video> tag
   - CSV import that renders a list of videos (as embeds or links)

## CSV format
\n\n\`\`\`
title,url,type
Walk-off single,https://www.youtube.com/watch?v=xxxx,youtube
Bullpen session,./videos/bullpen.mp4,mp4
\`\`\`
`,
    hint: `
YouTube embed URL pattern:
- watch URL: https://www.youtube.com/watch?v=XXXX
- embed URL: https://www.youtube.com/embed/XXXX

For MP4:
\n\n\`\`\`
<video controls src="./videos/clip.mp4"></video>
\`\`\`
`,
    solution: `
When type=youtube, convert watch?v= to embed/.
When type=mp4, render a <video>.
`,
    starterFiles: {
      'highlights.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Highlights — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Highlights</h1>
      <p class="tagline">Players can add videos in more than one way.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>Option 1: YouTube Embed</h2>
      <div class="video-grid">
        <div class="video-card">
          <h3>Example: Game clip</h3>
          <iframe class="yt" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video" allowfullscreen></iframe>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Option 2: Direct MP4 Video</h2>
      <p class="note">This works if the MP4 is hosted somewhere reachable (or stored in your repo). GitHub Pages is OK for small files.</p>
      <video class="mp4" controls src="./videos/sample.mp4"></video>
    </section>

    <section class="card">
      <h2>Option 3: Upload a Highlight Playlist CSV</h2>
      <input id="csv" type="file" accept=".csv" />
      <div id="list" class="video-grid"></div>
    </section>
  </main>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>
  <script type="module" src="./highlights.js"></script>
</body>
</html>
`,
      'highlights.js': `const input = document.getElementById('csv');
const list = document.getElementById('list');

function toYouTubeEmbed(url){
  try{
    const u = new URL(url);
    if(u.hostname.includes('youtube.com')){
      const v = u.searchParams.get('v');
      if(v) return 'https://www.youtube.com/embed/' + v;
    }
    if(u.hostname === 'youtu.be'){
      const id = u.pathname.replace('/','');
      if(id) return 'https://www.youtube.com/embed/' + id;
    }
  }catch{ /* ignore */ }
  return url;
}

function renderItem(item){
  const title = item.title || 'Highlight';
  const url = item.url || '';
  const type = (item.type || '').toLowerCase().trim();

  const card = document.createElement('div');
  card.className = 'video-card';

  if(type === 'youtube'){
    const embed = toYouTubeEmbed(url);
    card.innerHTML = \`
      <h3>\${title}</h3>
      <iframe class="yt" src="\${embed}" title="\${title}" allowfullscreen></iframe>
    \`;
  }else if(type === 'mp4'){
    card.innerHTML = \`
      <h3>\${title}</h3>
      <video class="mp4" controls src="\${url}"></video>
    \`;
  }else{
    card.innerHTML = \`
      <h3>\${title}</h3>
      <p class="note"><a class="link" href="\${url}" target="_blank" rel="noreferrer">Open video link</a></p>
    \`;
  }

  return card;
}

input?.addEventListener('change', async () => {
  const file = input.files?.[0];
  if(!file) return;
  const text = await file.text();
  const parsed = Papa.parse(text, { header:true, skipEmptyLines:true });
  if(parsed.errors?.length){
    list.innerHTML = '<p class="note">CSV error — check formatting.</p>';
    console.log(parsed.errors);
    return;
  }
  list.innerHTML = '';
  parsed.data.forEach(row => list.appendChild(renderItem(row)));
});
`,
      'sample-highlights.csv': `title,url,type
Walk-off single,https://www.youtube.com/watch?v=dQw4w9WgXcQ,youtube
Bullpen session,./videos/sample.mp4,mp4
Recruiting clip,https://vimeo.com/,link
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.subheader{border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10);margin-top:12px}
.note{color:var(--muted)}
.link{color:var(--orange);text-decoration:none}
.link:hover{text-decoration:underline}
.video-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.video-card{border:1px solid rgba(255,255,255,.10);border-radius:14px;padding:10px;background:rgba(0,0,0,.20)}
.yt{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:black}
.mp4{width:100%;border-radius:12px}
@media(max-width:760px){.video-grid{grid-template-columns:1fr}}
`
    },
    goals: [
      {
        title: 'Has at least 2 video methods on the page',
        desc: 'highlights.html should include an iframe (YouTube) and a <video> tag.',
        check: (files) => {
          const html = files['highlights.html'] || '';
          const pass = /<iframe/i.test(html) && /<video/i.test(html);
          return { pass, message: pass ? 'iframe + video tags found.' : 'Add at least one <iframe> and one <video> section.' };
        }
      },
      {
        title: 'CSV playlist import works',
        desc: 'highlights.js should parse CSV and render video cards.',
        check: (files) => {
          const js = files['highlights.js'] || '';
          const pass = /Papa\.parse/.test(js) && /renderItem/.test(js) && /appendChild/.test(js);
          return { pass, message: pass ? 'CSV parsing + rendering logic found.' : 'Parse the CSV and create DOM elements for each row.' };
        }
      }
    ],
    quiz: [
      { prompt: 'Which option is easiest for players to add without uploading files?', options: ['YouTube embed link', 'Self-host MP4 in repo', 'Write SQL', 'Compile a program'], answerIndex: 0 },
      { prompt: 'What does allowfullscreen do on an iframe?', options: ['Lets video go full screen', 'Speeds up the video', 'Compresses the file', 'Adds captions'], answerIndex: 0 },
    ]
  },

  {
    id: 'l7',
    track: 'Project',
    title: 'Capstone: Wire the Whole Site Together',
    estimate: '90–150 min',
    skill: 'Integrate pages + polish',
    instructions: `
## Goal
Now you’ll combine everything into a real site folder for GitHub Pages.

## Do this
1. Make sure these files exist and link to each other:
   - index.html
   - players.html
   - player.html
   - stats.html
   - highlights.html
2. Copy a consistent header/nav and CSS theme.
3. Add 5–10 players into players-data.js.
4. Add your own sample CSVs.

## Stretch goals
- Add player headshots (images)
- Add a search box on players.html
- Add sorting on stats table
`,
    hint: `
Consistency = same nav + colors on every page.
If you want a search box, you can filter cards by name in JS.
`,
    solution: `
There are many correct solutions. Your goals will check for the required files and links.
`,
    starterFiles: {
      'README.md': `# Team Site (Capstone)
This folder is your finished site. When you push it to GitHub, you can enable GitHub Pages.
`,
      'index.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="hero">
    <div class="container">
      <h1>Ironton Tiger Baseball</h1>
      <p class="tagline">Welcome to the official team hub.</p>
      <a class="cta" href="players.html">See the Roster</a>

      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="grid">
      <div class="card"><h2>Announcements</h2><p>Practice time changes, volunteer info, etc.</p></div>
      <div class="card"><h2>Next Game</h2><p>Opponent, date, location.</p></div>
    </section>
  </main>

  <footer class="footer"><p>© <span id="year"></span> Ironton Tiger Baseball</p></footer>
  <script>document.getElementById('year').textContent = new Date().getFullYear();</script>
</body>
</html>
`,
      'style.css': `:root{
  --orange:#ff7a00;
  --orange2:#ffd36d;
  --black:#0b0f17;
  --card:#121a27;
  --text:#eaf0ff;
  --muted:#a8b3cf;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
}
*{box-sizing:border-box}
body{margin:0;background:var(--black);color:var(--text);}
.container{max-width:980px;margin:0 auto;padding:18px;}
.hero{border-bottom:2px solid rgba(255,122,0,.55);
  background: radial-gradient(900px 360px at 10% 0%, rgba(255,122,0,.25), transparent 60%);}
.subheader{border-bottom:2px solid rgba(255,122,0,.55);}
.tagline{color:var(--muted);margin:6px 0 14px}
.nav ul{display:flex;gap:12px;list-style:none;padding:0;margin:18px 0 0;flex-wrap:wrap}
.nav a{color:var(--text);text-decoration:none;padding:8px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px}
.nav a:hover{border-color:rgba(255,122,0,.7);background:rgba(255,122,0,.1)}
.cta{display:inline-block;background:linear-gradient(180deg,var(--orange),rgba(255,122,0,.7));
  color:#1b0f00;font-weight:800;padding:10px 12px;border-radius:12px;text-decoration:none;border:1px solid rgba(255,255,255,.14)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.card{background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10)}
.footer{padding:18px;color:var(--muted);text-align:center}
.note{color:var(--muted)}
.video-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.video-card{border:1px solid rgba(255,255,255,.10);border-radius:14px;padding:10px;background:rgba(0,0,0,.20)}
.yt{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:black}
.mp4{width:100%;border-radius:12px}
.table{width:100%;border-collapse:collapse;margin-top:10px}
.table th,.table td{border:1px solid rgba(255,255,255,.10);padding:8px;text-align:left}
.table th{background:rgba(255,122,0,.14)}
.player-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px}
.player-card{display:block;background:var(--card);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.10);text-decoration:none;color:var(--text)}
.player-card:hover{border-color:rgba(255,122,0,.7);transform: translateY(-1px)}
.player-card p{color:var(--muted);margin:6px 0 0}
.link{color:var(--orange);text-decoration:none}
.link:hover{text-decoration:underline}
@media(max-width:850px){.player-grid{grid-template-columns:1fr 1fr}}
@media(max-width:760px){.video-grid{grid-template-columns:1fr}}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
@media(max-width:520px){.player-grid{grid-template-columns:1fr}}
`,
      'players-data.js': `export const PLAYERS = [
  { id: 1, name: "Jordan Smith", year: 11, position: "SS", bio: "Quick hands and a strong arm.", jersey: 12 },
  { id: 2, name: "Alex Johnson", year: 12, position: "P", bio: "Power pitcher with nasty movement.", jersey: 7 },
  { id: 3, name: "Chris Lee", year: 10, position: "C", bio: "Great receiver and leader behind the plate.", jersey: 3 },
  { id: 4, name: "Micah Brown", year: 9, position: "OF", bio: "Speedy outfielder, covers ground fast.", jersey: 21 },
  { id: 5, name: "Evan Davis", year: 11, position: "1B", bio: "Reliable bat and soft hands at first.", jersey: 15 },
];`,
      'players.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Players — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Players</h1>
      <p class="tagline">Click a player for their bio.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section id="grid" class="player-grid"></section>
  </main>

  <script type="module">
    import { PLAYERS } from './players-data.js';
    const grid = document.getElementById('grid');
    grid.innerHTML = PLAYERS.map(p => \`
      <a class="player-card" href="player.html?id=\${p.id}">
        <h3>#\${p.jersey} • \${p.name}</h3>
        <p>Year: \${p.year} • Position: \${p.position}</p>
      </a>
    \`).join('');
  </script>
</body>
</html>
`,
      'player.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Player Bio — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1 id="player-name">Player</h1>
      <p class="tagline" id="player-meta"></p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>Bio</h2>
      <p id="player-bio">Loading…</p>
      <p><a class="link" href="players.html">← Back to Players</a></p>
    </section>
  </main>

  <script type="module">
    import { PLAYERS } from './players-data.js';
    const params = new URLSearchParams(location.search);
    const id = Number(params.get('id'));
    const p = PLAYERS.find(x => x.id === id);

    const nameEl = document.getElementById('player-name');
    const metaEl = document.getElementById('player-meta');
    const bioEl = document.getElementById('player-bio');

    if(!p){
      nameEl.textContent = 'Player not found';
      bioEl.textContent = 'No player matched that id.';
    }else{
      nameEl.textContent = `#${p.jersey} • ${p.name}`;
      metaEl.textContent = `Year: ${p.year} • Position: ${p.position}`;
      bioEl.textContent = p.bio;
    }
  </script>
</body>
</html>
`,
      'stats.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Stats — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Stats</h1>
      <p class="tagline">Upload a CSV to update stats.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>Upload stats CSV</h2>
      <input id="csv" type="file" accept=".csv" />
      <p class="note">Tip: first row should be headers (number,name,ab,h,r,avg,...)</p>
    </section>

    <section class="card">
      <h2>Team Stats</h2>
      <div id="table"></div>
    </section>
  </main>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>
  <script type="module">
    const input = document.getElementById('csv');
    const tableWrap = document.getElementById('table');

    function renderTable(rows){
      if(!rows.length){
        tableWrap.innerHTML = '<p class="note">No rows found.</p>';
        return;
      }
      const cols = Object.keys(rows[0]);
      const thead = '<tr>' + cols.map(c => `<th>${c}</th>`).join('') + '</tr>';
      const tbody = rows.map(r => '<tr>' + cols.map(c => `<td>${r[c] ?? ''}</td>`).join('') + '</tr>').join('');
      tableWrap.innerHTML = `<table class="table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
    }

    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if(!file) return;
      const text = await file.text();
      const parsed = Papa.parse(text, { header:true, skipEmptyLines:true });
      if(parsed.errors?.length){
        tableWrap.innerHTML = '<p class="note">CSV error — check formatting.</p>';
        return;
      }
      renderTable(parsed.data);
    });
  </script>
</body>
</html>
`,
      'highlights.html': `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Highlights — Ironton Tiger Baseball</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header class="subheader">
    <div class="container">
      <h1>Highlights</h1>
      <p class="tagline">Add videos by YouTube, MP4, or playlist CSV.</p>
      <nav class="nav">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="players.html">Players</a></li>
          <li><a href="stats.html">Stats</a></li>
          <li><a href="highlights.html">Highlights</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="card">
      <h2>YouTube</h2>
      <div class="video-grid">
        <div class="video-card">
          <h3>Example</h3>
          <iframe class="yt" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video" allowfullscreen></iframe>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Direct MP4</h2>
      <video class="mp4" controls src="./videos/sample.mp4"></video>
    </section>

    <section class="card">
      <h2>Playlist CSV</h2>
      <input id="csv" type="file" accept=".csv" />
      <div id="list" class="video-grid"></div>
    </section>
  </main>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>
  <script type="module">
    const input = document.getElementById('csv');
    const list = document.getElementById('list');

    function toYouTubeEmbed(url){
      try{
        const u = new URL(url);
        if(u.hostname.includes('youtube.com')){
          const v = u.searchParams.get('v');
          if(v) return 'https://www.youtube.com/embed/' + v;
        }
        if(u.hostname === 'youtu.be'){
          const id = u.pathname.replace('/','');
          if(id) return 'https://www.youtube.com/embed/' + id;
        }
      }catch{}
      return url;
    }

    function renderItem(item){
      const title = item.title || 'Highlight';
      const url = item.url || '';
      const type = (item.type || '').toLowerCase().trim();
      const card = document.createElement('div');
      card.className = 'video-card';

      if(type === 'youtube'){
        const embed = toYouTubeEmbed(url);
        card.innerHTML = `<h3>${title}</h3><iframe class="yt" src="${embed}" title="${title}" allowfullscreen></iframe>`;
      }else if(type === 'mp4'){
        card.innerHTML = `<h3>${title}</h3><video class="mp4" controls src="${url}"></video>`;
      }else{
        card.innerHTML = `<h3>${title}</h3><p class="note"><a class="link" href="${url}" target="_blank" rel="noreferrer">Open video link</a></p>`;
      }
      return card;
    }

    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if(!file) return;
      const text = await file.text();
      const parsed = Papa.parse(text, { header:true, skipEmptyLines:true });
      if(parsed.errors?.length){
        list.innerHTML = '<p class="note">CSV error — check formatting.</p>';
        return;
      }
      list.innerHTML = '';
      parsed.data.forEach(row => list.appendChild(renderItem(row)));
    });
  </script>
</body>
</html>
`,
      'sample-stats.csv': `number,name,ab,h,r,avg
12,Jordan Smith,34,10,14,.412
7,Alex Johnson,22,6,7,.318
`,
      'sample-highlights.csv': `title,url,type
Walk-off single,https://www.youtube.com/watch?v=dQw4w9WgXcQ,youtube
Bullpen session,./videos/sample.mp4,mp4
`
    },
    goals: [
      {
        title: 'All required pages exist',
        desc: 'Your project should include index, players, player, stats, highlights.',
        check: (files) => {
          const req = ['index.html','players.html','player.html','stats.html','highlights.html'];
          const missing = req.filter(r => !files[r]);
          const pass = missing.length === 0;
          return { pass, message: pass ? 'All required pages exist.' : 'Missing: ' + missing.join(', ') };
        }
      },
      {
        title: 'Players page links to player bios',
        desc: 'players.html should link to player.html?id= for at least 3 players.',
        check: (files) => {
          const html = files['players.html'] || '';
          const matches = html.match(/player\.html\?id=/g) || [];
          const pass = matches.length >= 3;
          return { pass, message: pass ? `Found ${matches.length} bio links.` : 'Add at least 3 links to player.html?id=...' };
        }
      }
    ],
    quiz: [
      { prompt: 'GitHub Pages is best for:', options: ['Static sites (HTML/CSS/JS)', 'Running Python servers', 'Hosting databases', 'Private video streaming'], answerIndex: 0 },
      { prompt: 'What is the benefit of using CSV for stats?', options: ['Easy import/export from spreadsheets', 'Requires no formatting', 'Prevents mistakes automatically', 'Only works offline'], answerIndex: 0 },
    ]
  },

  {
    id: 'l8',
    track: 'Deploy',
    title: 'Deploy to GitHub Pages + Connect GoDaddy Domain',
    estimate: '30–60 min',
    skill: 'Hosting + DNS',
    instructions: `
## Goal
Publish your site, then connect your custom domain.

## GitHub Pages (repo settings)
1. Push your finished site to a GitHub repo.
2. Go to **Settings → Pages**
3. Set **Source** to:
   - Deploy from a branch
   - Branch: main (or master)
   - Folder: / (root)
4. Wait for the Pages URL.

## Custom domain (GoDaddy)
There are 2 common ways:
1) **Apex domain (example: irontontigerbaseball.com)**
   - Add **A records** to GitHub Pages IPs
2) **www subdomain (www.irontontigerbaseball.com)**
   - Add a **CNAME** from www → your GitHub Pages domain

Also add a **CNAME file** in your repo with your domain name.

## Run it
This lesson has no code — it’s a checklist.
`,
    hint: `
In your repo root, create a file named CNAME containing:
\n\n\`\`\`
irontontigerbaseball.com
\`\`\`
Then in GitHub Pages settings, set your custom domain too.
`,
    solution: `
If you get “improperly configured”, it is usually:
- DNS records missing or wrong
- Mixing www and apex
- Not waiting long enough for DNS propagation
- CNAME file mismatch
`,
    starterFiles: {
      'DEPLOY-CHECKLIST.md': `# Deploy checklist
- [ ] Repo has index.html at root
- [ ] GitHub Pages enabled (Settings → Pages)
- [ ] CNAME file added with your domain
- [ ] GoDaddy DNS points to GitHub Pages
- [ ] HTTPS enabled after DNS settles
`
    },
    goals: [
      {
        title: 'Understands 2 DNS options',
        desc: 'You should be able to describe A-records for apex vs CNAME for www.',
        check: (_files) => ({ pass: true, message: 'Manual checklist lesson (no auto-check).' })
      }
    ],
    quiz: [
      { prompt: 'A CNAME record is typically used for:', options: ['A subdomain like www', 'The apex/root domain only', 'Localhost only', 'Email inbox'], answerIndex: 0 },
      { prompt: 'What file in the repo tells GitHub Pages your custom domain?', options: ['CNAME', 'DOMAIN.txt', 'robots.txt', 'package.json'], answerIndex: 0 },
    ]
  }
];
