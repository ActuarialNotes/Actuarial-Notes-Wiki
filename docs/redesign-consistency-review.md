# Redesign consistency review

_Written 2026-11-24, after Phases A to E and G to I of `docs/redesign-spec.md` were built
(roadmap X11; Phase F, the navigation, was built later the same day, and §4.1 and §4.5 are
struck). The app was run and every main screen and popup looked at on a phone in the
dark theme, signed out, and held to the spec's §2 and `docs/style-guide.md` §13. This is the
backlog of what still disagrees with them. The feedback after an answer and the results
screen were not reached in that pass and are not covered._

The redesigned screens hold to the spec: Today, the question screen, the exam and concept
pages, Practice, search, You, League, Settings, Apply, the Tools list and the exam switcher.
What disagrees is what they open, what sits beside them, and the screens not yet rebuilt.

Each item names the rule it breaks:

| Rule | Where |
|---|---|
| **Ground** | No filled card surfaces; a card is an outline (§2.1, style guide §13.1) |
| **One text colour** | Hierarchy is size and weight, never grey text (§2.1) |
| **Hue** | Green, red, amber and grey for answers only; the exam's colour on its logo only (§2.1) |
| **13px** | Nothing under 13px (§2.3) |
| **One filled button** | One main action a screen (§2.4) |
| **Popup** | Black, a 1.5px edge, no blur (§2.3, R14) |
| **Levels** | Neutral squares, never the green ladder (§2.2, R13) |

---

## 1. Done: the info popups (2026-11-24)

`InfoSheet` and everything built from it now draws the redesign's popup: Question info, the
question bank's info, Quiz settings, the keyboard shortcuts, Learning Progress, Fact Check,
and the exam page's Dates and fees (which was its own hand-made sheet and is an `InfoSheet`
now). The banner's tint, the exam-coloured figures, the blur and the filled rows are gone;
`GroupedList` is an outline with hairlines; the sitting's banner, ruler and markers are in
the text and line colours; Learning Progress shows the level as a `LevelSquare` and its dots
in the answer colours. Style guide §7.2c and §13.5 describe it.

Left open by that pass:

- **Fact Check's verdict colours.** The verdict tile, the severity pills and the tinted
  section tiles still use `lib/factCheckTone.ts` (green, amber, red). Under the spec green
  means a correct answer. A decision for the maintainer: keep the palette as the one
  exception, or draw verdicts in the text colour with their icon and word.
- **Learning Progress's graph** (`ui/LearningProgressGraph.tsx`) still draws its level line
  in its own colours.
- **The Store's registration sheet** shares `SittingTimeline`, so its banner is outlined
  while the sheet around it is still filled.

## 2. Old pieces inside redesigned screens

Highest priority: the reader moves from black outline to grey fill in one tap.

| # | Opened from | What | Breaks |
|---|---|---|---|
| ~~2.1~~ | ~~Starting a quiz~~ | Done 2026-11-29: **New concepts** (`components/PreQuizConcepts.tsx`) is on the ground, the concepts one outlined list with an empty level square and a chevron a row (ringed for today's study plan), the question screen's ✕ to leave, and Start Quiz the one filled button at the foot | |
| ~~2.2~~ | ~~Practice~~ | Done before 2026-12-14: the **Games** row (`landing/QuizGamesPanel.tsx`) has no fill, gradient or grey caption | |
| ~~2.3~~ | ~~Concept page → more~~ | Done 2026-11-29: `ConceptActionMenu` is drawn in the popup's shape (the ground, a 1.5px edge in the text colour, 22px corners), its rows 48px, 17px semibold, 20px icons, parted by hairlines; the level is a `LevelSquare`, Fact Check's verdict and Start Quiz's count are plain text at the row's end, and an added card shows the `CheckMark` with a **View** link. The same rows in the concept page, the reader and a standalone page | |
| ~~2.4~~ | ~~Concept page~~ | Done 2026-11-29: every generated figure redrawn in black and white on the ground, an outlined card, no hue (`docs/image-refresh-plan.md`) | |
| ~~2.5~~ | ~~Quiz setup popup~~ | Done 2026-12-14: a chosen difficulty is a 2px edge and the `CheckMark` (`SetupSheet.tsx`), so Start is the popup's one filled button. The topics' `TickBox` stays: it is the redesign's checkbox | |
| ~~2.6~~ | ~~Results~~ | Done 2026-11-29: the popups after a quiz are the redesign's `Popup` with no hue: the level-up ceremony's traced cards, the streak's figure and week, one **Rewards** popup for quests and the plan bonus (`RewardsOverlay`, replacing `QuestCompleteOverlay` and `StudyPlanCompleteOverlay`) and the save prompt (style guide §13.6) | |
| ~~2.7~~ | ~~Every dropdown and ⋯ / + menu~~ | Done 2026-11-30: the fourteen menus still on the grey Ink panel (question filters, the sitting picker, the reader's viewing menu, the spreadsheet's rules, a tool's More, the Projects file menus, Concept Craft's and Workflows' + menus, the workflow ⋯ menus, and the flag-gated Research menus) draw the concept More menu's shape, now `INK_MENU` / `inkMenuItem` in `ui/ink.ts` (style guide §7.0) | |
| ~~2.8~~ | ~~Every hand-made dialog~~ | Done 2026-11-30: the overlays still drawn as a grey card with a heavy shadow, a blurred page behind and grey rows inside are the redesign's popup (the ground, a 1.5px edge in the text colour, 22px corners, the page dimmed with no blur), their rows outlined lists and one filled button: choosing a concept's study guide, a concept's questions, Report an issue, Grade your answer, Incomplete parts, the sign-in prompt, the Pro celebration, the character picker, Contact, Dashboard help, the Projects dialog, a tool's value sheet (its keypad keys outlined) and *From another tool*, and the Store's product and compare sheets. Most are built on `Popup`; the value sheet, the Store's two sheets and a concept's questions keep their own shell in the same shape (an exam accent, a fixed header and foot, an Info dialog that owns Escape). `ConceptDetailModal` and `ConceptSelectorPopup`, which nothing opened, are deleted. The flag-gated Research dialogs are left as they are | |

## 3. Screens still in the old system

| # | Screen | What | Breaks |
|---|---|---|---|
| ~~3.1~~ | ~~**Study Guides home**~~ | Done 2026-11-29: `ListPanel` itself is an outline on the ground in the text colour, so every list drawn with it changed (the Store's and Games' too). The exam in focus and Your exams share one card, the date is bold rather than blue, the guide and Resources rows carry a 22px icon, Credentials is a 15px heading | |
| ~~3.2~~ | ~~**Resources** and a resource page~~ | Done 2026-11-29: the shelf is one outlined list, a reading's facts one line of text; the header is Study Guides' scope switch; an edition's Added and Dropped wear the answer green and red (the maintainer's decision: a syllabus change reads like an answer's); a resource page opens on the reader's top row (back, More), *Read PDF* / *Get a copy* is its one filled button and Fact Check is a row of More, the same on the page and in the reader. Left: `ResourceMetaCard` (an exam's Source Material shelf, Fact Check's Checked against), and the edition dropdown's chosen state is solid (§4.3) | |
| ~~3.3~~ | ~~**Store**~~ | Done 2026-12-14: every card an outlined tile on the ground (no shadow, no hover lift, no exam wash behind the picture), a registration an outlined row with no perforation, no green Free sticker (the price says Free), the aisle pills and filters Ink chips without icons, the headings plain text at 20px, Compare outlined, the kit's cards outlined with every word in the text colour at 13px or more, and Register the one filled button (`Button` `main`) | |
| ~~3.4~~ | ~~**Gem Shop**~~ | Done before 2026-12-14: `OUTLINE_CARD`, `Popup`, `Notice`, no fills or hues | |
| ~~3.5~~ | ~~**Upgrade**~~ | Done 2026-11-25: outlined cards on the ground, `CheckMark` in the text colour, the benefit pictures redrawn in outlines, a back arrow for a top row and one filled button, Get Pro, fixed to the foot with no place bar under it | |
| ~~3.6~~ | ~~**A tool's page**~~ | Done 2026-12-14: input groups, Takes from / Gives to, grids, the chain strip, factor selection and the embedded `ToolCard` are outlines in the text colour, nothing under 13px, warnings without amber. Left: the exam's colour on a tool's sheets (§6) | |
| ~~3.7~~ | ~~**Data Sources**, **Workflows**~~ | Done 2026-12-14: the catalogue, a publisher's page, an item's detail, the library, board cards and panels are outlines with one filled button; the publisher monogram and the step kinds lost their hues; Following, In My Library and Copied draw the `CheckMark` | |
| ~~3.8~~ | ~~**Projects' views**~~ | Done 2026-12-14: workspace, runtime panels, report, submit, results and the top bar are outlines on the ground, no blur, nothing under 13px; a run's or a check's verdict uses the answer tokens. Left: `BriefTile`'s exam colour (§6) | |
| ~~3.9~~ | ~~**Community**~~ | Done 2026-11-30: redesigned as three tabs (Events, Groups, Posts) on the ground, outlined lists and popups with one filled button, no topic hues, the gradient hero and the Live dot gone (`docs/community.md`, "The screen") | |
| ~~3.10~~ | ~~**Sign in**~~ | Done before 2026-12-14: `pages/Auth.tsx` is on `GROUND` with `Notice` | |
| 3.11 | **Quiz Battle**, **Concept Craft** | Their own look by design (player colours, a dark board) | A decision, not a fix |

## 4. Patterns that disagree across screens

- ~~**4.1 The top row.**~~ Settled with Phase F (2026-11-24): a place's top row on a phone is
  the exam showing and the profile button (Today, Practice, and the app's own row on Apply,
  Projects and Games); Learn keeps its search bar and carries the profile button on
  its line; a screen under a place opens on a back arrow and a title; You's screens on a
  cross or a back arrow. The wordmark row and the hamburger are gone.
- **4.2 Search.** R18 says one search. Learn, Tools, the Store and Data Sources each keep a
  bar of their own, styled differently from Practice's outlined row. Spec §10 question 8.
- **4.3 The chosen state.** Five treatments: a 2px outline with `CheckMark` (the switcher,
  style guide §13.4); a solid pill (tabs, filters); solid tiles (the setup popup's
  difficulty); solid in the exam's colour (tools); a segmented switch (Theme). Pick one for
  a choice among options and one for a tab.
- **4.4 Back.** "‹ Exam P-1" as text; a small grey "‹ All resources" and "‹ Store"; a chevron
  beside a title; Battle's filled square button.
- ~~**4.5 Names.**~~ Done with Phase F: the navigation reads Today, Learn, Practice, Apply.
- **4.6 Small text.** 131 uses of text under 13px remain (2026-12-14, down from about 750),
  nearly all in Quiz Battle, Concept Craft (§3.11), the flag-gated Research timeline and the
  parked onboarding tour.
- ~~**4.7 The check mark.**~~ Done 2026-12-14: `CheckMark` defaults to the text colour
  (`CHECK_COLOR`); a surface marking an answer passes `ANSWER_TEXT.correct`.
- ~~**4.8 Notices.**~~ Done 2026-12-07: the registration notice (an amber fill, grey text and
  underlined links), the Beta strip (an amber band at 11px), the league result and the sign-in,
  Gem Shop and submit errors (three different outlines, two in red) are one piece,
  `components/ui/Notice.tsx` (style guide §13.11).

## 5. Suggested order

1. ~~§2.1~~ and §2.2: the pre-quiz list (done) and the Games row.
2. ~~§3.1 and §3.2: Study Guides home and Resources.~~ Done 2026-11-29.
3. The decisions: Fact Check's colours (§1), a tool's chosen value (§3.6), the concept
   figures (§2.4), one chosen state (§4.3).
4. ~~Phase F, with §4.1 and §4.5.~~ Built 2026-11-24. §4.2 and §4.4 are still open.
5. §3.3 to §3.5, then the rest of §3.

## 6. The second sweep (2026-12-14)

A search of the code for the old look (fills, grey text, text under 13px, shadows, blur,
raw hues, lucide's tick) found these, none of them listed above. All are done:

- **Callouts** (`MarkdownCallout.tsx`): *The idea* was violet; info, tip, important, answer,
  warning, danger and summary hung off a coloured rule; the FAQ question was a grey card.
  Every kind is now an outline in the text colour, its icon telling the kinds apart.
- **The toast** (`Toast.tsx`): a green pill with a shadow and lucide's tick, now an outline
  with the `CheckMark`.
- **Question tags** (`TopicBadge.tsx`): difficulty in green, yellow and red on Grade your
  answers; now one outlined pill for every tag.
- **A concept's question list** (`QuestionSearchRow`, `QuestionAttemptBadge`): tinted chips,
  red difficulty dots and a green row; now outlines, the marks in the answer tokens.
- **Help → Guide to Today** (`DashboardGuideModal`, `DashboardGuideSlides`): described the old
  Dashboard. Rewritten (How It Works, Concept Levels, Today's Session, Today's Study Plan,
  Syllabus) and redrawn; Projected Readiness and `HeatmapInfoPanel.tsx` removed.
- **The PDF reader's chrome, the podcast player, the Tutor, the credential route and map,
  Upgrade's ticks and benefit pictures, the spreadsheet keypad, `ResourceMetaCard`**: fills,
  grey text, small text and exam colour removed.
- **Shadows and blur**: the Return to quiz and battle queue pills, the sticker toast, the menu
  panel (`INK_MENU`), the floating search bar and its backdrop, math focus, the grading screen.

Left for the maintainer (each a decision, not a fix): Quiz Battle and Concept Craft's own look
(§3.11); the quiz timer's amber and red, now Partial's and Incorrect's colours; the exam's
colour on Projects' brief tiles and a tool's sheets, which the spec keeps for the logo; and
the Store's drawn book covers (`ProductArt.tsx`, gradient shading).

## 7. The cover look's sweep (2026-12-29)

Every screen was held to style guide §13.1 and §14.7 after the cover look went app-wide. Done:

- **Outlines that should be filled cards:** Notifications, Resume (its fields are shaded boxes
  and its foot fits a phone), Jobs (the sheet's edge and the globe's controls), a project's
  brief (a white memo on the one ground), Community's *Where are you?* card, the Store's kit
  cost (it was solid black).
- **Rows with no card:** About, the Quiz screen, Search, Tools, an exam's page; Add an exam, its
  region step, Browse all exams, Past papers, a sprint's rows, and the Help, Sound and Daily email
  popups.
- **Switches between choices** have the line colour's outline (Theme's was the text colour's).
- **An exam has one name:** the Capstone is ACIA Capstone Exam and a DISC is DISC-DA wherever a
  syllabus names it (`parseExamMetadata`), never its bank label.
- **Menus** take a sheet's 1px edge in the line colour (`INK_MENU`).
- **The exam switcher's** Add an exam and Browse all exams are solid outlines: a dashed edge
  means a locked Pro feature.
- **Covers** on the Store and Tools on a phone; the Store's Register is in the held foot.
- **A tool's page** is one filled card. **Settings'** rows have icon tiles.
- **One card radius:** `FILLED_CARD` is 22px, as `OUTLINE_CARD`.
- **Decided:** a formula sheet and a tool's page are ground, not paper. Fact Check keeps its
  colours.

**Jobs, 2027-01-02:** its tabs are solid in the pick, its postings and a posting's facts are filled
cards, and the globe stands for its cover (`docs/jobs.md`, *The cover look*). Its Filter, Your city,
Where to look and Head offices lists are still hand-made outlines with three search fields.

Left: Data Sources' cover; §4.3 and §4.4 above (Community's underlined tabs are part
of §4.3); the type sizes off the ramp (style guide §13.15); Quiz Battle and Concept Craft.
