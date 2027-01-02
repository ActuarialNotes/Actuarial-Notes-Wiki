---
title: Check the Assumptions Bank’s editions
when: quarterly 01-25
runs: here
order: 4
---

1. For each page in `Assumptions/`, open the publisher's page for its `Source` and look for a newer
   edition.
2. A newer one is a new page, transcribed with its own effective date. The old page gets `superseded_by`
   and stays (`docs/assumptions-bank.md`).
3. `python3 scripts/assumption_lint.py`, then `npm run tools:bundle` in `quiz/`.

**Done when** each set is the publisher's current edition or points to the one that is.
