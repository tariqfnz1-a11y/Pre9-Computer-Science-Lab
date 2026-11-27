# Pre-9th Computer Science Interactive Learning Lab

**Tagline:** Understand. Explore. Practise. Achieve.

A zero-dependency, static HTML5 / CSS3 / Vanilla JavaScript learning lab designed for Pakistani Pre-9th Computer Science students. Runs completely client-side with `localStorage` progress saving—no backend, no login, and no paid APIs.

## Approved Curriculum Scope
- **Chapter 1:** Introduction to Computational Systems *(Complete Chapter: Sections 1.1–1.7, Textbook pp. 1–24)*
- **Chapter 2:** System Design and Troubleshooting *(Strictly limited to **Importance of Troubleshooting**, Textbook Page 39)*

## Folder Structure
```
pre9-computer-lab/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── progress.js      # localStorage persistence & chapter progress calculation
│   ├── content.js       # Study notes, glossary dictionary, real-life examples
│   ├── questions.js     # MCQs, blanks, true/false, short & application question banks
│   ├── simulations.js   # 8 interactive simulations + 4 SVG diagram-labelling labs
│   ├── assessments.js   # Quiz, dictionary quiz, real-life probes & mock exam engine
│   └── app.js           # Dashboard navigation, chapter hub & view orchestration
└── assets/
    └── images/
        └── lab-badge.svg
```

## Hosting on GitHub Pages
1. Push the contents of `pre9-computer-lab/` to a GitHub repository (or place it in the repository root / `docs/`).
2. Enable **Settings → Pages → Deploy from branch**.
3. Because all paths are relative (`./css/style.css`, `./js/...`, `./assets/...`), the site works immediately on both GitHub Pages and local browsers.
