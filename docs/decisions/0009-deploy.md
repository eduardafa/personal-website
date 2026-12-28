# 0009: Deploy the built files to Cloudflare Workers, by hand at first

- Status: Accepted
- Date: 2026-12-28

## Decision

- `pnpm run deploy` type-checks, builds and uploads `dist/` to `portfolio.eduardafa.workers.dev`.
- There is no Worker script. Cloudflare serves the files, adds the trailing slash and shows the site's own 404 page.
- Deploys run from a signed-in computer (`pnpm exec wrangler login`). No Cloudflare token is stored on GitHub yet.

## Options considered

- Deploying from GitHub on every merge: the better long-term setup, but it needs a Cloudflare token stored as a
  secret. Worth adding once the site is live.
- Cloudflare Pages: also free, but Workers is what the E-drum Practice Coach already uses.
