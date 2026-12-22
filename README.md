# Tanmoy — Portfolio

Dark editorial portfolio for **Tanmoy Chandra Deb**, Computer Science & Engineering (CSE) undergraduate at **Gopalganj Science and Technology University (GSTU)**, focused on **MERN Stack** development and **Data Science** in Bangladesh. Supports bilingual **EN / বাংলা** switching.

## Tech Stack

- **React 19 + Vite 7**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Three Fiber + drei + Three.js** (lazy-loaded interactive 3D obsidian crystal on WebGL-capable devices; draggable SVG fallback on low-end hardware and `prefers-reduced-motion`)
- **GSAP + ScrollTrigger** (pinned horizontal journey timeline on desktop; vertical spine on mobile/tablet and `prefers-reduced-motion`)
- **Framer Motion** (`LazyMotion` + `domAnimation` wrapped in `MotionConfig reducedMotion="user"`)
- **Lenis** (smooth scrolling synced with ScrollTrigger on desktop fine pointers)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Local Preview

```bash
npm run build
npm run preview
```

Production assets are emitted to `dist/`.

## Deployment

Both **Vercel** and **Netlify** configs are already included in this folder:

### Vercel (`vercel.json`)
1. Import the `portfolio` folder as a Vercel project (Framework Preset: **Vite**).
2. Build Command: `npm run build` · Output Directory: `dist`.
3. `vercel.json` automatically configures SPA rewrites and cache headers for `/assets/*` and `/resume.pdf`.

### Netlify (`netlify.toml`)
1. Connect the repository (or drag-and-drop `dist/`) in Netlify with Base Directory set to `portfolio` if deploying from a monorepo.
2. `netlify.toml` automatically sets `command = "npm run build"`, `publish = "dist"`, SPA redirects, and `/assets/*` + `/resume.pdf` headers.

## Where to Edit Content & Assets

- **Single source of content (EN + বাংলা):** `src/data/data.js`
  - `SITE_META`: name, GSTU metadata, location/timezone, `resumePath`, `portraitPath`
  - `HERO_COPY`, `ABOUT_DATA`, `SKILLS_DATA`, `JOURNEY_DATA`, `RESUME_DATA`, `NAV_LINKS`
  - `PROJECTS_DATA`: project descriptions, `statusLabel`, `image`, `imageWidth`/`imageHeight`, `githubUrl`, `githubLinkType` (`'repo'` | `'profile'`), `liveUrl`, and case study details
  - `CONTACT_DATA`: recipient email (`mailto:` form target), WhatsApp, social profiles, and toast messages
- **Static assets (`public/`):**
  - Portrait photograph: `public/images/portrait.jpg`
  - Resume PDF: `public/resume.pdf`
  - Project screenshots: `public/images/projects/`
- **SEO metadata & JSON-LD:** `index.html`

> **Contact form note:** Validated submissions POST directly to Web3Forms (`CONTACT_DATA.web3formsKey`, overridable via `VITE_WEB3FORMS_KEY`) so messages deliver straight to `CONTACT_DATA.email`, alongside a prefilled Gmail Web Compose link.

## Manual TODO List

Before publishing to a custom domain, complete these manual items:

- [x] **Add your portrait photo:** Saved at `public/images/portrait.jpg` and wired via `SITE_META.portraitPath` in `src/data/data.js`.
- [ ] **Add your LinkedIn URL:** Add a LinkedIn entry to `CONTACT_DATA.socials` in `src/data/data.js` and include it in the `sameAs` array of the `Person` JSON-LD block in `index.html`.
- [ ] **Replace generic GitHub profile links with real project repository URLs:** In `src/data/data.js` (`PROJECTS_DATA.items`), update `githubUrl` and set `githubLinkType: 'repo'` for:
  - `FruitXchange` (currently points to profile `https://github.com/tanmoydeb22`)
  - `FabricLink BD` (currently points to profile `https://github.com/tanmoydeb22`)
  - `CareBridge` (currently points to profile `https://github.com/tanmoydeb22`)
  - `TutorKhujo` (currently points to profile `https://github.com/tanmoydeb22`)
  - *(Already real repos: `MindPulse — Student Mental Health Score Predictor` -> `https://github.com/tanmoydeb22/MindPulse-Student_Mental_Health_Predictor` and `GSTU Course Registration System` -> `https://github.com/tanmoydeb22/GSTU_Portal`)*
- [ ] **Add remaining live project URLs:** Populate `liveUrl` in `src/data/data.js` once hosted for `FruitXchange`, `FabricLink BD`, `CareBridge`, `GSTU Course Registration System`, and `TutorKhujo`. Setting `liveUrl` automatically displays the live domain in the browser mockup bar and enables the **Live** action button.
  - *(Already live: `MindPulse — Student Mental Health Score Predictor` -> `https://mindpulse-22f6.onrender.com/`)*
- [ ] **Confirm deployment domain for SEO (`canonical`, `og:url`, `sitemap.xml`):** No production domain was present in `netlify.toml`, `vercel.json`, or `README.md`. Once deployed, follow the `TODO` comment in `index.html` to add `<link rel="canonical">`, `<meta property="og:url">`, absolute `og:image`/`twitter:image` URLs, `"url"` in JSON-LD, and create `public/sitemap.xml` (plus `public/robots.txt`).
