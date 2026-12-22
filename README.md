# Sunil Pandey — Portfolio

Personal portfolio website for **Sunil Pandey**, a Full-Stack Developer & UI/UX Designer based in Nepal.

Live site: https://lonekuzuri.github.io/SunilPandey/

## Features

- Light & dark themes with system-preference detection and persistent toggle (no theme flash)
- Filterable project gallery with detail pages, live site badges, and optional `techStack` / `githubUrl` fields
- Accessible tabbed experience section (ARIA tabs + arrow-key navigation) synced with the downloadable CV
- Contact page with click-to-copy details, optional `VITE_FORM_ENDPOINT` JSON POST submission (+ honeypot), and `mailto:` / Copy Draft fallback
- Custom 1200×630 Open Graph social preview card and optimized WebP/AVIF imagery

## Tech Stack

- **React 19** + **React Router 7** (`HashRouter` for GitHub Pages compatibility)
- **Vite 7**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **react-icons**

## Project Structure

```text
public/
  favicon.svg           # Brand favicon
  404.html              # GitHub Pages path-to-hash redirect fallback
  images/               # Optimized WebP/AVIF assets + custom og-image.png
  resume/               # Downloadable CV PDF
src/
  data/portfolioData.js # Shared config, socials, experience, skills, education
  components/           # Shared UI components (SocialIcon, ThemeToggle)
  HomePage/             # Navbar and Hero section
  Projects/             # Project data, cards, details view, fallback page
  ProjectsPage/         # Filterable projects gallery
  Experience/           # Accessible tabbed experience section
  Skills/               # Skills grid section
  About/                # Homepage story section
  AboutPage/            # Full about, experience, skills, education & community page
  Contact/              # Contact details, copy actions, and message form
  Footer/               # Site footer with navigation and social links
```

## Optional Contact Form Backend

Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` (e.g. a Formspree, Web3Forms, or Cloudflare Worker endpoint accepting JSON `{ name, email, message }`). For GitHub Actions deployment, add `VITE_FORM_ENDPOINT` as a repository secret/variable and pass it into the build step.

When unset, the form falls back cleanly to opening a pre-filled draft in the visitor's email app alongside a **Copy Message Draft** button.

## Scripts

```bash
npm install     # Install dependencies
npm run dev     # Start local dev server
npm run lint    # Run ESLint across the repository
npm run build   # Build production bundle into dist/
npm run preview # Preview the production build locally
```

## Deployment

Pushes to `main` automatically run lint, build, and deploy to GitHub Pages via [.github/workflows/static.yml](.github/workflows/static.yml).
