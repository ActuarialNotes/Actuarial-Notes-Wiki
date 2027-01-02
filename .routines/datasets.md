---
title: Update the published data
when: monthly 22
runs: here
order: 3
---

After the month's US and Canadian price indexes are out.

1. `python3 scripts/dataset_extract.py` reads each publisher's own file. The diff is the new edition.
2. Look at the diff: new months added at the end, and old values changed only where the publisher revised
   them. A changed shape is a parser to fix, never a number to type.
3. In `quiz/`: the tools' tests (`npx vitest run src/lib/tools`), then `npm run tools:bundle`.

**Done when** each dataset holds its publisher's newest edition, or the report says why not.
