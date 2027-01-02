---
title: Measure the app’s speed
when: monthly 10
runs: here
order: 4
---

1. In `quiz/`: `npm run build`, then `npm run size`. Compare first paint with roadmap §7.
2. Load `/`, `/dashboard`, one exam page and one question on a phone-sized screen with a slowed processor
   and network, three times each, and keep the median.
3. First paint up by more than a tenth: find the import that did it and fix it (CLAUDE.md, *Keep the first
   paint small*).

**Done when** the figures are in the report beside last month's.
