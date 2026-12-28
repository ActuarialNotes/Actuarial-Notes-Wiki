# Stickers

The sticker book replaced the daily quests on 2026-12-06 (roadmap X17). A quest was a
board of three goals a day, each paid when it was collected; it took most of the
profile and asked for a Collect every day. A sticker is earned once, for good, by
something done anywhere in the app, and kept in a book.

## What a reader sees

- **Where it happens:** a pill drops in at the top of the screen with the sticker
  slapped onto it and its name, *Sticker unlocked*, for about four seconds
  (`components/stickers/StickerToast.tsx`, mounted once in `App`). Several unlocked at
  once come one after another. Tapping it opens the sticker's popup over the page the reader is on.
- **On You:** one row, *Stickers*, led by the sticker unlocked last and saying how many
  of the book are unlocked (`pages/You.tsx`).
- **The book**, `/you/stickers` (`pages/Stickers.tsx`): every sticker the reader can earn,
  grouped by where it is earned, the unlocked ones in colour and set at a small tilt of their own, the
  rest as dashed outlines. A sticker opens in a popup: what earns it, and either how far
  the reader is (a bar, for a target above one) or the day it was unlocked.
  `?sticker=<id>` opens one.

A sticker is drawn by `components/stickers/Sticker.tsx`: an icon on a coloured shape
(circle, square, shield, burst, flower) with a white die-cut edge. Colour is the point
of a sticker, the way it is of a Gem Shop character, so the book is the one place
outside the shop where hues other than the answer colours and the exam accent appear.

A sticker earned in a feature that isn't open to the reader (`needs` in `data/stickers.ts`:
the games, classes, tools, projects) is left out of the book and its count until the
feature opens, unless they already hold it (`openStickers`, `hooks/useOpenStickers.ts`).

## The parts

| Part | What it is |
|---|---|
| `data/stickers.ts` | The stickers as data: id, name, how it is earned, section, the count it is earned against and its target, icon, shape, hue. Ids are stored, so never rename one. |
| `lib/stickers.ts` | The engine, pure and tested: which counts a moment adds to (`stickerProgressFor`), adding and unlocking (`applyStickerProgress`), joining two records (`mergeStickers`), the book as drawn (`stickerBook`). |
| `lib/stickerStore.ts` | Where the record is kept, and the announcement (`STICKER_UNLOCKED_EVENT`). `noteSticker` / `noteStickers` / `noteStickerEvent` never throw. |
| `components/stickers/StickerSync.tsx` | Points the store at the account or the visitor on sign-in and sign-out. |
| `hooks/useStickers.ts` | The record, kept current. |

## Where the counts come from

A record is a set of running counts and the day each sticker was unlocked. Most moments
are ones the app already reports to analytics, so `track` in `lib/analytics.ts` hands
every event to `noteStickerEvent` before it decides whether to send it to GA4: a
sticker is counted whether or not the visit is measured, and whether or not the reader
switched analytics off. `stickerProgressFor` reads:

| Event | Adds to |
|---|---|
| `quiz_completed` | `quizzes`; `perfect` (3 or more questions, all right); `practice_exams` (a Practice Exam); `night` (10 pm–4 am) or `early` (4–7 am) |
| `content_view` | `pages` (a concept) or `pdfs` (a document in the PDF reader) |
| `search`, `daily_goal_met`, `battle_started`, `craft_medal_won`, `podcast_complete`, `class_complete`, `project_started`, `sign_up` | one each |
| `streak_extended` | `streak`, the highest length reached (a peak count, never a sum) |
| `concept_retention`, `mistake_reviewed` | `revived`, `mistakes`, when the answer was right |
| `craft_combined` | `connections`, when a new one was found |

The rest are noted where they happen: the quiz store adds a finished quiz's right
answers, hard right answers, concepts brought to Level 3 and cards collected
(`awardXpAndStickers` in `stores/quizStore.ts`, which skips a guest quiz carried onto
an account on sign-in, already counted when it was played); a tool's page counts
`tools` when it opens (`ToolPage` in `pages/Tools.tsx`); the Gem Shop counts `shop` on a purchase.

To add a sticker on an existing count, add a row to `data/stickers.ts`. To count
something new, add the counter to `StickerCounter`, then either read its analytics
event in `stickerProgressFor` or call `noteSticker` where it happens.

## Where it is kept

A visitor's record is in the browser under `actuarial_stickers`; an account's under
`actuarial_stickers:<user id>` and in `user_metadata.stickers`. On sign-in the
visitor's record and the account's are joined (each count at its higher value, each
sticker on its earlier day) and the visitor's is cleared, so what was earned before
signing in is kept. Every change after that is written to the account a few seconds
later. No table, no migration.

## What it doesn't do

- **Stickers pay no gems.** The quests paid about 200 of the 250 gems of a day of
  study, so the Gem Shop now takes about eight times longer to collect than
  `gem-economy.md` paced it. Where the gems come from instead is decision D42.
  `claim_quest_gems`, `quest_gem_rewards` and `user_quests` are still in the
  database, unused.
- **Nothing is taken away.** A sticker is never locked again, and no count goes down.
