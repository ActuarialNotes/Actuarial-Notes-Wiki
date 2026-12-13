---
description: Run the bug sweep — real readers' errors, the route sweep, recent commits and one area in rotation — fix up to five bugs with a failing test each, and open one PR
argument-hint: "[area or path to focus on] [--no-sweep]"
---

Run the bug sweep.

**Arguments given:** `$ARGUMENTS`

- An **area or path** (`Today`, `quiz/src/lib/studyPlan.ts`, `/flashcards`)
  replaces this week's area in step 2d.
- `--no-sweep` skips the route sweep (step 2b), for a quick run on a session
  that can't build.

Follow `.claude/agents/bugfix.md` from step 1 to step 6, in this session (don't
hand it to a subagent: the PR and the log entry are the run's output, and a
summary of a summary loses the details a fix needs). Read `docs/bug-sweep.md`
and the whole of `docs/bug-sweep-log.md` first.

The rules that get lost when a run goes quickly: no fix without a test that
failed first; at most five fixes; never edit vault content; never quiet an error
instead of fixing it; one PR, never a push to `main`.
