---
title: "Snapfit"
summary: "Snap windows to halves, thirds and corners on the COSMIC desktop with one shortcut, like Rectangle on a Mac."
tagline: "Snap windows into place on COSMIC with one shortcut."
order: 2
stack: ["Rust", "libcosmic", "Wayland"]
image: ../../../assets/projects/snapfit-shortcuts.png
imageAlt: "Snapfit's Keyboard Shortcuts tab: 24 window positions, each with a small drawing and its keys."
tour:
  - text: "24 ways to place a window, each with its own shortcut."
    area: [0, 0, 100, 100]
  - text: "Press Ctrl Alt ← and the window takes the left half. Press it again and it takes two thirds."
    area: [0, 12, 50, 36]
  - text: "Prefer the mouse? Choose what each edge and corner of the screen does."
    area: [0, 0, 100, 100]
    image: ../../../assets/projects/snapfit-areas.png
    imageAlt: "Snapfit's Snap Areas tab, where each screen edge and corner has its own action."
repo: https://github.com/eduardafa/snapfit
---

Reading docs beside your code means dragging and resizing two windows until they fit. With Snapfit, you press `Ctrl Alt ←` on one, `Ctrl Alt →` on the other, and you're done.

Press the same shortcut again and the window goes from half the screen to two thirds, then one third. There are 24 actions like this, for corners, thirds, centering and moving to another display. If you prefer the mouse, drag a window to an edge, and you choose what each edge does.

## The hard part

On modern Linux desktops, apps aren't allowed to move other apps' windows. Only the compositor, the program that draws the whole screen, can do that. So Snapfit goes there: it ships a modified version of COSMIC's own compositor, plus an app where you change the shortcuts and see them apply right away.

It's in early development and runs on Pop!_OS 24.04. For a tiny version, type `play snapfit` on this site's home page.
