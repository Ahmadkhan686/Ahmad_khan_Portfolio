# Ahmad Khan — Senior Full-Stack Software Engineer Portfolio

Production portfolio for Ahmad Khan, positioned for recruiters and engineering hiring managers. Built with Next.js App Router, TypeScript and Tailwind CSS.

Live site: [https://ahmadkhanportfolio.vercel.app/](https://ahmadkhanportfolio.vercel.app/)

## Overview

The site presents professional experience, commercial project case studies, technical expertise and contact options. Content is centralized under `data/` so profile, experience and project updates do not require rewriting section components.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 3
- Lucide React icons

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |

## Content configuration

All recruiter-facing copy and project data live in:

| File | Purpose |
| --- | --- |
| `data/profile.ts` | Name, title, contact, social URLs, site URL, resume path, about copy |
| `data/experience.ts` | Employment history and education |
| `data/projects.ts` | Featured, additional and archive projects / case studies |
| `data/skills.ts` | Categorized technical expertise |
| `data/capabilities.ts` | Outcome-oriented engineering capabilities |
| `data/navigation.ts` | Header and footer links |
| `data/contact.ts` | Contact section copy |

Site URL for SEO, sitemap and structured data:

- Prefer `NEXT_PUBLIC_SITE_URL` (no trailing slash)
- Falls back to `https://ahmadkhanportfolio.vercel.app`

### Update profile information

Edit `data/profile.ts`:

- `siteConfig` for name, title, email, phone, location, GitHub, LinkedIn, resume and keywords
- `heroContent` and `aboutContent` for homepage narrative

### Replace the resume

1. Place the PDF in `public/` (current file: `public/resume.pdf`)
2. Keep `siteConfig.resumeUrl` pointing at that path
3. Only change `siteConfig.resumeDownloadName` to a senior-title filename when the PDF itself has been updated

Recommended download name once the updated PDF is ready:

`Ahmad-Khan-Senior-Full-Stack-Software-Engineer.pdf`

### Add a new project

1. Add a `Project` object in `data/projects.ts`
2. Set `slug`, `featured`, `caseStudy` and `group` (`featured` | `additional` | `archive`)
3. Case studies with `caseStudy: true` get routes at `/projects/[slug]` automatically
4. Optional fields: `liveUrl`, `previewUrl`, `screenshots`, `architecture`, `challenges`, `achievements`-style `results`
5. Add screenshots under `public/` and reference them from `screenshots`

## Project routes

- `/` — homepage
- `/projects` — all projects
- `/projects/geniideals`
- `/projects/multi-distributor-order-management`
- `/projects/careerdays`
- `/projects/shopify-product-migration`
- `/projects/try-before-you-buy`
- `/projects/shopify-seo-optimizer`

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical public site URL (no trailing slash) |

No private API keys are required. The contact form opens a `mailto:` draft; it does not submit to a backend.

## Deployment

Recommended: Vercel.

1. Connect the repository
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL (custom domain or Vercel URL)
3. Deploy with the default Next.js build (`npm run build`)

See `VERCEL_DEPLOY.md` for additional notes if present.

## Architecture notes

- Homepage sections are composed in `app/page.tsx`
- Case study UI is data-driven via `components/projects/CaseStudy.tsx`
- SEO: `app/sitemap.ts`, `app/robots.ts`, Open Graph image, JSON-LD in `lib/structured-data.ts`
- Theme tokens live in `app/globals.css` and are mapped in `tailwind.config.ts`
