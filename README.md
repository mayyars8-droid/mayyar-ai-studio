# Mayyar AI Studio

> AI product visuals &amp; short-form video ads, finished in days.

The Mayyar AI Studio site — productized portfolio and lead magnet for an AI-powered creative studio serving DTC brands and SaaS startups.

## Tech

- **Astro 5** (static SSG)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Content collections** for case studies (Markdown + Zod schema)
- **Netlify Forms** for the free-AI-mock lead capture
- **Fraunces + Inter** type pairing (Google Fonts)

No JS framework — Astro components + Tailwind. Tiny build, fast page.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # static output → ./dist
pnpm exec astro check
```

Node `>=22.12.0`. pnpm `9.x`.

## Structure

```
src/
  content.config.ts                Case-studies schema
  content/case-studies/*.md        Case studies (4)
  layouts/BaseLayout.astro         Head, SEO, header/footer, reveal-on-scroll
  components/*.astro               Hero, Services, CaseStudies, Process, …
  lib/site.ts                      Site config — Calendly, services, copy
  pages/
    index.astro                    Home (hero → services → case studies → process → testimonials → lead magnet)
    services.astro                 Pricing-first page
    about.astro                    Studio bio + milestones + stack
    thanks.astro                   Post-form confirmation
    case-studies/[...slug].astro   Single case study with sticky outcome sidebar
public/
  favicon.svg
  og-default.svg                   1200×630 OG card
  _redirects
netlify.toml                       Build + headers
```

## Editing content

- **Calendly URL** — change once in `src/lib/site.ts` (`SITE.calendly`); every CTA on every page updates.
- **Service offer / price** — edit `SERVICES` in `src/lib/site.ts`.
- **New case study** — drop a Markdown file in `src/content/case-studies/`. Schema in `src/content.config.ts`.
- **Testimonials** — `TESTIMONIALS` in `src/lib/site.ts`.

## Netlify Forms

The lead magnet form is detected by Netlify on build (it carries the required `data-netlify` and hidden `form-name` inputs). Submissions appear in **Site → Forms** as `free-ai-mock`. Submission redirects to `/thanks/`.

If the form ever returns 404 on a preview deploy, the cause is Netlify's form detection on previews, not the code — verify the form is listed in the Netlify dashboard.
