# Shiza Khan — Full-Stack Developer Portfolio

Personal portfolio built with Next.js (App Router), React and plain CSS.

## Setup

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm start        # run the production build
```

Requires Node.js 18.18 or newer.

## Project structure

- `app/` — layout, home page and global CSS (`globals.css`)
- `components/` — one file per section (Hero, About, Skills, Projects, ...)
- `data/` — all text content: profile, skills, experience, projects
- `lib/gridCanvas.js` — the cursor-reactive grid background
- `public/Shiza-Khan-CV.pdf` — the CV used by the "Download CV" button

## Editing content

- Contact links, skills, experience, education and earlier builds: `data/profile.js`
- The five featured projects (links, tech, features): `data/projects.js`
- To replace the CV, overwrite `public/Shiza-Khan-CV.pdf` (keep the same name).

## Notes

- The project previews are CSS illustrations of each site's interface, not screenshots.
- Animations switch off automatically for visitors who prefer reduced motion.
