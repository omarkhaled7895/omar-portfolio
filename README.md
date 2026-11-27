# Omar Khaled | Portfolio

A modern, responsive portfolio built with **React 19** and **Vite**. Dark theme, scroll-reveal animations, real project screenshots.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the build locally
```

## Deploy to Vercel

**Option A: through GitHub (recommended)**
1. Create a new empty repo on GitHub (for example `portfolio`), then push this project to it using the commands GitHub shows you ("push an existing repository").
2. On vercel.com choose **Add New > Project** and import the repo. Vercel detects Vite automatically
   (build command `npm run build`, output directory `dist`). Click **Deploy**.

**Option B: Vercel CLI**
```bash
npm i -g vercel
vercel --prod
```

## Project structure

```
src/
  main.jsx            entry point
  App.jsx             page layout
  components/         Navbar, Hero, Ticker, Services, Projects, ProjectCard, Process, Contact, Footer, Reveal
  data/               site.js (contact, stats), services.js, projects.js  <- edit content here
  hooks/useReveal.js  scroll-reveal hook
  assets/             project screenshots
  styles/global.css   all styles
```

## Edit content

- Contact details, stats, skills: `src/data/site.js`
- Services and process steps: `src/data/services.js`
- Projects (title, text, links, screenshot): `src/data/projects.js`. To add a project, add one object and a screenshot in `src/assets/`.
