# The gem economy

How gems are earned and spent, how fast, and what enforces it. Decided 2026-11-30
after a review of the earn rate against the Gem Shop's prices.

## The rule of thumb

The Gem Shop should take **about one exam's study** to collect: three to four months
of daily study for someone doing the default 25-minute session. An item arrives every
few days along the way, so no stretch of the study period has nothing new to buy.
After the shop is collected, gems still buy **streak freezes**.

## Earning

| Source | Gems | Paid by |
|---|---|---|
| A quiz's answers | 10 per point of credit: a right 1-point answer is 10, Partial on a 2.5-point written part is 13 | `award_session_gems(session_id)` |
| A daily quest | 80 to 240 (`data/quests.ts`) | `claim_quest_gems(day, ids)` |
| Today's Study Plan (Pro) | The exam's quiz gems from the last 24 hours, paid again | `claim_plan_bonus(day, exam)` |

Answers pay by **points of credit**, `questionCredit × questionPoints`, so a
self-graded written part earns what a multiple-choice question earns for the same
time. A question counts for at most 10 points and a quiz pays at most 1,000.

The core quest ("Answer N correctly") is drawn from the targets today's session can
reach: about three in four of its questions, never below 2 (`coreTargetCap` in
`lib/gemEconomy.ts`). A 4-question Exam P session gets *Warm-Up* (3) or *First
Steps* (2); a 2-question Exam 5 session always gets *First Steps*.

### A typical day

The default 25-minute session at Exam P's pace (6 minutes a question) is about 4
questions. At 65% that is about 30 gems from answers. The core quest pays 80–100,
and one special quest usually clears (140–200). **About 250 gems on a day of
study.** Quests are most of it, which is why the shop counts a goal in days, not
right answers.

## Spending

| Item | Price | Count |
|---|---|---|
| Fox, Koala, Frog | Free | 3 |
| Common animal: Bear, Penguin, Rabbit, Cat | 400 | 4 |
| Rare animal: Owl, Wolf, Octopus, Raccoon, Panda | 800 | 5 |
| Mythical: Dragon, Unicorn, Phoenix, once every real animal is owned | 3,000 | 3 |
| Basic skin (a colour morph) | 150 | 12 |
| Rare skin (a subspecies or another species) | 400 | 12 |
| Item (hat, glasses or necklace), common | 150 | 6 |
| Item, rare | 400 | 7 |
| Item, mythic: Crown, Gold Medal | 1,200 | 2 |
| Custom banner | 1,000 | 1 |
| Streak freeze (at most 2 held) | 500 | any |

A new animal costs more than a new colour of one already owned, and an item, worn by
whichever animal the reader wears, is priced as a skin is. Every real animal has a
basic and a rare skin; a skin is sold once its character is owned.

Everything once: about **28,300 gems**.

### When things arrive, at 250 gems a day

| Day | |
|---|---|
| 1 | A basic skin for a free character |
| 2 | The first new animal |
| ~22 | Every real animal: the mythical shelf opens |
| ~58 | All three mythical animals |
| ~89 | Every skin and the banner |
| ~113 | Everything, the items included |

Exams with written answers (Exams 5 to 9) earn less a day, since a session is 2–3
questions and a written answer rarely earns full credit. Points-based answers and
the session-sized core quest close most of that gap, not all of it.

## What enforces it

`supabase/migrations/20261130_gem_economy.sql`:

- **Prices** live in `gem_prices`, with what each item requires. `purchase_item(id)`
  charges the table's price, never one the browser sends. The old
  `purchase_cosmetic(id, price)` now ignores its price.
- **Every payment** is a row in `gem_awards`, unique by reason and what it paid
  for, so a quiz, a day's quest or a day's plan bonus is paid once. The browser can
  read its own rows and write none.
- `award_gems(amount)` is the service role's only. The browser can no longer pay
  itself.
- All balances were multiplied by 10 when the scale changed.

**What is still trusted:** `question_responses` is written by the browser, so a
quiz's gems are as honest as its recorded answers. A forged quiz pays at most 1,000
gems, and quests at most six payments in 24 hours. Banners in `user_banners` are
still written by the browser (the awards are checked client-side).

The app keeps its own copy of the prices and rewards so it can print them. The
copies are held together by `quiz/src/lib/gemEconomy.test.ts`, and the SQL is
tested by `supabase/tests/gem_economy.sql` (`supabase/tests/run.sh gem_economy`).

## Changing a price

Change it in `lib/characters.ts`, `lib/cosmetics.ts`, `lib/accessories.ts` or
`lib/banners.ts`, **and** in
a new migration that updates `gem_prices`. The test fails until both agree. A quest
reward is the same: `data/quests.ts` and `quest_gem_rewards`.
