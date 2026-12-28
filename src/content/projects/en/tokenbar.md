---
title: "TokenBar for Linux"
summary: "Claude and Codex limits, reset times and daily cost in your Linux panel."
order: 3
stack: ["Python", "Rust", "GTK 4", "libcosmic"]
image: ../../../assets/projects/tokenbar.png
imageAlt: "TokenBar's popup with session and weekly limits and a daily cost chart, using demo data."
repo: https://github.com/eduardafa/tokenbar-linux
---

TokenBar shows how much of your AI coding plan you have used, right in the Linux panel. It is inspired by [CodexBar](https://codexbar.app) for macOS.

## What it does

- Shows Claude and Codex limits, with a countdown to each reset.
- Estimates spending for today and the last 30 days, with daily cost by model.
- Notifies you as you get close to a limit, or when you may run out before it resets.

## How it works

A Python backend reads the logins and logs already on your machine, and never changes your credentials. A Rust applet shows the result in the COSMIC panel. Other desktops get a tray icon, a dashboard window and a command-line tool.
