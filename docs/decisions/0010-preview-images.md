# 0010: Preview images are drawn by a script and committed

- Status: Accepted
- Date: 2026-12-29

## Decision

- Shared links show a 1200×630 picture in the terminal look: the title, the tagline, and the prompt with a large yellow
  cursor. The home page and each project have their own, in both languages. Other pages use the home picture.
- `pnpm preview-images` draws them with the Chrome that the browser tests already use. The PNGs are committed.
- The script stops if a text doesn't fit. A test checks that every page points to an existing picture of the right size.

## Options considered

- Drawing them during the build: never out of date, but needs another image library or a browser on every build.
- One picture for the whole site: simpler, but a shared project link would say nothing about the project.
- Screenshots of the apps: too detailed to read at the size of a chat message.

## Consequences

- After changing a title, tagline or the intro, someone has to run the script. Nothing detects an outdated picture.
