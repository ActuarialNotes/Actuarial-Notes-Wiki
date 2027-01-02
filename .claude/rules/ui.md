---
paths:
  - "quiz/src/components/**/*.tsx"
  - "quiz/src/components/ui/*.ts"
  - "quiz/src/pages/**/*.tsx"
  - "quiz/src/index.css"
  - "quiz/tailwind*.ts"
  - "quiz/src/hooks/useConceptLevels.ts"
  - "quiz/src/hooks/usePagedList.ts"
  - "quiz/src/lib/answerState.ts"
  - "quiz/src/lib/coverArt.ts"
  - "quiz/src/lib/familyColor.ts"
  - "quiz/src/lib/flashcardFoil.ts"
  - "quiz/src/lib/levelSquare.ts"
  - "quiz/src/lib/menuPlacement.ts"
  - "quiz/src/lib/paging.ts"
  - "quiz/src/stores/practiceOverlay.ts"
---

# Components and visual design

- `docs/style-guide.md` — the app's **visual/interaction design system**: colour tokens &
  theming, the shallow type scale, the semantic state-colour map, spacing/radius/elevation,
  component & overlay patterns, motion, and a11y. Read before adding or restyling UI so new
  work stays consistent, minimalistic, and hierarchy-aware.

- `docs/visual-noise-review.md` — a **review backlog**: where the app explains itself in grey
  text instead of designing the fact, the five tests for whether a muted caption has earned
  its place, and the surface-by-surface list to work through. The Exam Readiness popup (§3.1)
  is done and is the worked example; the rest is not. Read alongside the style guide before
  adding a `text-xs text-muted-foreground` line under anything.

- `docs/design-review.md` — **the design review and the redesign in progress** (roadmap X11): the
  whole app held to the Laws of UX, 19 findings, and the proposal being built in five phases —
  four places in the order of the path (Today, Learn, Practice, Apply), one exam in focus, a next
  step at the end of every screen. Its §6 says which phases are built (Phase 0 is) and its §7 the
  maintainer's decisions. Read before changing navigation, the Dashboard, the answer feedback or
  the results screen. *Practice* is spelled with a c everywhere, noun and verb.

- `docs/redesign-spec.md` — **the redesign's build spec** (2026-11-23), the handoff for
  implementing it: the visual rules (black and white, one filled button a screen, green / red /
  amber / grey for answers only, levels as shaded squares), the decisions (the daily session is
  free and sized by time; Pro is the pacing, Analytics and the podcast), each designed screen —
  Today, the session's question, feedback, results and written part, the exam switcher, Learn's
  exam and concept pages, Practice and its one search, You (profile, league, Settings) and Apply
  (Projects, Tools, Workflows) — mapped to the code it replaces, and the build order (phases A–I,
  the navigation last). The screens are on a
  design canvas it links to. Where it differs from the design review, it wins (its §9). Read
  before building any of X11.

- **Phase A, the visual base, is built** (style guide §13): the
  `--ground` / `--level-*` / `--answer-*` tokens, `components/LevelSquare.tsx` (a concept's level
  as a neutral shaded square, `lib/levelSquare.ts`), `lib/answerState.ts` (green correct, red
  incorrect, amber partial, grey unanswered) with `components/AnswerDot.tsx`,
  `components/ui/OutlineCard.tsx` (cards and tiles: filled on the ground, outlined on paper),
  `components/ui/Popup.tsx`, and `Button`'s `edge` variant and `main` size.
  `pages/DesignBase.tsx` shows them at `/design/base` on the dev server only.

- **The cover look is the app's look** (roadmap X20, D64 answered 2026-12-29; style guide §13.1
  and §14.7). **Every screen is a grey ground with filled cards**, and a screen that is read is
  **paper**: white, outlined cards, put on with `.on-paper` on its root (a question and its
  feedback, a concept, a resource, the concept popup, the PDF reader; a concept page holding a
  credential path goes back to the ground, `[data-pathway]`). `OUTLINE_CARD`,
  `OUTLINE_TILE` and `ListPanel` draw `.surface-card`, which is filled on the ground and an
  outline on paper, so use them and never ask which screen you are on; the names are from when
  they were outlines. `bg-ground` inside a card is a grey well. Text is black (white in dark)
  everywhere. The pieces: `components/ui/Cover.tsx` (the art is `lib/coverArt.ts`),
  `components/nav/PlaceCover.tsx` (the short cover Practice, Learn's home and Apply open on: edge to
  edge on a phone, a card in the column on a wide screen; `useExamFamily()` gives a screen's root the exam in focus's colour),
  `lib/familyColor.ts` (`FAMILY`, `familyStyle(hue)`), `components/ui/IconTile.tsx` (solid on a
  place's card, soft on a row) and `components/ui/FilledCard.tsx` with
  `components/today/todayLook.ts` (Today's, the same surface). Workflows colours by practice
  area (`components/workflow/AreaTile.tsx`, behind `colour`). **The family colour is never a
  button's, never a level square's, and never on a screen that shows answers.**

- `docs/redesign-consistency-review.md` — **the redesign's consistency backlog** (2026-11-24):
  where the app still disagrees with the spec's visual rules now that every phase is built.
  Old pieces a redesigned screen opens, screens still in the old system, and patterns that differ
  between screens, each with the rule it breaks. Its §1 is done: every info popup (`InfoSheet`:
  Question info, the bank's info, Quiz settings, shortcuts, Learning Progress, Fact Check, Dates
  and fees) draws the redesign's popup, with outlined grouped lists and no exam colour. Read before
  restyling a screen, and strike an item there when it is fixed.

- `components/` — shared UI; `components/wiki/` (wiki UI), `components/ui/` (shadcn-style primitives),
  `components/workflow/` (Workflows' list of steps, Add a step and the library),
  `components/battle/` (Quiz
  Battle's screens — `deck/` the Deck, its one look, and the few shared pieces beside it
  (`OnlineBattle.tsx` the online sessions, `BattleActionBar.tsx`'s round result and reactions,
  `BattleResults.tsx`'s review row); their styles and Tailwind utilities are `battle.css`, in the
  lazy chunk), `components/craft/` (Concept Craft's board,
  deck and a connection's card), `components/tutor/` (the Tutor's character, its one-line bubble, the panel a part opens in and the
  practice card — `TutorHost.tsx` is the gate in the entry bundle, `TutorApp.tsx` the lazy
  rest), `components/research/` (flag-gated).
  `components/CheckMark.tsx` is **the** checkmark — a filled disc with the tick masked out
  of it, so the tick shows whatever the mark is sitting on. Everything that means *done* or
  *picked* draws it (completed plan rows, a levelled-up concept's card, a selected quiz
  topic), and `CompletionCornerBadge` is its corner form. Don't reach for lucide's `Check` / `CheckCircle2` for these: their tick is
  a drawn stroke, and the white-tick-on-green-disc it replaces is only invisible against one
  surface. See `docs/style-guide.md` §10.1.
  `components/ui/ink.ts` (with `ui/buttonVariants.ts`) is **Ink**, the one control style:
  nothing filled at rest, what is chosen goes solid in the *pick* (`bg-pick`, black/white
  everywhere: no button wears the exam's colour; only today's study plan does — the outline
  of a level square in the plan, the plan's share of the syllabus bar, the session's bar, the
  days studied, a plan concept's pill — through `tint`, the exam in focus's colour on every screen: `components/PlanTint.tsx`
  sets it on the root, `examAccentStyle` a page's own exam, and `useInTodaysPlan()` says what is in the plan), dropdowns a bold label and a chevron, the
  committing action the inverted solid. Reach for its helpers before styling a trigger, menu
  row, chip or header tool by hand. See `docs/style-guide.md` §7.0.
  `components/ConceptActionMenu.tsx` is **the** concept action menu — quiz, study guide, deck,
  learning progress, fact check — and the owner of the modals those rows open; every flashcard
  surface opens it whole, and a reading's title in the concept popup is still its trigger. **A
  concept's title is text** (`docs/redesign-spec.md` §7.2): on the concept page and in the popup
  the menu's rows are split between three controls in `components/learn/` — the reader's level
  as a button that opens Learning Progress (`ConceptLevelButton`), **more**
  (`ConceptMoreButton`, the same menu cut down with `rows="more"`: Add to Flashcards and Fact
  Check, under the surface's own Listen, figure and focus-mode rows) and the filled **Practice**
  at the foot (`PracticeButton`, `lib/practiceLaunch.ts`, the exam and count from `useConceptPractice` in `hooks/usePractice.ts`: **one exam's questions**,
  the page's exam, else the exam in focus, else the first that names the concept, since an answer
  counts toward the exam its question is filed under),
  which opens the concept's questions **over the page** (`components/practice/PracticeOverlay.tsx`,
  mounted once by `PracticeOverlayHost`, opened through `stores/practiceOverlay.ts`; the link's
  `/search?tab=questions&concept=…&exam=…` is still what a new tab gets): the reader ticks the ones to
  practise, or steps a count (3 to start, `PRACTICE_DEFAULT`) drawn at random (`practiceCount` / `drawIds` / `pickedIds` in `lib/oneSearch.ts`). **An exam's title is text too and opens no menu**: the exam page
  (`pages/wiki/WikiExam.tsx`) prints the syllabus bar in its header, holds **Practice** at its
  foot (`StickyFoot`: it opens the practice overlay over the page, on the opened objective's
  questions, else the exam's; `PracticeTarget` in `stores/practiceOverlay.ts`), and
  keeps Fact Check as a row at the end. A
  surface adds only rows about *itself* (a card's Study and Remove) through `leading` /
  `trailing`. The menu always portals to the body and is placed by `lib/menuPlacement.ts`, so
  no host's stacking context or viewport edge can clip it.
  `components/ui/StickyFoot.tsx` (a page) and `PopupFoot` in `components/ui/Popup.tsx` (a popup)
  are **the held foot**: a screen's one filled button kept at the bottom while the rest scrolls,
  above the place bar, publishing `--action-bar-height`. Use them rather than a hand-made
  `sticky bottom-0` bar. Where it goes and where it doesn't is `docs/style-guide.md` §13.12.
  `components/ExamRow.tsx` is **the** exam row — logo, name with its Beta / In Development
  tag, topic, a line of facts as plain text, and a chevron. The exam lists it was drawn in are
  gone (the exam switcher replaced them, `exam-focus.md` beside this file): Study Guides draws it once, for
  the exam in focus (exam date, "NN% of the syllabus"; no bar).
  It is a `ListRow` in a `ListPanel` (`components/ui/ListPanel.tsx`), the grouped list every
  "tap to go there" entry uses (Games on Practice; Your exams, Resources and the
  credentials on Study Guides).
  See `docs/style-guide.md` §7.2a.
  `components/ConceptTile.tsx` is **the** concept tile — a concept as a small static card, its
  foil edge its level (`lib/flashcardFoil.ts`), a padlock while uncollected, the green wash and
  tick when picked. Quiz Battle's draw and Concept Craft's deck
  draw it (levels read through `bestMasteryStates` in `lib/mastery.ts` — for the latter
  two via `hooks/useConceptLevels.ts`), so one concept is the same card in each. The craft deck
  passes `showLock={false}`: every card in hand can be played.

- `paging.ts` — a long list a page at a time: 24 items, then **Show more** (`hooks/usePagedList.ts`,
  `components/ShowMore.tsx`). The Resources shelf and question search use it (Data Sources'
  catalogue folds each of its groups itself); how far a list was opened is kept per list and filter choice in sessionStorage, so the
  scroll position the router restores on Back still lands on a card. Add it to any list that can
  run past a few screens rather than rendering it whole. Pure and tested.

- `menuPlacement.ts` — where a menu hangs off the control that opened it. Aligning with the
  trigger is only a preference: the viewport gets the last word, so a control near an edge has
  the menu shifted back inside, one with no room below has it opened upwards, and the height is
  cut to the room there is rather than spilling past the fold. Pure and tested; read by
  `components/ConceptActionMenu.tsx`, and by `components/MultiSelectDropdown.tsx` for its
  horizontal place (a filter at the end of a row on a phone).
