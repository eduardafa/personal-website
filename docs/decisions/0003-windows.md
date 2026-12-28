# 0003: Windows snap like Snapfit, only on wide screens

- Status: Superseded by [0008](0008-cursor-terminal.md)
- Date: 2026-12-28
- Ticket: EDU-156

## Decision

- **Snapping follows Snapfit:** sides give halves, corners give quarters, the top maximizes, and pressing the
  same arrow again goes ½, ⅔, ⅓.
- **Keys work only while a window's snap button has focus**: arrows, `U` `I` `J` `K`, Enter and Backspace.
- **Clicking the snap button maximizes**, and so does double-clicking the title bar.
- **Windows can't be closed or minimized.** "Tidy windows" puts them back.
- **Window positions aren't saved**; every visit starts tidy.
- **Below 1000 × 640 pixels the home page is a normal stacked page**, and it is the same without JavaScript.
- **Starting positions are in the HTML**, so windows don't move while the page loads.

## Options considered

- Snapfit's real shortcuts (`Ctrl Alt` + arrows): on a COSMIC desktop the system takes them first, including on
  Eduarda's own computer.
- Shortcuts that work anywhere on the page: single letters would clash with the drum keys and screen readers.
- True tiling, where windows resize each other: closer to COSMIC, but much more code and more surprising.
- Close and minimize buttons: more like a desktop, but they let visitors hide the content.
- Remembering positions: useful in an app, less so on a site people visit once.
- Movable windows on phones: too small to be useful.

## Consequences

Windows can overlap each other and the intro text. That is accepted, since "Tidy windows" is one click away.
