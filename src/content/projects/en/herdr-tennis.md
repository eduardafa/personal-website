---
title: "Herdr Tennis"
summary: "A layout for the Herdr app where coding agents play tennis while they work, so one look tells you who's working and who needs you."
tagline: "Coding agents play tennis, and you see who needs you."
order: 2
stack: ["JavaScript", "SVG", "GitHub CLI"]
image: ../../../assets/projects/herdr-tennis.png
imageAlt: "The tennis court in Herdr, with five agents as players and a scoreboard under it."
tour:
  - text: "Each player on the court is a coding agent."
    area: [0, 0, 100, 100]
  - text: "The one in a rally is working. The others are ready for something to do."
    area: [3, 0, 42, 86]
  - text: "The list groups them, so you see who is working, who needs you and who has finished."
    area: [0, 0, 100, 100]
    image: ../../../assets/projects/herdr-agents.png
    imageAlt: "The agent list, grouped into Rally, Challenge, Ready and Point."
  - text: "Your Linear issues sit beside it. Other tabs hold post-its, pull requests, diffs, worktrees and releases."
    area: [0, 0, 100, 75]
    image: ../../../assets/projects/herdr-issues.png
    imageAlt: "A list of Linear issues called Order of play, with made-up issues."
repo: https://github.com/eduardafa/herdr-tennis
---

With five coding agents running in five terminals, one of them is probably stuck waiting for an answer, and you won't notice until you check each one.

Herdr Tennis puts them all on a court. An agent that's **working** is in a rally. One that **needs you** calls a challenge. One that's **finished** has won the point. Click a player and you're in its terminal. An agent working alone rallies with a ball machine.

## More than a game

The rest of the work sits in tabs beside your terminals:

- **Post-its** for the notes you'd otherwise stick on your laptop.
- **PRs** to review, comment on and merge. When yours gets a conflict or a failing check, one button starts a Claude session that already knows what to fix.
- **Diffs** of what each agent changed, turn by turn.
- **Worktrees**, with their branch, pull request and issue, and which ones are safe to remove.

The [Linear edition](https://github.com/eduardafa/herdr-tennis-linear) adds two more: **Linear**, a board of your issues that you can hand to a new agent, and **Releases**, with what's in production and what ships next.

It's a layout for the [Herdr app](https://herdr.dev), with five courts: New York and Melbourne hard courts, grass (where everyone wears white), clay and indoor.
