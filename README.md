# Ahmed Ramzy - Portfolio (Next.js)

Personal portfolio website built with Next.js (App Router), React, Tailwind-free
handwritten CSS and Framer Motion, with full English/Arabic support (RTL) and
downloadable ATS-friendly CVs in both languages.

This is the Next.js version of the original React + Vite site. The design,
copy, animations and content are unchanged.

## Features

- Bilingual: English (default) and Arabic with proper RTL layout, toggle in the navbar
- `?lang=ar` opens the Arabic version directly
- Warm paper design with Framer Motion transitions and scroll animations
- Animated skills bars, pointer-tilt cards, drifting code backdrop
- Featured projects with real screenshots, GitHub links, and live demos
- Downloadable CV (PDF) in English and Arabic, ATS-friendly single-page layout
- Fully responsive (desktop / tablet / mobile)
- Reduced-motion friendly

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
npm run build
npm start
```

## Deploy

- **Vercel / Netlify:** import the repo. Framework preset "Next.js", no extra
  config. `npm run build` is enough.
- **GitHub Pages (static export):** `npm run build:pages`, then publish the
  generated `out/` folder. The script sets `GITHUB_PAGES=true`, which switches
  the config to `output: 'export'` with `basePath: '/ahmed-ramzy-portfolio'`.
  Change `repo` in `next.config.mjs` if the repository name differs.

## Structure

```
app/
  layout.jsx      root layout: fonts, metadata, language provider
  page.jsx        the page itself (navbar, sections, footer)
  globals.css     all styling
components/       Navbar, Hero, About, Skills, Projects, Education, Contact, Footer
  providers/      LanguageProvider (English/Arabic state + RTL)
lib/
  i18n.js         all English and Arabic copy
  data.js         links, images, contact info, project metadata
hooks/useTilt.js  pointer-tracked 3D tilt
public/           photo, CVs, project screenshots, favicon
scripts/          cover art generator, overflow check, GitHub Pages build
```

## Content

All texts, skills, and projects live in `lib/i18n.js` (English + Arabic) and
`lib/data.js` (links, images, contact info). Replace `public/photo.jpg` and the
files in `public/cv/` to update the photo or CVs.

## Contact form setup

- Vercel: add env vars `RESEND_API_KEY` (free key from resend.com) and `CONTACT_TO_EMAIL` (where messages arrive), then redeploy. The form posts to `/api/contact`.
- GitHub Pages: static only, so there is no `/api/contact`. Either set `NEXT_PUBLIC_CONTACT_ENDPOINT` at build time to your Vercel URL (`https://YOUR-APP.vercel.app/api/contact`) or to a Formspree endpoint, or leave it unset and the form shows an error with a mailto fallback.
