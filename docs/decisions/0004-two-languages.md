# 0004: English at `/`, Portuguese at `/pt/`, missing translations fail the build

- Status: Superseded by [0012](0012-english-only.md)
- Date: 2026-12-28
- Ticket: EDU-152

## Decision

- English has no prefix; Brazilian Portuguese lives under `/pt/` with the same page addresses.
- Interface text is typed so Portuguese must have every English key. Projects are checked during the build.
- The language link names the other language and keeps you on the same page.
- Portuguese text about Eduarda avoids gendered words ("Desenvolvimento de software", not "Desenvolvedora"),
  until Eduarda picks the wording (EDU-159).
- Visitors aren't redirected by browser language.

## Options considered

- `/en/` and `/pt/` for both: symmetrical, but the home address would need a redirect.
- Translated addresses such as `/pt/projetos/`: nicer in Portuguese, but every link needs a lookup table.
- Falling back to English when a translation is missing: easier to publish, but pages end up mixed.
- Automatic redirects: they get in the way of shared links and search engines.
- The language's full name in the switch: used at first, then replaced by a flag and a short code (PT with Brazil's
  flag, EN with the US flag), which Eduarda preferred. Screen readers still hear the full name.

## Consequences

Every new project needs both files before it can be published.
