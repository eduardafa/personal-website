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
- **The games stay as extras**, behind `play tennis`, `play drums` and so on. Each says it is not the real project.
- **Projects go from the most to the least complex:** E-drum Practice Coach, Eduarda's main project, then Herdr Tennis,
  Snapfit and TokenBar. The intro names them in the same order.
- **Stops live in the project's Markdown**, as a line of text and an area of the picture in percent.
- **Outdated parts of a picture are cropped out.** Herdr Tennis has newer tabs than its pictures show.

## Options considered

- Working copies that look like the real apps: fun, but a lot of work, soon outdated, and easy to mistake for the apps.
- Only videos: the most realistic, but they aren't recorded yet (EDU-166).
- Keeping the games with a label: quick, but still doesn't show the projects.

## Consequences

Pictures need replacing when an app changes. Zooming needs large ones, at least 1600 px wide.
