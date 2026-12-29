# 0008: Look: a quiet terminal whose cursor becomes each project

- Status: Accepted. What opens is changed by [0011](0011-real-projects.md)
- Date: 2026-12-28
- Replaces: [0002](0002-court-desktop.md), [0003](0003-windows.md), [0005](0005-toys.md)

## Context

Eduarda didn't like the tennis court desktop and found the first replacement ideas "too much". The request became
a terminal style that makes people say "that's cool, that's smart". Twelve mockups and one working prototype
were made; Eduarda chose the prototype.

## Decision

- **One idea carries the site:** the page is almost still, and opening a project makes the cursor grow into a
  live demo of it.
  - Snapfit snaps the page itself, ½, ⅔, ⅓.
  - The E-drum Practice Coach times the visitor's hits, with the app's 35 ms beginner window.
  - TokenBar meters the visit. The limit is pretend and labeled as pretend.
  - Herdr Tennis turns the cursor into the ball.
- **Projects are ordinary links.** Clicking types the command; opening in a new tab, or having no JavaScript, goes
  to the project's page.
- **One dark theme.** Yellow marks the cursor and what it becomes.
- **JetBrains Mono everywhere**, including the project and About pages.
- **Commands work in both languages on both sites**, with or without accents.
- **The name, projects and prompt stay put** and only the command log scrolls, so a long visit never buries the main
  information. In a small space, such as above a demo on a phone, the terminal scrolls to the prompt instead.
- **Suggestions appear under the prompt** while typing. Tab goes through them, and they can be tapped on a phone.
- **`clear` and `cls`** empty the log and leave an open demo running.
- **Sound starts only from a button.** Tennis serves by itself after the visitor opens it, except with reduced motion.
- **Mobile friendly is a requirement** (EDU-163), from 320 px wide, upright and sideways.
  - On an upright phone a demo takes everything but the prompt. Snapfit keeps the terminal in view, since that is
    what it snaps, and only up and down. Sideways phones get two columns.
  - Closing a demo doesn't focus the prompt on touch screens, because that opens the keyboard.
  - Instructions talk about tapping on touch screens.
- **Links such as `/#tennis` open a demo**, and each project page links to its own.

## Options considered

- Other directions: a plain portfolio, an illustrated drum kit, one app window, color blocks, a plain text file,
  two panes, a manual page, a search launcher, a file tree, a code editor, and a normal page with a small terminal.
- A light theme with a switch: a second palette for every demo, and the cursor stands out less on white.
- A proportional font on regular pages: easier for long text, but those pages are short today.
- A demo that plays on arrival: more striking at first sight, but it brings back "too much".
- Recorded drum samples, and an opponent that can lose: same reasons as in 0005.

## Consequences

Every new project needs a demo, which takes longer than a new Markdown file. If About grows long, revisit the font.
