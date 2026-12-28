---
paths:
  - "quiz/src/pages/{You,League,Stickers,Settings,GemShop}.tsx"
  - "quiz/src/components/{you,stickers}/**"
  - "quiz/src/components/nav/ProfileButton.tsx"
  - "quiz/src/components/{StreakCompleteOverlay,RewardsOverlay}.tsx"
  - "quiz/src/lib/{you,streak,xp,sticker,gem,league,planBonus}*"
  - "quiz/src/hooks/{useStreak,useXp,useGem,useLeague,useStickers}*"
  - "quiz/src/data/stickers.ts"
  - "supabase/tests/gem_economy.sql"
  - "quiz/e2e/you.spec.ts"
---

# You, streaks, XP, stickers, gems and leagues

- **Phase H, You, is built** (§7b and §8; style guide §13.9): three
  pages. The profile, `/you` (`pages/You.tsx`): the reader's character,
  name, Pro tag and level, the streak and gems, a Today card with the daily goal, and rows to
  Stickers, League, Settings, Store and Help. The sticker book, `/you/stickers` (`pages/Stickers.tsx`,
  `docs/stickers.md`). The league,
  `/you/league` (`pages/League.tsx`): one exam's table for the week, the reader's row filled,
  lines labelled Promoted and Relegated, the days left, Leave at the foot, and for a reader not
  in it the way to join. Settings, `/settings` (`pages/Settings.tsx`): one screen in five groups
  (Studying, Your path, App, Account, Your data) with every value on its row, each row edited in place or in
  a popup (`components/you/SettingsSheets.tsx`), then Sign out and Delete account as plain red
  text; it holds no quiz settings (R3). `lib/you.ts` is what each row says and the league's table
  (`leagueTable`); `components/you/rows.tsx` the shared row, group, switch and top row. A visitor
  keeps what the browser keeps (level, streak, goal, stickers; theme, sound, session length) and is
  asked to sign in for the rest. It replaced the level badge's popup, the old sidebar's theme and
  sound buttons and its account menu; the ways in are the profile button on a phone, which opens
  the **account menu** (`components/nav/ProfileButton.tsx`: You, or Sign in for a visitor, then
  Settings, Community (for the accounts that have it), the Store, About, Send feedback, Light / Dark
  and Sign out, each row led by the icon the app draws for it elsewhere; 2026-12-02, replacing the Sign in pill beside it),
  and the foot of the rail on a wide screen. Below `lg` the three screens have no place bar and no top row but
  their own (`isYouRoute`). The flows are `e2e/you.spec.ts`.

- `docs/leagues.md` — the opt-in weekly XP leagues (roadmap P4.1): the tier ladder and
  promotion/relegation math, the lazy Monday-UTC rollover, and the privacy model
  (snapshot-on-join / delete-on-leave, RPC-only board reads).

- `streak.ts` / `streakStore.ts` — daily-streak engine (roadmap P1.1). `streak.ts` is the
  pure, tested core (timezone-correct day boundaries + freeze/repair mechanics);
  `streakStore.ts` persists it to the `user_streaks` table (signed-in) or localStorage
  (guests) and is called from `quizStore` on quiz completion — but only when the quiz
  had **at least one correct answer** (an all-wrong quiz no longer banks the day). Each
  record `settleStreak`s a day-keyed celebration marker (grown or not) and fires
  `STREAK_CELEBRATION_EVENT`; `components/StreakCompleteOverlay.tsx` reads that on /review
  to show the new count and the week when today's streak grew, then resolves so
  `RewardsOverlay` follows (sequenced by `AfterQuizPopups` in `pages/Review.tsx`; style guide §13.6).
  Also surfaced via `hooks/useStreak.ts` on You and in the Gem Shop. Gated by
  `STREAK_ENABLED`.

- `xp.ts` / `xpStore.ts` — daily goal + XP engine (roadmap P1.2). `xp.ts` is the
  pure, tested core: per-answer XP weighted toward hard + decaying (revived) concepts,
  a level curve, and the configurable daily-goal presets (`DAILY_GOALS`). `xpStore.ts`
  persists `XpState` to the `user_xp` table (signed-in) or localStorage (guests) and is
  called from `quizStore` on quiz completion (`recordXp`). Surfaced via `hooks/useXp.ts`
  + the profile, `/you` (the level with its bar, and the daily goal on its Today card, which
  opens `GoalSheet`, the goal presets). Gated by `XP_ENABLED`.

- `stickers.ts` / `stickerStore.ts` — **stickers** (`docs/stickers.md`), which replaced the
  daily quests on 2026-12-06: a sticker is unlocked once, for good, when one of the reader's
  running counts reaches its target. The book is `data/stickers.ts`; `stickers.ts` is the pure,
  tested engine (`stickerProgressFor` reads an analytics event for the counts it adds to,
  `applyStickerProgress`, `mergeStickers`, `stickerBook`); `stickerStore.ts` keeps the record
  (browser, and `user_metadata.stickers` for an account, joined on sign-in by
  `components/stickers/StickerSync.tsx`) and announces unlocks (`STICKER_UNLOCKED_EVENT` →
  `components/stickers/StickerToast.tsx`). **`track` in `lib/analytics.ts` hands every event to
  `noteStickerEvent`** before its GA4 gate, so a moment the app already reports counts without
  more wiring; the quiz store notes right answers, hard ones, Level 3 and cards collected, and a
  tool's page and the Gem Shop note their own. Stickers pay no gems (roadmap D42). Drawn by
  `components/stickers/Sticker.tsx`; the book is `/you/stickers`, one row on You. Gated by
  `STICKERS_ENABLED`. `RewardsOverlay` (on /review) is now the quiz's gems and Today's Study Plan
  bonus only.

- `gemEconomy.ts` — **the gem economy** (`docs/gem-economy.md`): a quiz pays 10 gems a point of
  credit (`sessionGems`, credit × points, a question at most 10 points, a quiz at most 1,000),
  a goal is counted in the
  reader's own days of study (`gemPace`, `daysAway`, `hooks/useGemPace.ts`), and a streak freeze
  is the one thing bought again. **The database pays and charges**
  (`supabase/migrations/20261130_gem_economy.sql`): prices in `gem_prices` (`purchase_item`),
  every payment a once-only row of `gem_awards` (`award_session_gems`, `claim_plan_bonus`; the
  quests' `claim_quest_gems` is unused since they were removed), `buy_streak_freeze`, and
  `award_gems` taken from the browser. The shop's prices are kept in both places; `gemEconomy.test.ts` holds them
  together and `supabase/tests/gem_economy.sql` tests the SQL. Change a price in both.

- `leagues.ts` / `leagueStore.ts` — weekly XP leagues (roadmap P4.1), the opt-in social
  layer. Leagues are **per-exam** (keyed by the exam_progress key: `P`/`FM`/`MAS-I`).
  `leagues.ts` is the pure, tested core: the Bronze→Diamond tier ladder, the
  promotion/demotion zone formulas (duplicated in the SQL rollover — see
  `docs/leagues.md`), and the Monday-UTC week clock. Unlike the other gamification
  stores, `leagueStore.ts` has no localStorage side: leagues are signed-in only and all
  state lives behind SECURITY DEFINER RPCs (`join_league`, `leave_league`,
  `record_league_xp`, `get_league_board` — each takes the exam — in
  `supabase/migrations/20260710_leagues.sql`) because a leaderboard is cross-user — the
  client can never write its own weekly XP or read the raw member table. `recordLeagueXp`
  is fired alongside `recordXp` from `quizStore` on quiz completion, credited to the
  quiz's exam. Surfaced as the profile's **League**
  row (the tier and rank, or Join) and the league's own screen, `/you/league`
  (`pages/League.tsx`: the week's table with its Promoted and Relegated lines, the exam switched
  in place, joining and leaving). `hooks/useLeague.ts` is `useLeague(exam)`. Gated by `LEAGUES_ENABLED`.
