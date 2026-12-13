# TokenMargin — Automated AI Agent Cost & SaaS Margin pSEO Engine

An end-to-end, zero-backend, compounding programmatic SEO (pSEO) + GEO web asset built to run autonomously via scheduled CI/CD.

## What Runs Automatically

1. **`npm run sync`** (`scripts/sync-models.mjs`):
   - Fetches live pricing for 300+ paid LLM APIs across 50+ providers.
   - Extracts exact prompt cache read discounts, Batch API rates, and long-context price cliffs.
   - Diffs against the previous snapshot to detect new releases and price drops.
2. **`npm run build`** (`scripts/build-pseo.mjs`):
   - Compiles 90+ zero-dependency static HTML pages (`dist/`):
     - Interactive Agent API Cost & SaaS Unit Economics Calculator (with 5x Power-User stress test & Smart Savings Finder)
     - 48 individual model pricing pages (`/models/<slug>/`)
     - 32 cross-provider head-to-head comparison pages (`/compare/<a-vs-b>/`)
     - 8 production Agent workflow cost benchmarks (`/workflows/<slug>/`)
     - 1 SaaS Payment / MoR Fee comparison guide (`/saas-margin/`)
   - Generates `sitemap.xml`, `robots.txt`, and `llms.txt` (GEO index for AI search engines).
3. **`npm run distribute`** (`scripts/generate-distribution.mjs`):
   - Synthesizes ready-to-publish launch & update posts (`distribution/launch-pack.md`) for Show HN, Reddit, X, and Chinese dev communities using the latest live price spread data.
4. **`npm run verify`** (`scripts/verify-site.mjs`):
   - Verifies all HTML pages, internal links (0 broken), JSON-LD schemas, and sitemap parity.

## Quick Start

```bash
# Run the full pipeline (sync -> build -> distribute)
npm run pipeline

# Verify zero broken links & valid SEO metadata
npm run verify

# Preview locally at http://127.0.0.1:4173
npm run preview
```

## Go-Live Monetization Setup (Only Human Steps Required)

1. Edit `config/monetization.json`:
   - Set `site.domain` to your custom domain (e.g., `https://tokenmargin.com`).
   - Replace affiliate URLs (`openrouter`, `creem`, `botpress`, `taskade`) with your partner referral links.
   - Replace `proExport.checkoutUrl` with your live Creem / Paddle checkout link ($19 one-time).
2. Re-run `npm run build && npm run verify`.
3. Push to GitHub and connect `dist/` to **Cloudflare Pages** (free unlimited bandwidth) or **Vercel**.
4. Enable `.github/workflows/daily-autopilot.yml` for hands-free daily pricing updates & rebuilds.
5. Follow `distribution/launch-pack.md` and `distribution/backlinks-checklist.md` for Day-1 traffic & indexing.
