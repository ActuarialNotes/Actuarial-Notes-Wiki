---
title: Check the bug sweep ran
when: weekly Tue
runs: here
order: 3
---

The sweep itself is the scheduled task *Weekly bug sweep*, early on Monday. This looks at what it did.

1. Find this week's pull request, titled `Bug sweep <date>: …`.
2. None, and `.claude/commands/bugfix.md` isn't on `main`: the task stops at its first step, because the
   sweep was never merged (branch `claude/admiring-carson-08dhpk`). Record `blocked` and ask whether to
   bring that branch up to date and merge it, or turn the task off.
3. None, and the command is there: read the task's last run and say why.

**Done when** the report has the sweep's pull request and its leads, or the reason there is none.
