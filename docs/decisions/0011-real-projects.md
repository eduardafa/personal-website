# 0011: Opening a project shows the real thing

- Status: Accepted
- Date: 2026-12-29
- Changes: [0008](0008-cursor-terminal.md), where the cursor became a small game

## Context

Eduarda noticed that the small demos don't reflect the projects, and that visitors could take them for the real thing.
Herdr Tennis looked like Pong, and TokenBar like a single bar.

## Decision

- **The cursor still grows into the project, but now shows pictures of the real app.** The view moves through three or
  four details, with one line of text each.
- **It plays once, then rests.** Choosing a stop, pressing an arrow key or clicking the picture stops it. With reduced
  motion it doesn't play by itself.
- **The page stays dark and quiet**, so the color comes from the projects.
- **The E-drum Practice Coach gets a large "Open the app" button**, since it's the one people can use right away.
- **"Try it here" opens the coach inside the page**, on screens of at least 1100 by 640. It loads only when asked. The
  coach allows only the live portfolio address to frame it, so it stays blank in pull request previews. "Open the app"
  stays, because signing in may not work inside another site, and phones are too small for the frame.
- **The games stay as extras**, behind `play tennis`, `play drums` and so on. Each says it is not the real project.
- **Projects go from the most to the least complex:** E-drum Practice Coach, Eduarda's main project, then Snapfit,
  TokenBar and Herdr Tennis, which Eduarda calls very simple. The intro names them in the same order.
- **Stops live in the project's Markdown**, as a line of text and an area of the picture in percent.
- **Pictures are captured at two or three times the normal size**, from the current version of each app, so zooming
  stays sharp.
- **Every name, issue, pull request and note in them is made up.** Herdr Tennis ran in a separate copy with its own
  data. Its tabs are the real ones, but the services behind them were stand-ins.
- **A stop can have a name**, shown on its button. Herdr Tennis uses it for its court and seven tabs. The other tours
  keep plain bars, because their stops are details of one screen.
- **Herdr Tennis is presented as how Eduarda works, not as a product.** Its page says that it is simple and vibe-coded,
  and that the point is having agents, GitHub, Linear and notes in one place.

## Options considered

- Working copies that look like the real apps: fun, but a lot of work, soon outdated, and easy to mistake for the apps.
- Only videos: the most realistic, but they aren't recorded yet (EDU-166).
- Keeping the games with a label: quick, but still doesn't show the projects.

## Consequences

Pictures need replacing when an app changes. Zooming needs large ones, about twice the size they are shown at.
