# Selly Bintang Melananda — personal website

Fullstack .NET Developer. Live at **https://sellybintang.github.io**.

Single-page site built with **React 19, Vite 7 and Tailwind CSS 4**. Static output — no server.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173.

## Build

```bash
npm run build
```

Output goes to `dist/`. Check the production build with `npm run preview`.

## Editing content

All text lives in [`src/data.js`](src/data.js) — profile, current position, case studies,
experience, skills, about, education. Components in [`src/App.jsx`](src/App.jsx) only handle
layout. Diagrams are in [`src/diagrams.jsx`](src/diagrams.jsx).

The downloadable CV is `public/CV_SellyBintang_FullstackDeveloper.pdf`; replace the file to update it.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.

## Features

- Light and dark theme — follows the system setting, remembers a manual choice, no flash on load
- Scroll-spy navigation and reveal-on-scroll animations (disabled for `prefers-reduced-motion`)
- Responsive down to 360 px, with a mobile menu
- Self-hosted fonts (Plus Jakarta Sans, JetBrains Mono), inline SVG icons and diagrams
- Link-preview image, sitemap and structured data for search engines
