---
title: Refresh the community events
when: weekly Fri
runs: here
order: 4
---

1. Follow *Keeping it current* in `docs/community.md`: re-read the organisers' pages, add new meetings
   to `quiz/src/data/communityEvents.ts` with `source` and `checked`, and prune what has passed.
2. Look again at each event in the next six weeks. Venues and dates move.
3. In `quiz/`: `npx vitest run src/data/communityContent.test.ts`.

**Done when** the next six weeks of events were read on their own pages this week.
