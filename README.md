# Personal website

Eduarda França's website, at [eduardafranca.dev](https://eduardafranca.dev): a quiet terminal whose cursor grows into a tour of each project, plus regular
pages for projects and an about page.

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

- **Text:** `src/text.ts`.
- **Projects:** one Markdown file each in `src/content/projects/`.
- **About:** `src/about.ts`. The links are in `src/links.ts`.

## Add a project

1. Add its Markdown file. `tagline` is the short line shown when the project opens in the terminal.
2. Add its command name to `terminal.names` in `src/text.ts`.
3. Under `tour`, list what to show: a line of text and an `area` of the picture in percent (left, top, width, height).
   Use a picture at least 1600 px wide, because the tour zooms in.
4. Draw it with characters in `src/scripts/drawings.ts`, for its `README.md` in the terminal.
5. Write its small game in `src/scripts/games/` and list it in `src/scripts/terminal.ts`.

Links such as `/#tennis` open a project right away, and `/#play-tennis` its game.

## How it is organized

| Path | What it holds |
|---|---|
| `worker/index.ts` | Sends the old address and `www` to eduardafranca.dev |
| `src/pages/` | One file per page |
| `src/scripts/terminal.ts` | Commands, the cursor and how the screen is shared |
| `src/scripts/agents.ts` | The jokes inside `claude` and `codex` |
| `src/scripts/drawings.ts` | The drawings made of characters |
| `src/scripts/tour.ts` | Moves through a project's pictures |
| `src/scripts/games/` | One small game per project |
| `src/styles/global.css` | Colors, type and layout |
