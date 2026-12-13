# new.palmychemist.nz

Fresh static site for **new.palmychemist.nz** — built with Astro, deployed free on Cloudflare Pages.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:4321

## Deploy

1. Push to `main` → GitHub Actions builds & deploys to Cloudflare Pages
2. Or manual: `npm run build && npx wrangler pages deploy dist`

## Structure

```
src/
├── layouts/Layout.astro    # Base HTML layout
├── pages/
│   ├── index.astro         # Home
│   ├── about.astro         # About
│   └── contact.astro       # Contact
├── components/             # Reusable components (add as needed)
public/
├── favicon.svg
astro.config.mjs            # Cloudflare adapter config
.github/workflows/pages.yml # Auto-deploy workflow
```

## Free Tier Limits

- Unlimited requests & bandwidth on Cloudflare Pages
- 500 builds/month via GitHub Actions
- Custom domain: `new.palmychemist.nz` (CNAME to Pages)

## Environment

No secrets needed for static build. For future dynamic features:
- Cloudflare D1 (SQLite) — 5 GB free
- Cloudflare KV — 100k reads/day free
- Cloudflare R2 — 10 GB free
