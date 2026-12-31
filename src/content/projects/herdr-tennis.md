---
title: "Herdr Tennis"
summary: "How I work: my coding agents, pull requests, Linear issues and notes in one window, so I can focus instead of switching tools."
tagline: "How I work: agents, PRs and issues in one place."
order: 5
stack: ["JavaScript", "SVG", "GitHub CLI"]
image: ../../assets/projects/herdr-tennis.png
imageAlt: "Herdr with the tennis layout: five agents on a court, and tabs for terminals, post-its, pull requests, diffs, worktrees, Linear and releases."
tour:
  - name: "Court"
    text: "Each player is one of my coding agents. One look tells me who is working and who needs me."
    area: [0, 0, 100, 30]
  - name: "Terminals"
    text: "This is where I spend the day: the agent I'm working with, and my next issues beside it."
    area: [0, 33, 100, 67]
  - name: "Post-its"
    text: "The notes I used to stick on my monitors, now with deadlines and links to Linear issues."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-post-its.png
    imageAlt: "The Post-its tab: colored notes grouped by day."
  - name: "PRs"
    text: "My pull requests and reviews, without opening GitHub."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-prs.png
    imageAlt: "The PRs tab: four pull requests with their checks and reviews."
  - name: "Diffs"
    text: "What each agent changed, so I can read it before anyone else does."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-diffs.png
    imageAlt: "The Diffs tab: the agents on the left, and the lines one of them changed."
  - name: "Worktrees"
    text: "I work on several things at once. This shows where each one is."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-worktrees.png
    imageAlt: "The Worktrees tab: a list of checkouts, each with its branch, pull request and issue."
  - name: "Linear"
    text: "My Linear board. I can start an agent on an issue from here."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-linear.png
    imageAlt: "The Linear tab: a board with issues from Triage to In Review."
  - name: "Releases"
    text: "What's live, and what goes out next."
    area: [0, 33, 100, 67]
    image: ../../assets/projects/herdr-releases.png
    imageAlt: "The Releases tab: two apps, each with its current and next version."
repo: https://github.com/eduardafa/herdr-tennis
---

I kept losing my focus to tabs: the terminal, then GitHub, then Linear, then my notes, and back to the terminal to find an agent that had been waiting for me. So I put everything I use to work in one window.

It's a simple, vibe-coded layout for the [Herdr app](https://herdr.dev). What I like about it isn't the code, it's that I rarely have to leave it.

## What I keep there

- **Terminals**, where my coding agents run. The tennis court above them shows who is working, who needs me and who has finished.
- **Post-its**, for the notes that used to cover my monitors.
- **PRs**, to review, comment and merge without opening GitHub.
- **Diffs**, to read what each agent changed.
- **Worktrees**, because I work on several things at once.
- **Linear**, my board, where I can start an agent on an issue.
- **Releases**, with what's live and what goes out next.

Linear, Releases and the links between post-its and issues are in the [Linear edition](https://github.com/eduardafa/herdr-tennis-linear).

## Why post-its?

I used to have post-its everywhere: on my monitors at home and at work, and even on my laptop. Now I keep them all in a single place.

They still look like post-its, but they do more than paper ever could. I can give each one a deadline, link it to a Linear issue, mark it as urgent, and get a reminder when it's due.

## Why tennis?

I love tennis. I'm a huge fan and I watch a lot of it, so putting my agents on a court made this project personal, and much more fun to use every day.

It turned out to be practical too. When an agent needs me, its player waves from the court, and that is a lot harder to miss than a line of text.
