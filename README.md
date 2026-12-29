# Personal website

Eduarda França's website: a quiet terminal whose cursor grows into a tour of each project, plus regular
pages for projects and an about page. In English and Brazilian Portuguese.

Built with [Astro](https://astro.build) and TypeScript. No UI framework, and no JavaScript beyond the
home page's terminal, tours and games.

## Run it

Needs Node 26 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type check
pnpm build      # production build in dist/
pnpm test:e2e   # browser tests on the build, using your installed Google Chrome
```

After changing a title, tagline or the intro, run `pnpm preview-images` to redraw the pictures shown for shared links.

Merging to `main` publishes the site once the checks pass. `pnpm run deploy` does it by hand.

## Change the content

- **Text:** `src/i18n/ui.ts`, with English and Portuguese side by side. A missing translation fails `pnpm check`.
- **Projects:** one Markdown file per language in `src/content/projects/en/` and `pt/`, with the same file name.
  A missing translation fails `pnpm build`.
- **Bio, experience, skills and contact** are still placeholders in square brackets (EDU-159).

## Add a project

1. Add its two Markdown files. `tagline` is the short line on the home page.
2. Add its command name to `terminal.names` in `src/i18n/ui.ts`, in both languages.
3. Under `tour`, list what to show: a line of text and an `area` of the picture in percent (left, top, width, height).
   Use a picture at least 1600 px wide, because the tour zooms in.
4. Write its small game in `src/scripts/games/` and list it in `src/scripts/terminal.ts`.

Links such as `/#tennis` open a project right away, and `/#play-tennis` its game.

## How it is organized

| Path | What it holds |
|---|---|
| `src/pages/` | Thin route files; `/pt/` mirrors the English pages |
| `src/views/` | The actual pages, shared by both languages |
| `src/scripts/terminal.ts` | Commands, the cursor and how the screen is shared |
| `src/scripts/tour.ts` | Moves through a project's pictures |
| `src/scripts/games/` | One small game per project |
| `src/styles/global.css` | Colors, type and layout |
| `docs/decisions/` | [Why things are the way they are](docs/decisions/README.md) |
