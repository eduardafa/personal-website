# 0009: Every merge to `main` deploys to Cloudflare Workers

- Status: Accepted
- Date: 2026-12-28

## Decision

- A merge to `main` deploys to `portfolio.eduardafa.workers.dev`, only if the type check, build and browser tests
  pass. The deployed files are the ones that were tested. Afterwards, the workflow checks that the live site answers.
- There is no Worker script. Cloudflare serves the files, adds the trailing slash and shows the site's own 404 page.
- The Cloudflare token is a secret of the `production` environment on GitHub, which only `main` can use. The account ID
  is a variable there, since it isn't sensitive.
- `pnpm run deploy` still deploys from a signed-in computer (`pnpm exec wrangler login`), for emergencies.

## Options considered

- Deploying by hand only: how the first version went live. Easy to forget, so the site falls behind GitHub.
- Cloudflare's own GitHub connection: no token to store, but it would deploy without waiting for the browser tests.
- A preview site for every pull request, as the E-drum Practice Coach has: useful, and can be added later.
- Cloudflare Pages: also free, but Workers is what the E-drum Practice Coach already uses.
