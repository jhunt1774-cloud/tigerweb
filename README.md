# Tiger WebCoach (v2)

If you opened this on your phone and only saw “Loading editor…”, use this version.

### Why it happened
Many browsers block JavaScript modules and some editor scripts when you open a file directly (file://).
This v2 build avoids ES modules so it works more reliably.

### Best way to run
- **GitHub Pages** (recommended)
- Or locally, run a tiny web server:
  - Python: `python -m http.server 5500`
  - Then open: `http://localhost:5500`
