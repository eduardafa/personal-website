# 0006: Project text from READMEs, marked placeholders for the bio

- Status: Accepted
- Date: 2026-12-28
- Ticket: EDU-154, EDU-155

## Decision

- **Project write-ups only say what each project's README says.** Personal reasons for building them aren't
  included, because they aren't written down anywhere.
- **Order:** Snapfit, E-drum Practice Coach, TokenBar, Herdr Tennis. Snapfit is first because its demo moves the
  whole page (changed with [0008](0008-cursor-terminal.md); the coach was first before).
- **Each write-up starts with the problem, then what changes for the person using it, then the hard part.** The first
  versions listed features and didn't show why a project matters.
- **Bio, experience, skills and contact are placeholders in square brackets** (Eduarda's choice).
- **The home page intro is a draft**, based on what the four projects have in common.
- **The only contact link is GitHub.** No email address is published.
- **Screenshots** come from the project repos, except the coach's, which was taken from the live app. The Herdr
  Tennis image is cropped to the court.

## Options considered

- Drafting the bio from the GitHub profile and old portfolio: offered, not chosen.
- Order by newest first, or by GitHub activity.
- Project cards in a grid: compact, but the summaries are easier to compare in rows.

## Consequences

EDU-159 has to be finished before the site goes live.

## Update, 2026-12-28

The About page is hidden from the live site until its real text is ready. `showAbout` in `src/i18n/ui.ts` brings back
the page, its menu link and the terminal's `about` command together.

## Update, 2026-12-29

The public contact is LinkedIn (Eduarda's choice), not an email address, which would attract spam. While About is
hidden, LinkedIn and GitHub take its place in the menu (only LinkedIn on phones narrower than 360 px). The `contact` command always answers with it.
