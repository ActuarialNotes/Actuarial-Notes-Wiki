# Bug sweep log

What each run of the bug sweep found, fixed and left (`docs/bug-sweep.md`).
Newest first. Append-only: a run adds its entry at the top and never edits an
earlier one; a later run closes an earlier lead by saying so in its own entry.

Each entry:

```
## <YYYY-MM-DD> · area <n> <name> · PR #<n>

Signals: GA4 <n> events on <n> pages; sweep seed <seed>, <n> page loads, <n> issues; commits <from>..<to>.

Fixed
- <what the reader saw> — <file> — test: <test file / name>

Leads (not reproduced)
- <what> — tried: <…> — would settle it: <…>

Dismissed
- <what> — why: <…>
```

---

## 2026-12-13 · set up · no run yet

The sweep and the agent were added. First signals, read while building them:

- GA4, last 8 days: 55 `exception` events over 24 page / browser rows, most on
  Safari on a phone (`/search` 9, `/dashboard` 6, `/` 4, `/practice/quiz` 4,
  `/wiki` 4). No messages: `description` and `fatal` aren't custom dimensions yet.
- Route sweep, seed `2026-12-13`, 3 vault pages per kind: 86 page loads, all clean
  in Chromium. The 404 check was confirmed to fire on `/nope`. The GA4 errors are
  nearly all Safari, which the sweep doesn't run: the first agent run starts there.
