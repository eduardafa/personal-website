---
title: "Phone issue drafting"
summary: "Send a quick note from your phone, typed or spoken, and get back a draft Linear issue, ready to create with one word."
tagline: "Send a note from your phone, get a Linear issue back."
order: 2
stack: ["Claude Code", "MCP", "whisper.cpp", "Python", "C++"]
image: ../../assets/projects/phone-issue-drafting.png
imageAlt: "Three phone screens of the Issue Drafts chat in Telegram: a voice note answered with a draft issue, a draft that was created, and a typed note whose draft was dropped."
tour:
  - text: "Notice something, and send the bot a note about it, typed or spoken."
    area: [0, 0, 100, 100]
  - text: "It picks the project, writes the issue and looks for similar ones. The original note stays, even in Portuguese."
    area: [2.5, 24, 30.5, 65]
  - text: "Reply “create” and the issue is in Linear, in the right project."
    area: [35, 68.5, 30.5, 20]
  - text: "Changed your mind? Reply “drop” and nothing happens."
    area: [67.3, 14, 30.5, 71]
repo: https://github.com/eduardafa/phone-issue-drafting
---

Problems and ideas show up when you're away from the computer, and a full issue is a lot to write on a phone. Here, you send a Telegram bot one line, or just say it, and get back a draft with a title, the reason, what to do and how to tell it's done.

- **It knows where the note belongs.** It picks the project, and tells you if a similar issue already exists.
- **It takes voice notes**, in Portuguese or English. They're transcribed on the laptop, so the audio never leaves it.
- **You have the last word.** Reply `create` to file the issue, `edit:` and what to change, or `drop`. Nothing is created until you confirm.

## The hard part

A bot that reads messages and acts on them shouldn't be able to do just anything a message asks. So the [Claude Code](https://code.claude.com/docs/en/channels) session behind this one is locked down: it can read Linear, create issues and comments, transcribe voice notes and reply in the chat. It can't run commands, edit files or open web pages.

It runs on a laptop, on a regular Claude subscription, so there's no separate API bill. For a tiny version, type `play drafts` on this site's home page.
