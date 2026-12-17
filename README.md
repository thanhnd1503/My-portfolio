# Beyond the Interface — Developer Portfolio

A cinematic, minimal personal portfolio built with Next.js (App Router), React, TypeScript, SCSS Modules and GSAP.

## Scripts

| Command             | Purpose                         |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Production build (static)       |
| `npm run start`     | Serve the production build      |
| `npm run lint`      | ESLint (next/core-web-vitals)   |
| `npm run typecheck` | TypeScript, no emit             |

Requires Node.js 24 LTS (see `.nvmrc`; run `nvm use`).

## Deployment (GitHub Pages)

Pushing to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml): lint → static build → deploy `out/` to https://thanhnd1503.github.io/My-portfolio/.

The workflow sets these variables (static hosting is opt-in, so `npm run dev` and `npm run start` keep working locally):

| Variable | Value in CI | Effect |
| --- | --- | --- |
| `NEXT_OUTPUT` | `export` | Static export to `out/` with trailing-slash URLs, unoptimised images |
| `NEXT_PUBLIC_BASE_PATH` | `/My-portfolio` | Serves the site under the repository subpath |
| `NEXT_PUBLIC_SITE_URL` | `https://thanhnd1503.github.io/My-portfolio` | Canonical URLs, absolute Open Graph URLs, sitemap |

Reproduce the Pages build locally with `npm run build:pages`; the output goes to `out/`. Moving to a custom domain means updating `NEXT_PUBLIC_SITE_URL`, and setting `NEXT_PUBLIC_BASE_PATH` to empty if the site is served from the domain root.

## Deployment configuration

Copy `.env.example` to `.env.production` (or set it in your hosting provider) and fill in:

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Real domain, e.g. `https://yourdomain.com`. Enables canonical URLs, absolute `og:url`/image URLs, sitemap entries and the sitemap line in robots.txt. |

Until it is set, the site deliberately emits **no** canonical or `og:url` (so a deployment never points search engines at a wrong host), the sitemap is empty, and `next build` prints a `metadataBase` warning. That is expected.

Person structured data (JSON-LD) is emitted only once `profile.name` is set.

## Updating content

All personal content lives in [`src/content/`](src/content). Presentation components never hold personal data.

| File            | Contains                                             |
| --------------- | ---------------------------------------------------- |
| `profile.ts`    | Name, title, positioning, About narrative |
| `results.ts`    | Measured before/after load times |
| `incidents.ts`  | Production problems: symptom, cause, fix, lesson |
| `skills.ts`     | Skill categories and how each skill has been used    |
| `experience.ts` | Experience by year, and education |
| `projects.ts`   | Projects: brief, scope, design decisions (drives `/work/[slug]`) |
| `contact.ts`    | Email and social links                               |
| `navigation.ts` | Header navigation                                    |

### What not to publish

This repository is public. Keep these out of `src/content/` and `public/`:

- Client screenshots, even blurred ones, unless the company has approved them
- Customer data, internal URLs, interface codes and server details
- Security issues that are still open
- Figures that were not measured, and work that has not shipped (mark it `in development`)

Project illustrations are drawn in code: `src/components/ui/ProjectVisual/ProjectVisual.tsx`, one per `DiagramKind`.

Fields that are still unknown are `null` (or empty arrays). The UI omits them or shows an explicit placeholder; it never fills them with invented data. Search for `TODO(owner)` to find everything still waiting on input.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/ROADMAP.md](docs/ROADMAP.md).
