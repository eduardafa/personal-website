# 0001: Astro + TypeScript with no UI framework, hosted on Cloudflare

- Status: Accepted
- Date: 2026-12-28
- Ticket: EDU-150, EDU-153

## Context

The site is mostly text and images, with one interactive page. It should load fast, be easy to find in
search and be easy to add projects to.

## Decision

- **Astro** (Eduarda's choice) builds static HTML and keeps projects as Markdown.
- **Plain TypeScript for the interactive parts**, with no React.
- **One global CSS file** with variables.
- **Self-hosted fonts** through Fontsource, so visitors' browsers don't contact a font service.
- **TypeScript 6**, because Astro's checker doesn't support version 7 yet.
- **Cloudflare Workers**, on a free workers.dev address first (Eduarda's choice). See [0009](0009-deploy.md).

## Options considered

- **React + Vite**, as in the E-drum Practice Coach: familiar, but needs extra work for search and Markdown.
- **Next.js**: more framework than a static site needs.
- **Plain HTML**: repetitive with two languages.
- **React inside Astro** for the windows and toys: they mostly move elements and draw on a canvas, so React
  would add download size without making them simpler.
- **Tailwind** or CSS per component: the design is small enough to read in one file.

## Consequences

If the interactive parts grow much more state, React can be added to Astro for those parts only.
