# Sasikanth Balachandran Portfolio

Modern static portfolio built with React, Vite, Tailwind CSS, and Framer Motion for GitHub Pages.

## Features

- Responsive recruiter-friendly portfolio for AI/ML integration architecture
- Dark and light mode
- Animated sections with Framer Motion
- Timeline-based professional experience
- Categorized skills, project cards, impact metrics, certifications, resume, and contact sections
- Profile content stored in `src/data/profile.js`
- Static PDF resume download from `public/Sasikanth_Balachandran_Resume.pdf`
- GitHub Actions workflow for GitHub Pages deployment

## Setup

This project is pinned to tooling that works with Node `16.15.0` and newer. If you use Node 18+ or 20+, it will work there too.

```bash
npm install
```

If you previously installed dependencies before the Node 16 compatibility update, run `npm install` again so `package-lock.json` and `node_modules` are refreshed.

## Run Locally

```bash
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

The production site is generated in `dist`.

## Preview Production Build

```bash
npm run preview
```

## Update Profile Content

Edit `src/data/profile.js` to update:

- Profile summary and contact links
- Skills
- Experience timeline
- Projects and impact metrics
- Certifications and education
- Resume path

Replace the resume PDF in `public/Sasikanth_Balachandran_Resume.pdf` when you want to update the downloadable file.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. In GitHub, open **Settings > Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to the `main` branch.

The workflow at `.github/workflows/deploy.yml` installs dependencies, builds the Vite app, uploads `dist`, and deploys it to GitHub Pages.
