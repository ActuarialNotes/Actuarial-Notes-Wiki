---
paths:
  - ".routines/**"
  - ".claude/commands/daily.md"
  - "scripts/{routines,test_routines}.py"
---

# Routines

- `docs/routines.md` is the whole account: the schedule, a routine's file, the log and the outcomes.
  `/daily` (`.claude/commands/daily.md`) is what the maintainer runs.
- A routine is one file, `.routines/<id>.md`, plus its row in the doc. `test_routines.py` holds the two
  together and checks that every path a routine names exists.
- A routine points at the doc or skill that owns the procedure. Don't copy the procedure into it.
- Never write the log by hand: `python3 scripts/routines.py record`. The repository is public, so a note
  never holds a reader's words, name or address, a usage figure, or an open security hole.
- Sitting dates come from `quiz/src/data/examSittings.ts` by regular expression. A row there keeps its
  one-line shape, and a test compares what is read with the file.
- No routine merges, sends, or writes to production. A new one keeps to that.
