---
title: "E-drum Practice Coach"
summary: "Play your electronic drum kit and find out exactly what to work on, such as “The snare on beat 3 was late 6 of 8 times.”"
tagline: "A practice partner that hears every drum hit."
order: 1
stack: ["TypeScript", "React", "Web MIDI", "Web Audio", "Canvas", "Cloudflare Workers"]
image: ../../../assets/projects/e-drum-practice-coach.png
imageAlt: "A practice session: drum notation, a drawing of the kit showing how far off each hit was, and the session's score."
tour:
  - text: "Pick an exercise and play along, on your electronic kit or your keyboard."
    area: [0, 0, 100, 100]
  - text: "Every hit is timed. Green is on time, and the number is how many milliseconds you were off."
    area: [22, 58, 36, 42]
  - text: "Then it tells you how you did, and what to try next."
    area: [77, 53, 23, 35]
repo: https://github.com/eduardafa/e-drum-practice-coach
live: https://e-drum-practice-coach.eduardafa.workers.dev/
---

Practicing drums alone, it's hard to tell whether you're really on the beat. This app listens to an electronic kit through the browser and tells you, for every hit, how many milliseconds early or late it was.

- **It finds the pattern in your mistakes.** After a session, it names the note that kept going wrong and gives you one tip to fix it.
- **It adjusts to you.** The tempo trainer speeds up when you play a round cleanly and slows down when you don't.
- **It starts from zero.** If you've never held sticks, it teaches you the name of each pad, then builds your first beat one limb at a time.

## The hard part

A few milliseconds decide whether a hit counts as on time, but every computer and kit adds its own delay. So the app measures yours: you play along to a click, and it keeps listening until it knows your setup's delay well enough to remove it from your score.

It's made for the Alesis Nitro Max, but you can try it with just your computer keyboard.
