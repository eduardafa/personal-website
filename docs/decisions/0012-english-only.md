# 0012: The site is only in English

- Status: Accepted, replaces [0004](0004-two-languages.md)
- Date: 2026-12-29

## Decision

- **English only**, at Eduarda's request. The Portuguese pages, texts, shared pictures, terminal words and the language
  switch are gone.
- **Old `/pt/` links redirect** to the same page in English (`public/_redirects`), because they were public.
- **The code for two languages is gone too**, instead of staying unused: pages are plain files in `src/pages/` and the
  words are in `src/text.ts`.

## Options considered

- Only hiding the switch: quick, but every change would still need two texts.
- Keeping the language code for later: extra steps in every page for something not planned. It is in the git history.
- Letting `/pt/` show "page not found": simpler, but breaks links that were shared.

## Consequences

One text to write and check for every change. Bringing Portuguese back means restoring it from the git history.
