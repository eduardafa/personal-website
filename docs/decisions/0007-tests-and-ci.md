# 0007: Browser tests on the production build, pinned CI actions

- Status: Accepted
- Date: 2026-12-28
- Ticket: EDU-150

## Decision

- **Playwright tests run on the production build**, at desktop and phone sizes, in the installed Chrome.
- **No unit tests yet.** The logic worth testing is the terminal and its demos, and it is tested by typing and playing.
- **CI** runs the type check, build and browser tests on pull requests and on `main`.
- **Actions are pinned to commit SHAs** and pnpm waits 3 days before installing a new package version, as in
  the E-drum Practice Coach.

## Options considered

- The coach's full security set (pinact, actionlint, zizmor, Trivy, CodeQL): this site has no server, accounts
  or secrets yet. Worth revisiting when deploys add a Cloudflare token (EDU-153).
- Screenshot comparison tests: they would fail on every design change while the look is still settling.

## Consequences

Only Chrome is tested. Firefox and Safari need a manual check before launch (EDU-160).
