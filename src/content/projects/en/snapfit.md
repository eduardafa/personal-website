---
title: "Snapfit"
summary: "Snap windows to halves, thirds and corners on the COSMIC desktop with one shortcut, like Rectangle on a Mac."
tagline: "Snap windows into place on COSMIC with one shortcut."
order: 1
stack: ["Rust", "libcosmic", "Wayland"]
image: ../../../assets/projects/snapfit.png
imageAlt: "Snapfit's Snap Areas tab, where each screen edge and corner has its own action."
repo: https://github.com/eduardafa/snapfit
---

Reading docs beside your code means dragging and resizing two windows until they fit. With Snapfit, you press `Ctrl Alt ←` on one, `Ctrl Alt →` on the other, and you're done.

Press the same shortcut again and the window goes from half the screen to two thirds, then one third. There are 24 actions like this, for corners, thirds, centering and moving to another display. If you prefer the mouse, drag a window to an edge, and you choose what each edge does.

## The hard part

On modern Linux desktops, apps aren't allowed to move other apps' windows. Only the compositor, the program that draws the whole screen, can do that. So Snapfit goes there: it ships a modified version of COSMIC's own compositor, plus an app where you change the shortcuts and see them apply right away.

It's in early development and runs on Pop!_OS 24.04. This site's home page has a small version you can try.
