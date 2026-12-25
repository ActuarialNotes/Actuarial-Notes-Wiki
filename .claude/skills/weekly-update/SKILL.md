---
name: weekly-update
description: Write the weekly Updates post (Updates/<Monday>.md, shown at /updates) — what changed in the app and in the study notes over one week. Use when asked to write, draft, recount or finish the week's update, the "what changed this week" post or the development blog. Not for a notification to readers (quiz/src/data/announcements.ts, docs/notifications.md).
---

# The weekly update

`docs/updates.md` is how the page works. Claude writes everything in a post **except the
introduction**, which is the maintainer's. Never fill it in, suggest it is done, or remove
its comment: a post is public once something is written there.

1. **Count.** On an up-to-date `main`, once the week is over (Monday, UTC):
   `python3 scripts/weekly_update.py count --week 2026-12-21`. It writes the `.json` and, the
   first time, an empty `.md`. It needs the week's history: `git fetch --unshallow` in a
   shallow clone.
2. **Read what happened.** `python3 scripts/weekly_update.py facts --week …` prints the week's
   merges and each correction with its finding.
3. **Write the post**, following `docs/writing-style.md` and `app-copy`:
   - `title`: the most useful thing a reader can do now that they couldn't last week. `summary`:
     one more sentence. `tiles` only when the post is about a set of exams.
   - **In the app**: three to five things a reader would notice. **Check each against the code as
     it is now**, since a change made on Tuesday may be undone by Friday. Leave out anything
     behind Preview, a flag that is off, or an approved-accounts list. Mark a Pro feature `{Pro}`.
   - **Corrected**: a Before and a Now for every correction the count calls `critical` or `major`,
     read off the page's own diff (`git diff <before> <after> -- <path>`), never off the finding
     alone. Say what the page said, in one sentence a candidate would recognise. If the page was
     changed again later in the week, Now is what it says today. The rest are listed by name.
4. **Check.** `python3 scripts/weekly_update.py check`, then look at `/updates/<week>` in
   `npm run dev`; it is marked Draft.
5. **Hand it over.** Open a PR if asked for one, and say that the introduction is theirs to write,
   in which file. If they give the introduction in chat, put their words in as written.
