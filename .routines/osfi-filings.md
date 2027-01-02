---
title: Bring in OSFI’s new quarter
when: quarterly 02-28
runs: here
order: 3
---

1. `python3 scripts/osfi_extract.py periods`, against the folders in `.osfi/`.
2. A new quarter, or an old one with a changed row count: `extract` it, then the exports
   (`docs/osfi-pc-data.md` §3.1). Look also at the quarter before, where late refilings land.
3. Read the checks it writes. A total that doesn't add up is reported, never corrected.
4. In `quiz/`: the tools' tests, then `npm run tools:bundle`.

**Done when** the newest quarter on the portal is in the tools. Not posted yet: record `blocked`, and it
comes back in a week.
