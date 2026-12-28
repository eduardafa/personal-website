# Personal website

Eduarda França's website: a small tiling desktop on a tennis court, plus regular pages for projects and
an about page. In English and Brazilian Portuguese.

Built with [Astro](https://astro.build) and TypeScript. No UI framework, and no JavaScript beyond the
home page's windows and toys and the theme button.

## Run it

Needs Node 26 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type check
pnpm build      # production build in dist/
pnpm test:e2e   # browser tests on the build, using your installed Google Chrome
```

## Change the content

- **Text:** `src/i18n/ui.ts`, with English and Portuguese side by side. A missing translation fails `pnpm check`.
- **Projects:** one Markdown file per language in `src/content/projects/en/` and `pt/`, with the same file name.
  A missing translation fails `pnpm build`.
- **Bio, experience, skills and contact** are still placeholders in square brackets (EDU-159).

## How it is organized

| Path | What it holds |
|---|---|
| `src/pages/` | Thin route files; `/pt/` mirrors the English pages |
| `src/views/` | The actual pages, shared by both languages |
| `src/scripts/desktop.ts` | Moving and snapping windows |
| `src/scripts/drums.ts`, `tennis.ts` | The two toys |
| `src/styles/global.css` | Colors, type and layout |
| `docs/decisions/` | [Why things are the way they are](docs/decisions/README.md) |
