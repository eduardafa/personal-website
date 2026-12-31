---
title: "E-drum Practice Coach"
summary: "Learn your first drum beat, practice famous ones, and get feedback on every hit, on an electronic kit or your computer keyboard."
tagline: "A practice partner that hears every drum hit."
order: 1
stack: ["TypeScript", "React", "Web MIDI", "Web Audio", "Canvas", "Cloudflare Workers"]
image: ../../assets/projects/e-drum-practice-coach.png
imageAlt: "A practice session: drum notation, a drawing of the kit showing how far off each hit was, and the session's score."
tour:
  - text: "Pick an exercise, such as the famous Money beat, and play along on your electronic kit or your keyboard."
    area: [0, 0, 100, 100]
  - text: "New to drums? Start by meeting your kit, then build your first beat step by step."
    area: [77, 8, 23, 29]
  - text: "Every hit is timed. Green is on time, and the number is how many milliseconds you were off."
    area: [22, 58, 36, 42]
  - text: "Then it tells you how you did, and what to try next."
    area: [77, 53, 23, 35]
repo: https://github.com/eduardafa/e-drum-practice-coach
live: https://drums.eduardafranca.dev/
---

Learning drums alone, it's hard to know what to practice, or whether you're playing it right. This app gives you beats to play, shows you how, and listens to your electronic kit through the browser to give you feedback as you play.

- **It starts from zero.** If you've never held sticks, it teaches you the name of each pad, then builds your first beat one limb at a time. A short guide explains how to read drum notation.
- **It has famous beats to practice.** Start with the Money beat, the foundation of most rock and pop, then try other grooves, fills and sticking exercises. You can listen to each one before you play it.
- **It gives you feedback as you play.** Every note shows whether you were early, on time or late. After a session, it names what kept going wrong, such as “The snare on beat 3 was late 6 of 8 times,” and gives you a tip to fix it.
- **It adjusts to you.** The tempo trainer speeds up when you play a round cleanly and slows down when you don't, and your practice history shows how you improve.

## The hard part

A few milliseconds decide whether a hit counts as on time, but every computer and kit adds its own delay. So the app measures yours: you play along to a click, and it keeps listening until it knows your setup's delay well enough to remove it from your score.

It's made for the Alesis Nitro Max, but you can try it with just your computer keyboard.
