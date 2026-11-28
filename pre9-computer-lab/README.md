# Pre-9th Computer Science Interactive Learning Lab

**Understand. Explore. Practise. Achieve.**

A zero-cost, zero-login, static HTML5 / CSS3 / Vanilla JavaScript interactive revision lab built for Pakistani Pre-9th Computer Science students and ready for free hosting on GitHub Pages.

## Approved Syllabus Scope
- **Chapter 1: Introduction to Computational Systems** — Complete Chapter (Sections 1.1–1.7, Textbook pp. 1–24)
- **Chapter 2: System Design and Troubleshooting** — Strictly **Importance of Troubleshooting** (Textbook Page 39 only)

## Key Features
- **13 Interactive Modules:** Welcome Dashboard, Chapter Hub, Study Notes, 8 Interactive Simulations (Demo + Practice), Real-Life Examples across 5 contexts, Searchable Terminology Dictionary + Quiz, 4 SVG Diagram-Labelling Labs, MCQs, Fill-in-the-Blanks (variation tolerant), True/False, Short Questions (model answers & marking points), Graded Mock Exams & Scenarios, and My Progress.
- **Local Progress Retention:** Automatically saves study notes, simulations, diagrams, practice scores, and mock exam attempts in `localStorage` with a two-step Reset option.
- **Mobile & Tablet Responsive:** Works cleanly on Desktop, Laptop, Tablet, and Android phones.

## File Structure
```text
.github/
└── workflows/
    └── deploy.yml              # Publishes pre9-computer-lab/ to GitHub Pages
pre9-computer-lab/
├── index.html                  # Main static HTML entry point + startup diagnostics
├── README.md
├── css/
│   └── style.css               # Responsive styles (zero external frameworks)
├── js/
│   ├── progress.js             # localStorage persistence & completion summaries
│   ├── content.js              # Study notes, 23 glossary terms, 8 real-life examples
│   ├── questions.js            # MCQs, blanks, true/false, short & application banks
│   ├── simulations.js          # 8 interactive simulations + 4 SVG diagram labs
│   ├── assessments.js          # Practice arena, mock exams, dictionary & progress UI
│   └── app.js                  # Routing, dashboard, chapter hub & error boundary
└── assets/
    └── images/
        └── lab-badge.svg       # App badge & SVG favicon
```

## Uploading to GitHub via Web Browser (No Git CLI Required)
1. Open your repository: `https://github.com/tariqfnz1-a11y/Pre9-Computer-Science-Lab`.
2. Click **Add file → Upload files**.
3. Drag and drop the `.github` folder (containing `workflows/deploy.yml`) and the entire `pre9-computer-lab` folder (or upload files preserving paths). Ensure no large PDF (> 25 MB) is included.
4. Enter a commit message (e.g., `Deploy Pre-9th Computer Science Lab`) and click **Commit changes** to `main`.

## Enabling & Checking GitHub Pages
1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (NOT "Deploy from a branch" root).
3. Open the **Actions** tab and confirm **Deploy Pre9 Computer Lab** finishes with a green checkmark.
4. Visit your live site: `https://tariqfnz1-a11y.github.io/Pre9-Computer-Science-Lab/`.

## Updating the Application
- To update notes, questions, or simulations, upload the modified file inside `pre9-computer-lab/` to `main`. The GitHub Actions workflow automatically redeploys the site within ~1 minute.
