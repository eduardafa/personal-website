# 0002: Look: a tiling desktop on a tennis court

- Status: Superseded by [0008](0008-cursor-terminal.md)
- Date: 2026-12-28
- Ticket: EDU-151, EDU-156

## Context

Eduarda asked for a mix of "playful and interactive" (drums, tennis) and "desktop / terminal" (Linux,
COSMIC, tiling). The home page is the desktop; other pages stay regular and easy to read.

## Decision

- **The wallpaper is a tennis court.** Court lines divide the space the way tiled windows do, so one image
  carries both themes.
- **The name is painted on the court**, like lettering at a tournament, instead of sitting in a window.
  The lines stop around it so the text stays readable.
- **Grass is the default court.** Picking grass, clay or hard in the tennis window repaints the whole site
  and is remembered.
- **Tennis-ball yellow is the only accent.** It marks the current page, the main button and the active window.
- **Bricolage Grotesque** for headings and **Instrument Sans** for text.
- **Light and dark follow the system**, with a button to override. Dark mode is a dimmer version of the same court.
- **Regular pages are one window on the same court.**

## Options considered

- Wallpaper: a COSMIC-style gradient or space scene (generic), or a plain color (less personal).
- Terminal style with a monospaced font and typed commands: common on developer sites, and harder to use for
  visitors who aren't developers.
- Intro inside a window: consistent, but the name would compete with the other windows.
- Default court: hard is what Herdr Tennis shows first; clay is warmer but close to an error color.
- Type: a monospaced font throughout, or system fonts.
- Accent: a different color for each project.

## Consequences

Text on the court must be readable on all three court colors in both themes. Changing a court color means
checking its contrast with white (at least 4.5:1).
