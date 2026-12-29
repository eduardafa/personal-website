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

## Second update, 2026-12-29

About is back, with an "Under construction" note instead of placeholders in brackets. LinkedIn and GitHub moved there
from the menu, at Eduarda's request, so the menu is only for the site's own pages. `showAbout` is gone. The sections for
experience and skills return with their real text (EDU-159).

Considered: keeping the links in the menu too, and showing empty sections with "coming soon". One place is easier to
remember, and one honest note is better than several empty headings.

## Third update, 2026-12-29

About has its real text (EDU-159), replacing "Under construction".

- **Everything comes from Eduarda's LinkedIn profile and two resumes**, shortened. Nothing is added that isn't there.
- **It starts with the work today**, then the move from civil engineering to software, because that path is what is
  different about Eduarda.
- **Enaimco and askLisa keep most of the resume's detail**, close to its own words. A shorter version was tried first,
  and Eduarda found it lost too much. Enaimco's points start with a topic in bold so they can be skimmed, with DevOps and
  cloud first. Earlier jobs have one or two sentences.
- **Skills list what the resumes and LinkedIn name, plus the practices Eduarda added.** Practices are apart from code, and
  monitoring is apart from quality. Jira, Confluence, SonarCloud, Scrum, Kanban and MATLAB are left out to keep it short.
- **The master's has its own details in Education**: area, methods, programming and scholarship. The research job in
  Experience stays short.
- **Jobs show months**, because a year alone hides how long a short job was. Education shows only years.
- **Left out:** certificates, the engineering job's full duties, phone and email.
- **The resume files aren't in the repository**, which is public, because they contain a phone number and an email
  address.
- **The text is in `src/about.ts`**, apart from the page's layout.

Considered: the full LinkedIn text (long, and already one click away), a timeline drawing, skill bars or percentages
(they don't mean anything), and a photo.
