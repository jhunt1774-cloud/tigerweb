# Tiger WebCoach — Teacher Guide (and Answer Keys)

Even though you’re learning solo, this guide gives you:
- pacing suggestions
- expected outcomes
- common mistakes + fixes
- answer keys (reference solutions)

> **Note:** “Answer key” here means *one correct approach*, not the only one.

---

## Recommended pacing (solo)

- **Week 1 (2–4 hours):** Lessons 1–2 (HTML/CSS)
- **Week 2 (3–6 hours):** Lessons 3–4 (Pages + JS bios)
- **Week 3 (3–6 hours):** Lessons 5–6 (CSV stats + videos)
- **Week 4 (2–4 hours):** Lesson 7 (capstone) + Lesson 8 (deploy)

If you work 30–45 minutes a day, you can realistically have a functional site in **2–4 weeks**.

---

## How learning is checked

Each lesson includes:
- **Learning Goals** (auto-checks)
- **Quick Check Quiz** (2 questions)

Passing the learning goals marks the lesson complete.

---

## Lesson-by-lesson notes

### Lesson 1 — HTML basics
**Targets**
- semantic structure (`header/nav/main/footer`)
- correct linking

**Common issues**
- wrong filenames (`Players.html` vs `players.html`)
- missing `.html` in `href`

**Answer key**
- Must include a `<nav>` with links to `players.html`, `schedule.html`, `stats.html`, `highlights.html`
- Must include `<link rel="stylesheet" href="./style.css">`

---

### Lesson 2 — CSS layout
**Targets**
- `grid` layout
- mobile `@media`

**Common issues**
- forgetting `box-sizing: border-box`
- grid looks cramped on mobile (fix with media query)

**Answer key**
- `.grid{display:grid; grid-template-columns:1fr 1fr; gap:...}`
- `@media (max-width:700px){ .grid{grid-template-columns:1fr} }`

---

### Lesson 3 — Roster page
**Targets**
- multi-page navigation
- clickable cards

**Common issues**
- using `<div>` instead of `<a>` for cards
- forgetting query string `?id=`

**Answer key**
- `<a class="player-card" href="player.html?id=1"> ... </a>`

---

### Lesson 4 — Dynamic bio
**Targets**
- `URLSearchParams`
- `Array.find`

**Common issues**
- using strings vs numbers (fix with `Number(...)`)
- not handling “not found”

**Answer key**
```js
const params = new URLSearchParams(location.search);
const id = Number(params.get('id'));
const p = PLAYERS.find(x => x.id === id);
```

---

### Lesson 5 — CSV stats
**Targets**
- file input
- CSV parsing + rendering

**Common issues**
- forgetting `header:true`
- using commas inside values without quotes (CSV formatting)

**Answer key**
```js
const parsed = Papa.parse(text, { header:true, skipEmptyLines:true });
renderTable(parsed.data);
```

---

### Lesson 6 — Highlights: multiple video methods
**Targets**
- embed + video tag
- CSV playlist concept

**Common issues**
- using watch URL inside iframe (needs embed URL)
- mp4 too large for GitHub Pages

**Answer key**
- YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- MP4: `<video controls src="..."></video>`
- CSV rows: `title,url,type`

---

### Lesson 7 — Capstone
**Targets**
- consistent theme
- fully wired site

**Common issues**
- inconsistent nav across pages
- broken relative paths

**Answer key**
- required files present
- players page renders multiple players
- stats and highlights import CSV

---

### Lesson 8 — Deploy
**Targets**
- GitHub Pages settings
- domain + DNS basics

**Common issues**
- mixing apex + www incorrectly
- CNAME file mismatch
- DNS propagation time

**Answer key**
- Use A records for apex, CNAME for www
- Add repo `CNAME` file with the exact domain

---

## Optional rubric (quick self-check)

- **A (Excellent):** All lessons complete + capstone polished + search/sort added
- **B (Good):** All lessons complete, site works, minor styling gaps
- **C (Basic):** Pages exist, links work, but imports not working yet
