# 0013: About is a sidebar with terminal tabs

- Status: Accepted
- Date: 2026-12-29
- Ticket: EDU-159

## Decision

- **The name, links and tabs stay on the left; one section shows on the right.** Eduarda chose this from seven working
  layouts, as a mix of a sidebar and a terminal. On phones the sidebar goes on top.
- **Choosing a tab types its command**, as on the home page, then shows the text. Visitors who prefer less motion see it
  right away.
- **LinkedIn and GitHub are two small icons under the name.** Buttons were too loud, and a "links" section too much.
- **Each tab has its own address**, such as `/about/#experience`, and the back button works.
- **The last tab is called skills**, not tools, because it also lists practices such as DDD and TDD. "Keywords" sounded
  written for search engines.
- **It opens on the bio.** Without JavaScript, everything shows on one page.

## Options considered

- One column, two columns, or a sidebar next to one long page: everything visible, but long.
- A terminal page where each job opens and closes: closest to the home page, but older jobs start hidden.
- Tabs across the top, with the links inside the bio.
- The sidebar with usernames instead of icons, and one long page.

## Consequences

Visitors have to click to see the experience. A link to `/about/#experience` skips that step.
