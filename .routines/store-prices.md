---
title: Re-read the Store’s prices
when: quarterly 01-20
runs: session
order: 4
---

1. Every offer in `quiz/src/data/storeCatalog.ts`, oldest `checked` first: open the seller's page and move
   the price and its date together (`docs/store.md`, *The rules*). A page that can't be read keeps its old
   date.
2. Products that are gone, new editions, and passes sold for a sitting that is over.
3. `REVIEWS_CHECKED` in `storeReviews.ts`, and the links in `examSpreadsheets.ts`.
4. In `quiz/`: `npx vitest run src/data/storeCatalog.test.ts src/data/storeReviews.test.ts`.

**Done when** a pull request is open and every offer was read this quarter, or is listed as unreadable.
