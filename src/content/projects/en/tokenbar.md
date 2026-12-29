---
title: "TokenBar for Linux"
summary: "Claude and Codex limits, reset times and daily cost in your Linux panel, with a warning when you're on track to run out."
tagline: "Claude and Codex limits in your panel, before you hit them."
order: 3
stack: ["Python", "Rust", "GTK 4", "libcosmic"]
image: ../../../assets/projects/tokenbar.png
imageAlt: "TokenBar's popup with session and weekly limits, using demo data."
tour:
  - text: "It opens from your Linux panel, one click away."
    area: [0, 0, 100, 100]
  - text: "How much of each limit is used, when it resets, and whether it will last."
    area: [20.5, 48, 59, 52]
  - text: "What your usage would cost, day by day."
    area: [0, 0, 100, 100]
    image: ../../../assets/projects/tokenbar-cost.png
    imageAlt: "TokenBar's daily cost chart, using demo data."
repo: https://github.com/eduardafa/tokenbar-linux
---

AI coding plans have limits, and it's easy to find out about them halfway through a task. TokenBar keeps yours one click away in the Linux panel: how much is used, when it resets, and whether you'll make it at the pace you're going.

If you won't, it tells you while you can still do something about it: "may run out in 40m, before it resets". It also estimates what your usage would cost at list prices, day by day and model by model.

## The hard part

Staying up to date without becoming a problem itself. TokenBar checks often while you're coding and less when you step away. It reuses the logins already on your computer, but only reads them and never changes them.

It lives in the panel on COSMIC. Other Linux desktops get a tray icon, a dashboard window and a command-line tool. The idea comes from [CodexBar](https://codexbar.app) for macOS.
