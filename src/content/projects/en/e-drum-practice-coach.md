---
title: "E-drum Practice Coach"
summary: "Plug in an electronic drum kit and see how early or late every hit is."
order: 1
stack: ["TypeScript", "React", "Web MIDI", "Web Audio", "Canvas", "Cloudflare Workers"]
image: ../../../assets/projects/e-drum-practice-coach.png
imageAlt: "The practice screen: a drawing of a drum kit, with tempo and session stats beside it."
repo: https://github.com/eduardafa/e-drum-practice-coach
live: https://e-drum-practice-coach.eduardafa.workers.dev/
---

The E-drum Practice Coach is a web app that scores drum practice. It reads every hit from an Alesis Nitro Max kit over the Web MIDI API and shows how far it was from the beat, in milliseconds.

## What it does

- Lights up each pad as you play: blue for early, green for on time, orange for late.
- Runs a metronome with a spoken count, subdivisions and adjustable tempo.
- Teaches people who have never played, from naming the pads to a first groove.
- Measures the delay of your own setup, so the score reflects your playing.

You can try it without a kit by using the computer keyboard.
