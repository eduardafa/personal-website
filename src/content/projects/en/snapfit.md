---
title: "Snapfit"
summary: "Snap windows to halves, thirds and corners on the COSMIC desktop."
order: 2
stack: ["Rust", "libcosmic", "Wayland"]
image: ../../../assets/projects/snapfit.png
imageAlt: "Snapfit's Snap Areas tab, where each screen edge and corner has its own action."
repo: https://github.com/eduardafa/snapfit
---

Snapfit brings window snapping in the style of [Rectangle](https://rectangleapp.com) for macOS to COSMIC, the Linux desktop. Move windows with a shortcut, or drag them to a screen edge.

## What it does

- Offers 24 actions, including halves, thirds, corners, resizing and moving between displays.
- Cycles through sizes when you press the same shortcut again: ½, ⅔, then ⅓.
- Lets you choose what each edge and corner does.
- Has a settings window and a panel icon.

## How it works

On Wayland, only the compositor can move windows. Snapfit therefore ships a patched build of COSMIC's compositor, and the app edits the settings it reads.

It is in early development and runs on Pop!_OS 24.04. The windows on this site's home page snap in a similar way.
