# s1.devsforfun.com

devsForFun season 1: the free three-week learn-to-code program run by gdscrec,
gdsc.ui, gdsc.kjc and gdsc_hull, its plan, and the hall of fame of everyone
who finished it. s1 is over; the site is its record.

Static Astro 7 on an assets-only Cloudflare Worker, the same stack as
devsforfun.com and the charan.dev sites.

## First run

Node 22.23.4 or newer (`.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321
```

## Scripts

| Command              | What it does                                                                 |
| -------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`        | Dev server                                                                   |
| `npm run build`      | Production build to `dist/` (every page is static HTML)                      |
| `npm run check`      | `astro check`: types in `.astro` and `.ts` files                             |
| `npm run cf:preview` | Build, then serve `dist/` through Cloudflare's asset router (`wrangler dev`) |
| `npm run cf:deploy`  | Build and deploy by hand (Workers Builds normally does this)                 |

## Pages

```
src/pages/index.astro                     /               the program
src/pages/curriculum.astro                /curriculum     the plan, day by day (src/data/curriculum.json)
src/pages/hall-of-fame.astro              /hall-of-fame   everyone who finished
src/pages/hall-of-fame/[username].astro   /hall-of-fame/<username>, one page per finisher
src/pages/about.astro                     /about
src/pages/404.astro                       every unknown path, with a 404 status
```

## Data

- **Finishers**: `src/data/finishers.ts`. Adding a row adds its card, its
  profile page and its sitemap entry.
- **Leads** (the people shown on /about): `src/data/leads.ts`. Currently empty,
  so /about leaves that row out. See the note in the file.
- **Houses**: `src/data/houses.ts`, the four vibes (scarletnova, moonwind,
  goldlight, emraldspark): picture and colour classes.

The Next.js version read finishers and leads at runtime from Supabase tables
(`s1-finishers`, `s1-leads-info`). That Supabase project no longer exists, so
the data now lives in the repo and every page is built from it. Nothing runs
on a server.

`old/` is the first (2023, Vite) version of the site, kept for reference. The
finisher rows came from its `src/hallOfFame/s1/data.json`.

## Deploy

Cloudflare Workers with static assets. `wrangler.jsonc` is the Worker's whole
configuration:

- Worker `s1-devsforfun-com`, built by Workers Builds from `main`:
  `npm run build`, then `npx wrangler deploy`, which uploads `dist/`. Every push
  to `main` deploys.
- `s1.devsforfun.com` is the Worker's custom domain (Cloudflare creates its DNS
  record and certificate; the devsforfun.com zone is on the same account).
- URLs keep Next's shape: `/about` serves `about.html`; trailing-slash URLs 308
  to the clean URL, and the pre-2025 `/s1/...` URLs 301 to their current
  address (`public/_redirects`); unknown paths get `404.html` with a 404.
- `/_astro/*` is fingerprinted and cached for a year (`public/_headers`).

## Design

Tailwind v4. The shadcn/ui tokens, house colours and the 375px `xs`
breakpoint are in `src/styles/globals.css`. The shadcn Button, Badge and Card
the Next app used are class helpers in `src/lib/ui.ts`, merged at build time
with tailwind-merge. Icons are inline SVG (`src/components/Icon.astro`).
Images live in `src/assets/` and are resized to WebP at build time.
