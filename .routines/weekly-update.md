---
title: Write the weekly update
when: weekly Mon
runs: session
order: 3
---

Use the `weekly-update` skill for the week that ended yesterday. It needs the full history:
`git fetch --unshallow` first.

Leave the introduction empty. It is the maintainer's, and the post is a draft until they write it.

**Done when** a pull request is open with the post and its figures, `python3 scripts/weekly_update.py
check` passes, and the report says which file the introduction goes in. An older post still without one
is named too.
