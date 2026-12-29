# 0009: Every merge to `main` deploys to Cloudflare Workers

- Status: Accepted
- Date: 2026-12-28

## Decision

- A merge to `main` deploys to `portfolio.eduardafa.workers.dev`, only if the type check, build and browser tests
  pass. The deployed files are the ones that were tested. Afterwards, the workflow checks that the live site answers.
- There is no Worker script. Cloudflare serves the files, adds the trailing slash and shows the site's own 404 page.
- GitHub only allows a merge to `main` after the `checks` (types, build, Chrome) and `other-browsers` (Firefox, Safari's
  engine, iPhone) jobs pass. The preview isn't required, because Dependabot's pull requests don't get one.
- The Cloudflare token is a secret of the `production` environment on GitHub, which only `main` can use. The account ID
  is a variable there, since it isn't sensitive.
- Every pull request gets a live preview at `pr-<number>-portfolio.eduardafa.workers.dev`, as in the E-drum Practice
  Coach. A comment on the pull request has the address. It appears after the Chrome tests, without waiting for the other
  browsers. Previews are public to anyone with the address, and search engines are pointed to the real site.
- The preview token is a separate secret, in the `preview` environment.
- `pnpm run deploy` still deploys from a signed-in computer (`pnpm exec wrangler login`), for emergencies.

## Options considered

- Deploying by hand only: how the first version went live. Easy to forget, so the site falls behind GitHub.
- Cloudflare's own GitHub connection: no token to store, but it would deploy without waiting for the browser tests.
- Cloudflare Pages: also free, but Workers is what the E-drum Practice Coach already uses.
