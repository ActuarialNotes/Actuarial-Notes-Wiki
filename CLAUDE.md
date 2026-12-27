# Actuarial Notes Wiki — Onboarding for Claude Code

Read this first, every session. It should save you a re-discovery pass through the repo.

## What this project is

A two-part product for people studying for actuarial exams (CAS/SOA):

The app is **four places**, in the order of the path a learner walks: **Today**
(`/dashboard`), **Learn** (`/wiki`), **Practice** (`/`) and **Apply** (`/apply`), a bar at the
bottom of a phone and a rail down the left of a wide screen, with **You** behind the profile
button (`components/nav/Places.tsx`, `lib/places.ts` below; `docs/redesign-spec.md` §8, Phase
F). There is no sidebar and no hamburger. What was **Cowork** — a second mode behind a
Study / Cowork pill until 2026-11-14 — is part of Apply: **Workflows** (`/workflows`, one of
its three cards) and **Data Sources** (`/data-sources`: one catalogue of
values, tables and documents, the row at the foot of Tools). Workflows is open only to approved accounts, and so (since 2026-12-19) are Tools and Data Sources (`TOOLS_APPROVED_EMAILS` in `lib/toolsAccess.ts`; anyone else is sent to Apply) and Projects (`lib/projectsAccess.ts`)
(`PREVIEW_APPROVED_EMAILS` in `lib/workflowsAccess.ts`) — see "Workflows and Data Sources" at the end of this file and
`docs/cowork.md`. "Study Mode" below means the study product (guides, quizzes, flashcards).

Across Study Mode floats the **Tutor** — the reader's own Gem Shop character, in the corner of
every page, walking an Exam 5 candidate through the exam, purely algorithmically (no model).
Preview, no approved account since 2026-12-15, so off for everyone (`lib/tutor/access.ts`); see "The Tutor" at the end of this file
and `docs/tutor.md`.

1. **Content vault** (repo root) — an Obsidian-style markdown wiki: exam syllabus pages
   (`Exam *.md` for an exam; `VEE-MS (SOA).md`, `DISC-DA (CAS).md`, `PC-M1 (CIA).md` — the code
   alone — for a requirement that isn't one), concept pages (`Concepts/*.md`), resource/timeline pages
   (`Resources/{Books,Regulation,Events,Benchmarks,Data}/*.md`), and a practice-question
   bank (`questions/<exam-id>/*.md`).
2. **Quiz app** (`quiz/`) — a React + Vite + TypeScript SPA that reads the markdown content
   at build time, renders the wiki, runs quizzes/flashcards (a concept's card is
   collected when it first reaches Level 1), tracks per-concept mastery, generates personalized study plans, and layers on
   gamification (gems, cosmetics, avatars, a Gem Shop), and a **Store** of the real
   products a candidate buys — registration, study materials, calculators, textbooks — each
   linked to the seller who sells it (`docs/store.md`). Backed by Supabase (auth, sync,
   payments). A **Research** tab (Canadian P&C research corpus + AI "Ask") is fully built
   but currently **disabled behind feature flags** — see "Feature flags & the Research tab".

The vault also reaches **Claude and ChatGPT** directly: the app deploys an MCP server
(`quiz/api/mcp.js`, `https://quiz.actuarialnotes.com/api/mcp`) that a reader adds as a custom
connector, backed by a build-time export of the whole vault and paired with an uploadable Agent
Skill — see "The AI connector" at the end of this file and `docs/ai-connector.md`.

Almost all day-to-day development work happens inside `quiz/`. The markdown content at
the repo root is the "database" the app is built on top of.

## Repo layout cheat sheet

```
Exam *.md, <code> (<body>).md, Concepts/*.md     — wiki content (Obsidian [[wiki-links]]). A syllabus
                                                    page is `Exam <code> (<body>).md` for an exam and
                                                    `<code> (<body>).md` for a requirement that isn't one
                                                    (a VEE, a DISC, a module, COP, ATPA): `isSyllabusPage`
                                                    in lib/wikiParser.ts, `is_syllabus_page` in
                                                    scripts/vault_links.py and verify_lib.py. Never glob
                                                    `Exam *.md` for them; the old names redirect
                                                    (`renamedSyllabusPage` in lib/wikiRoutes.ts)
.syllabus/<wiki id>/syllabus.json                 — a syllabus PDF, extracted (docs/syllabus-pipeline.md)
Resources/<folder>/*.md                           — resource pages: one real document each, written to
                                                    the standard in docs/resource-pages.md. Books/ holds
                                                    every page written before 2026-10-30 (papers, ASOPs,
                                                    guidelines too — never move one); a NEW page goes in
                                                    the folder its `Type` names: Books/ Papers/ Reports/
                                                    Standards/ Regulation/ Data/ Benchmarks/
                                                    (scripts/resource_folders.py; the lint enforces it)
Resources/{Regulation,Events,Benchmarks,Data}/*.md
                                                  — also: dated timeline entries for the flag-gated
                                                    Research tab (lower-case frontmatter w/ source links)
                                                    and Tools data pages; a resource page there has `Title:`
questions/<exam-id>/*.md                          — question bank (YAML frontmatter + markdown)
Guides/<Exam page>/*.md                           — study tips, one page per tip (frontmatter: exam,
                                                    section, order). Bundled but no longer rendered —
                                                    the exam-page "How to Study" card was removed
Guides/*.md                                       — general guides, belonging to no exam ("How to Study
                                                    for Actuarial Exams"). Listed on the Study Guides
                                                    home page — data/examGuides.ts, GENERAL_GUIDES
comprehension-checks/<exam-id>/*.md               — retired flashcard-collect gate questions (one .md per
                                                    concept, parsed by lib/comprehensionCheckParser.ts);
                                                    kept in the vault, rendered nowhere
Media/Attachments/                                — images referenced via ![[...]]
Keystrokes/<Concept>.md                           — the calculator keys beside a concept's worked examples,
                                                    and Keystrokes/questions/<bank>/<id>.md a question's
                                                    (docs/calculator.md; run in CI by calculatorKeys.test.ts)
Assumptions/*.md                                  — the Assumptions Bank: one published document's figures
                                                    and facts per file, a typed table with locators
                                                    (docs/assumptions-bank.md; assumption_lint.py)
Updates/<Monday>.{md,json}                        — the weekly public posts at /updates (docs/updates.md)
.verify/<mirrors the vault path>.md               — VERIFY: one append-only fact-check log per
                                                    content file (+ `_runs/` batch summaries)
scripts/                                          — Python content-maintenance scripts (one-off/batch)
docs/                                             — design docs for app algorithms (read these!)
api/chat.js, api/research.js, api/research-ask.js — Vercel serverless fns, proxy to Anthropic API
quiz/api/mcp.js, quiz/api/_mcp/                   — the Claude/ChatGPT connector: an MCP server over the vault
quiz/skills/actuarial-notes/                      — the Agent Skill the build zips for Claude/ChatGPT upload
supabase/migrations/, supabase/functions/         — DB schema + edge functions (Stripe, TTS, beta codes, research)
quiz/                                             — the React app (this is where most code changes go)
```

Cowork's source catalogue is mostly **derived** from the vault: every practice resource page
(not a textbook, study note, course or syllabus) is listed under the entity its `Publisher:`
maps to (`PUBLISHER_ENTITY` in `quiz/src/data/coworkSources.ts`, `lib/coworkVault.ts`,
`virtual:cowork-vault`). The entities, and the documents that carry assumptions or a table,
are authored as seed data in `quiz/src/data/cowork*.ts`; the one remaining sample document is
registered as a *virtual* vault file so it opens in the same popup viewer as a real page. See
`docs/cowork.md`.


### Inside `quiz/src/`
- `pages/` — route-level views (Quiz, Review, Dashboard, `PracticeHome.tsx` — Practice's home, `/`:
  Quiz and Flashcards as cards — `Landing.tsx` — the Quiz screen, `/practice/quiz` —
  `PastPapers.tsx` — `/papers` — `Flashcards.tsx` — one card at a time under Practice, the exam
  in focus's deck or all of it, its deck in `components/flashcards/DeckPopup.tsx` and adding in
  `components/flashcards/AddCardsSheet.tsx` — `Search.tsx` — the one search — `You.tsx`, `League.tsx` and Settings — the profile, the league and Settings, `/you`, `/you/league`, `/settings`, lazy —
  `Store.tsx` — the Store, `/store`, lazy — `WorkflowBuilder.tsx` — Workflows: the library
  at `/workflows` and a workflow's steps at `/workflows/:id`, lazy — `GemShop.tsx` — the gem cosmetics, `/store/gems` —
  Upgrade, `Apply.tsx` — Apply's home, `/apply`, lazy: Tools and Workflows as
  cards — wiki/*, `Battle.tsx` — Quiz Battle, `/battle`, lazy — `Craft.tsx` — Concept Craft,
  `/craft` (one board; `/craft/:topicId` adds that pack and redirects), lazy — `Project/` — the Projects tab and the PCPA project simulator, `DataSources/` — Data Sources, `/data-sources`: the catalogue of values, tables and documents, a publisher's page (the catalogue narrowed to it) and a table's page —
  and `Research/`, which is
  flag-gated)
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
  at the foot (`PracticeButton`, `lib/practiceLaunch.ts`, the count from `hooks/usePractice.ts`),
  which opens the concept's questions **over the page** (`components/practice/PracticeOverlay.tsx`,
  mounted once by `PracticeOverlayHost`, opened through `stores/practiceOverlay.ts`; the link's
  `/search?tab=questions&concept=…` is still what a new tab gets): the reader ticks the ones to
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
  gone (the exam switcher replaced them, `examFocus.ts` below): Study Guides draws it once, for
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
- `lib/` — core logic, mostly pure/testable modules (this is where the interesting algorithms live)
- `data/` — authored static tables bundled into the app: `comprehensionChecks.ts` (parses the
  retired comprehension checks from `comprehension-checks/<exam-id>/*.md` via the
  `virtual:comprehension-checks` vite module — nothing imports it, so it isn't bundled; see
  `docs/flashcard-collection.md`), `examSittings.ts` / `examPdfLinks.ts` (sitting dates, examiner reports, and each
  exam's published syllabus — the PDF an exam page's header button opens), `examSittingDetails.ts`
  (what the examining body publishes about each sitting — registration opening and closing, PCPA's exam and
  submission deadlines, results release — transcribed with its source page, never extrapolated; the
  study guide's info button reads it), `examFees.ts` (each exam's fee, transcribed from the
  SOA's and CAS's fee pages — the info panel's "Fee" row and the Store's registration
  price), `storeCatalog.ts` (the Store's sellers, study materials and calculators — see
  `docs/store.md`),
  `stickers.ts` (the sticker
  book), `examGuides.ts` (the exam-page orientation guide — the tip
  pages themselves live in the vault under `Guides/`, see below), `tracks.ts`
- `hooks/` — React hooks wrapping lib logic + Supabase queries
- `stores/` — Zustand stores: `quizStore.ts` (active quiz session), `researchStore.ts` (flag-gated)
- `contexts/` — Auth, ExamProgress providers

## Key domain concepts (read the docs first)

The `docs/` folder holds design docs for the trickiest logic — **read the relevant one
before touching that area**:
- `docs/roadmap.md` — **the one roadmap**, and how development is governed: every product
  line's status, the Now / Next / Later priorities (by lane), the ranking rules (§0.3: an
  unbacked promise — a red gate, a pipeline that isn't running — outranks any feature), the
  definition of done, the register of decisions only the maintainer makes (§6 — build with the
  listed default, or ask), and an index of every subplan with its health. A PR that changes an
  item's status updates its line there in the same PR; new work goes under §3.4 *Proposed*.
  Read it before starting anything that isn't a small fix.
- `docs/assumptions-bank.md` — the **Assumptions Bank** (roadmap A9; Phases 0 to 2 built): figures and
  facts a published document states (OSFI's 150% MCT target, GISA's ULAE factors, the AIRB's
  profit provision) as data. One file per set under `Assumptions/`, resource-style frontmatter
  (`Source: "[[resource page]]"`, `Edition`, `Effective`, `Document`, `Source sha256`, `Read`)
  then one table `| Assumption | Kind | Value | Unit | Locator |`, optionally followed by
  `| Basis | Meaning | Fits |` (what the tools' in-place explanations read — `docs/tool-template-v2.md` §4),
  with `Short name`, `Line` and `Page offset` the optional keys that go with them. A figure is a plain number
  (unit in its own column), a `fact` row is the document's words, and a blank is a row whose
  figure hasn't been read yet. The kinds are `scripts/assumption_vocab.json`.
  `scripts/assumption_lint.py` is the CI gate. **`--against <file>` is how a set is
  transcribed**: it checks the file's sha256 and that every figure is printed in the document's
  text, so nothing is retyped from memory. VERIFY covers the folder. `lib/assumptionBank.ts` is
  the parser and lookups (`figuresOfKind`, `inForce`, `assumptionById`), bundled as
  `virtual:assumption-bank`. Cowork's document rows are **derived** from it
  (`withBankAssumptions`), so don't author `assumptions:` in `coworkSources.ts` for a document
  the bank holds. **In the tools (Phase 1):** the engine never bundles the bank; the app
  installs it (`lib/toolBank.ts`, imported by `ToolCard`) through `installAssumptionBank` in
  `lib/tools/bank.ts`. A number field names the kinds it takes (`bank: ['profit-provision']`),
  and its input may be `{ "assumption": "<set>#<row>" }`, which the run reads in and records:
  the judgment's `source`, a working step, the hash, and a warning until fact checked. The card's
  **From…** menu lists the figures; the shelf is `/data-sources`, the Data Sources catalogue
  (`lib/dataCatalogue.ts`), where each figure is a **value** row linking into the tools that take it; a resource
  page shows its sets (`ResourceAssumptionsCard`). Over MCP (Phase 2): `search_assumptions` and
  `get_assumption` (`quiz/api/_mcp/assumptions.js`), and `run_tool` takes the same reference. Read before adding
  a set or a `bank:` field (and run `npm run tools:bundle` after touching `lib/tools/`).
- `docs/concept-learning-progression.md` — the 5-state mastery ladder (New → L1 → L2 → L3,
  with Forgotten/decay), implemented in `quiz/src/lib/mastery.ts`
- `docs/study-plan-generation.md` — how daily study plans are scheduled/paced/cached,
  implemented in `quiz/src/lib/studyPlan.ts`. The *order* concepts are introduced in lives
  next door in `lib/studyPlanOrder.ts` — syllabus order, or heaviest topic first when the
  strategy is *Heaviest topics first*, or the knowledge graph's
  learning order when it is *Recommended path* (`lib/learningPath.ts`, `virtual:learning-paths`). Never alphabetical: on a fresh account every concept is
  New, so that tiebreak *is* the plan. Today's **Edit plan** opens *Your plan*
  (`components/today/PlanSheet.tsx`): the setup's steps as rows, **Refresh plan**, and **Study
  vacation**: weekdays and dates the plan books nothing on (`lib/studyVacation.ts`, read by
  `generateStudyPlan`), with *Why plan days off* (`RestAdvice.tsx`) on rest and recall.
- `docs/flashcard-collection.md` — collecting a card: a concept's card is collected the first
  time it reaches **Level 1** (its first correct answer) — no check, no modal, no lock.
  `collectLevelledConcepts` in `stores/quizStore.ts` collects and decks it and marks the
  transition `collected`, which is what makes `ConceptLevelUpCeremony` play the collect
  animation on /review — each concept an outlined card whose edge is traced, one on its own
  or several in one grid, then Continue; the pace is `lib/levelUpCeremony.ts`. The ceremony plays for every
  concept the quiz levelled up (`ceremonyMoves` in `lib/sessionResults.ts`, since 2026-12-19); every
  move up is also a row under the results' **Levelled up**. Before a quiz, `components/PreQuizConcepts.tsx` lists every concept the quiz
  tests, with the points a perfect score would give it and the level it would reach where it moves
  (`perfectScoreOutcomes` read through `conceptRows(…, { all: true })`), as plain text (no row opens anything; the quiz's concept popup has no Practice, `noPractice`).
- `docs/verification.md` — **VERIFY**, the fact-check layer (**Fact Check** is what it is
  called on screen; the vault-side schema and toolchain keep the `verify`/`verification`
  spelling): the `verification:`
  frontmatter block every content file carries, the append-only `.verify/` sidecar logs, and
  what `scripts/verify_check.py` fails a PR for. The five principles are the part to read —
  in particular P1 (an AI cannot verify by reasoning alone; a page reaches `verified` only
  against a *citable external source*, and `verify_record.py` refuses otherwise) and P4
  (verification is bound to the file's bytes, so any edit downgrades it to `stale`). Read
  before touching a `verification:` block, a log, or anything under `scripts/verify_*`.
- `.claude/skills/question-writer/` — how the vault writes its **own** practice questions
  (the converters below only ever transcribe): every question aligned to an exam objective,
  written to one level of **Bloom's taxonomy** (recorded as `bloom:` in its frontmatter — the
  parser ignores it; it is for auditing the mix), built on a misconception "fork", and
  explained option by option. `references/formats.md` maps every format — I/II/III, matching,
  ordering, numeric and written answers — onto the parser's three `type`s, and
  `scripts/audit_questions.py` reports a batch's level/format spread and the authoring tells.
- `docs/pdf-question-pipeline.md` — the **PDF → question bank** pipeline behind the
  `soa-exam-converter` / `cas-exam-converter` skills: the four stages that turn an
  examiner's report or a sample-question booklet into `questions/<bank>/*.md`, and which
  of them cost model tokens (`pdf_extract.py` → `question_classify.py` →
  `question_write.py` → `question_lint.py`, all of them free but the review residue;
`question_linebreaks.py` lists what a scanned report's text layer broke at its line ends;
  `report_gaps.py` finds and restores the examiner's-report paragraphs the writer used to drop).
  The rule to keep: **nothing a PDF prints is ever retyped by a model** — prompts,
  exhibits, options, answer keys, point values and publisher solutions are extracted
  mechanically, and a model is asked only for what is genuinely a judgment. Read before
  changing any of those scripts, the skills, or `scripts/mdmath.py`.
- `docs/syllabus-pipeline.md` — the **syllabus PDF → exam page** pipeline:
  `scripts/syllabus_extract.py` reads the examining body's syllabus into
  `.syllabus/<wiki id>/syllabus.json` (verbatim, hashed, no model), `scripts/syllabus_write.py`
  renders the page — every noun phrase of an objective linked to its concept page, or to the
  page that should exist — and `syllabus_lint.py` holds a page with a `syllabus:` block to its
  JSON word for word. It wrote the study guides of every SOA exam past FM (FAM, SRM, PA, ALTAM,
  ASTAM, ATPA and the 23 FSA exams, all `development`); P and FM keep hand-made pages. Its CIA
  reader (`--cia`) wrote the Canadian Institute of Actuaries' own pathway: ACIA Modules 1–2 and
  the Capstone Exam, and each FCIA track's two modules and three exams (`Exam F1PC (CIA).md`,
  `PC-M1 (CIA).md`, all `development`), whose one source is the syllabus document itself —
  the FCIA syllabi list no readings. The linker's links are then curated by hand: a re-render
  keeps a line's links while its words are unchanged, and `scripts/syllabus_plain.json`
  (`syllabus_plain.py list` / `record`) holds, per exam, the phrases read and left plain, which
  the lint stops asking about (its "Curating the links"). `scripts/syllabus_watch.py` compares every
  exam page with the syllabus its body posts today (CAS overwrites its outlines in place), and
  `.syllabus/seen.json` lists the documents read and found to change nothing. Read
  before touching `scripts/syllabus_*.py` or regenerating a page for a new sitting.
- `docs/validation-agent.md` — the VALIDATE agent (`.claude/agents/validate.md`, `/validate`):
  how a sweep picks its batch, what context it loads (the *complete* prior log — that is the
  compounding mechanism), and the line between what it may auto-fix and what it must only
  open a finding about.
- `docs/verification-plan.md` — **how fact checking is batched**: by the source document each
  file is checked against rather than by folder — past papers as packets (keyed by paper, so
  Exam 9's moved questions ride with their Exam 7/8 paper), readings as packets (concept →
  syllabus task → reading → pages, with the reading's own resource page in the same load) —
  the source inventory, the Wave 0 tooling (source cache, OCR'd booklets, blind-stem diffs,
  batch recording), the packet procedure and the sizing. *Which* packets run next is the
  content plan's. Read before launching a VERIFY sweep.
- `docs/content-plan.md` — **the one plan for the vault's content** (it absorbed the CAS
  publication plan, the verification waves, the concept-gap and syllabus-pipeline leftovers):
  the eight gates `scripts/publication_readiness.py` measures for both bodies (page verified,
  every objective link lands on a written page, **no catch-all links** — one concept page
  standing in, under other names, for more than two objective lines — concepts verified,
  readings written and verified, a served question for every concept in the exam's own bank,
  the bank verified, and **G8 answerable**: every served question's requirements quoted on a page
  in its reach, re-read in code from the committed answerability record — see the simulated
  learner below), the rules every campaign keeps (read every link first, for the wrong page
  and the wrong country; the clean-up round's limits; never cite an unauthorized copy), where
  every exam stands, every open content item by workstream, the **phases** they are done in
  (1: ready means ready; 2: the converter, then the beta exams; 3: the SOA ASA prelims; 4: the
  rest), the missing concept pages in waves (its §3.3b; `find_concept_gaps.py --finish` orders the
  study guides by the fewest pages left to write), the content decisions, and the campaign records (the DISC redesign — one page per
  lettered section, written from the primary documents the course teaches — and Exam 7).
  `publication_readiness.py --hold` (CI, `content-validation.yml`) fails a PR that costs a
  `ready` exam a structural gate (G2, G3, G6) and warns on the rest. **Leaving development takes
  the beta bar** (its §1.1a, `--beta <exam>` / `--check-beta <exam>`): concepts covered, three
  different questions a concept, page and bank fact checked, no open critical, the app set up
  (`lib/examSetup.test.ts`); CI holds a promotion to it (`--hold --base`), and
  `scripts/beta_requirements.json` is its record (exams promoted before it, objective lines that
  need no concept). Run
  `publication_readiness.py --check <exam>` before promoting an exam in `examStatus.ts`. Read
  before starting any content campaign.
- `docs/question-sources.md` — **where questions can come from** for the exams with no bank
  (content-plan C22, read 2026-11-28): what the CAS, SOA and CIA publish on their own sites, every
  link transcribed from the publisher's page (Appendices A to D), and the conversion plan: Exam
  6U's fourteen papers first, then the CAS's sample and practice-item workbooks, the FSA courses'
  curated sets and released sittings, the CIA's papers. Its decisions D32 to D37 are open. Its
  appendices are built into **`scripts/question_sources.json`** by `scripts/question_sources.py`
  (each document's URL, the page it was read from, the date and its sha256): never hand-edit it,
  and give a converter the manifest id (`pdf_extract.py --source cas-6u-spring-2017-paper`,
  `verify_sources.py fetch <id>`) rather than retyping an address. Read before converting a
  paper for an exam that has no bank.
- `docs/research-ai-disabled.md` — what the two Research feature flags hide and the exact
  re-enable checklist (read before touching anything under `Research`/`research`).
- `docs/research-corpus-plan.md` — the plan for the Canadian P&C `Resources/` markdown corpus.
- `docs/daily-plan-email.md` — the opt-in daily study-plan email: the sender builds the day's plan
  with the app's own planner and caches it, so Today opens on the plan that was mailed (**after any
  change to the study plan's logic, run `npm run plan:bundle`**; `lib/planForDay.ts`), the hourly
  pg_cron → edge-function send loop, and the one-time Resend/vault setup checklist.
- `docs/daily-podcast.md` — the **daily podcast** (Pro): Today's Study Plan read aloud, from the
  plan card's *Listen to today's plan* (`components/podcast/PodcastButton.tsx`, lazy, the card's outlined
  secondary button under Start) and the daily email's Listen button (`/dashboard?episode=<exam key>`). Every
  word is the concept page's, through the Listen pipeline, with fixed links between — **no model
  writes anything** (`lib/podcastScripts.ts`: definition, two formulas, a few bullets, *The
  idea*, the first exam trap). A clip is shared by every reader and named by its script's hash
  and voice; `scripts/podcast-segments.mjs sync` records what is missing (Kokoro-82M `af_heart`
  on the CPU now, ElevenLabs later — `--provider elevenlabs`) into the public `podcast` bucket,
  nightly in `.github/workflows/podcast-segments.yml`, and rewrites `index.json` with only the
  clips current with the vault. The app checks each clip again against the build's script
  hashes (`virtual:podcast-scripts`), plans the episode (`planEpisode` in `lib/podcast.ts`,
  mirrored in the email's edge function and held to it by `duplicationContracts.test.ts`) and
  joins the clips byte for byte into one track — every clip is CBR MP3 with no tags and no Xing
  header, which is what makes that work. The one `<audio>` and its lock-screen controls are
  `stores/podcastStore.ts`; the player is a pill in the resume dock
  (`components/podcast/PodcastPlayer.tsx`, lazy) that opens a popup — closing it minimises, only
  *End episode* stops — and opens on **Read along** (`components/podcast/ReadAlong.tsx`, the popup's body, its controls held at the foot), which shows the clip's
  words with the spoken one marked, at the times the recorder wrote beside each clip (Kokoro's
  own phoneme durations, matched to the script's words — `podcast_tts_kokoro.py`; an estimate
  for a clip without them, `lib/podcastReadAlong.ts`); a formula box is read by a second voice
  (`FORMULA_VOICE` in `podcast-segments.mjs`). Read before touching anything named
  `podcast*`.
- `docs/exam-countdown-email.md` — the **exam countdown email** (roadmap G12): one email per
  exam date to an account that set its date more than 60 days ahead and hasn't practiced since
  signing up, when the exam is 7 to 60 days away, linking to Today on it (`/dashboard?exam=`). The
  rule is `lib/examCountdown.ts`, mirrored in `supabase/functions/exam-countdown-email/` and held to
  it by `duplicationContracts.test.ts`; a send log (`exam_countdown_emails`) and an opt-out
  (`user_email_prefs.exam_countdown_email`, signed one-click link). It only dry-runs until
  `EXAM_COUNTDOWN_EMAIL_LIVE=on`, which waits on D47 (consent).
- `docs/pro-extensions.md` — **Pro extended by hand**: `quiz/scripts/extend-pro.mjs --email …`
  gives an account Pro through its next exam sitting (`planSittingExtension` in
  `lib/proExtension.ts`, read off `data/examSittings.ts`), through the `extend-pro` edge function
  (`PRO_GRANT_SECRET`; only adds time, refuses a Stripe-billed account), which records a
  `pro_extensions` row and emails the reader. The extension is a notification
  (`docs/notifications.md`), Today's notice until it is read, and Settings' Pro row says the
  last day ("Until Feb 15, 2027").
- `docs/notifications.md` — **notifications**: what the app tells a reader it has done, at
  `/you/notifications` (`pages/Notifications.tsx`), newest first and kept to read again. Two
  sources: authored announcements of a change to the app (`data/announcements.ts`, an id never
  reused; `audience: 'existing'` only for a reader who started before its date — the account's
  creation, or a visitor's first answer in the browser) and the account's Pro extensions. The
  newest unread item is Today's notice (`components/today/NotificationNotice.tsx`, its ✕ marks it
  read), and while any is unread a dot sits on the character's ring (the profile button, the
  rail) with a count in the account menu and on You's Notifications row. Read marks are kept in
  the browser and `user_metadata.notifications_read` (`stores/notifications.ts`, joined on
  sign-in by `components/NotificationSync.tsx`); a Pro item read is also marked seen on its row.
  Logic `lib/notifications.ts`, pure and tested; the flows are in `e2e/you.spec.ts`. **A change a
  reader would notice in how their levels, plan or scores behave gets an announcement.**
- `docs/updates.md` — **Updates** (`/updates`, public, a row of the account menu and You): one post a
  week, `Updates/<Monday>.md` (the words) beside `Updates/<Monday>.json` (the figures, written by
  `scripts/weekly_update.py count` from git and the VERIFY logs; never hand-edit them), on what
  changed in the app and which study notes were corrected, added and fact checked. **The maintainer
  writes the `## Introduction` and Claude the rest; a post with none is a draft**, left out of a
  production build and marked Draft everywhere else. Reader `lib/updates.ts`, page
  `pages/Updates.tsx`, `virtual:updates`; the procedure is the `weekly-update` skill and `check` is
  a CI step. Say in a post only what a reader can open today.
- `docs/leagues.md` — the opt-in weekly XP leagues (roadmap P4.1): the tier ladder and
  promotion/relegation math, the lazy Monday-UTC rollover, and the privacy model
  (snapshot-on-join / delete-on-leave, RPC-only board reads).
- `docs/sound-design.md` — the **sound-effects system**, **the desk** (chosen 2026-11-29): every
  cue is an object on the desk the app already draws — a wooden key for a click, a rubber stamp
  for a committing press, a pencil tick for a ticked row and before a right answer's one wooden
  note, a brass latch for a switch, paper for anything that moves, glass beads for gems and a
  brass desk bell when a session ends (the only metal, and the only bright cues). The rules:
  quiet dry interface, silent mistakes, one key (every note and thud from C major's pentatonic),
  nothing playing the same twice, no ambience unless asked for, and every thud paired with something a phone
  speaker still plays. The loudness order is tested as an ear hears it (A-weighted, over a tenth
  of a second). Also what keeps the synth from sounding synthesized (rounded attacks, pink
  noise, per-play drift, a small room that darkens as it rings), the delegated `data-sound`
  listener that gives every control a press cue, **windows, menus and folds** (one observer,
  `components/OverlaySound.tsx` over `lib/overlaySound.ts`, hears every popup, sheet, menu and
  the reader arrive and leave — `open` / `close` / `dismiss`, `lift` / `lay` — so no surface wires
  its own; a disclosure's `aria-expanded` folds and unfolds; a page move is `navigate`, `back` or
  `slide` by its shape), **waiting** (one more observer, `components/LoadingSound.tsx` over
  `lib/loadingSound.ts`: a wait long enough to show the loading mark is a drawer pulled out,
  `loading`, and pushed home when it ends, `loaded`; nothing in between), what stays silent by design, how to wire a new interaction, and Quiz
  Battle's own cues and music (unchanged by the desk). **The soundtrack** (2026-12-19, built but
  not shipped: `SOUNDTRACK_ENABLED` is off): generative music for the rest of the app, a mood per place (`moodFor`
  in `lib/soundtrack.ts`, pure and tested) that builds through a run of right answers by hearing the
  cues the app plays (`onSoundPlayed` in `soundEngine.ts`), played by `lib/soundtrackPlayer.ts` (a
  chunk fetched only once the switch is on, `components/Soundtrack.tsx`) as a documentary score —
  marimba, strings, cellos, pizzicato (`lib/musicVoices.ts`) — with a *question* motif when a page
  opens and an *answer* when something is learned; it rests after two idle minutes, under a battle
  and under a voice (`audioClaimed` in `lib/audioFocus.ts`). Beside it, **the voice** (not shipped either: `GUIDE_VOICE_ENABLED` is off, 2026-12-20; off by
  default, Settings → Sound → Voice at key moments; `components/GuideVoice.tsx`, `lib/guideListener.ts`): one fixed line
  at a few moments (a quiz starting, a run of five, a level, a session ending; `GUIDE_BRIDGES` in
  `lib/guideLines.ts`, the rules in `lib/soundtrackGuide.ts`), recorded as podcast bridges in Ami's
  voice, the browser's voice until recorded (`lib/guideVoice.ts`). Read before adding or changing a
  sound.
- `docs/calculator.md` — **Calculator keys and the simulator** (roadmap L38; Exam FM's worked
  examples and practice questions, and the quiz, built 2026-12-25; other exams not yet): the BA II Plus
  and TI-30XS keys for a worked example or a solution, pressed on a working calculator. The button, **On your calculator**, is
  drawn **only while the example is unfolded** (`ExampleFootContext`, `components/exampleFoot.ts`), on
  the concept page and in the reader. The keys are `Keystrokes/<Concept>.md`, apart from the page so
  its fact check stays current, bundled as `virtual:calculator-keys` in a lazy chunk. The engines are
  `lib/calculator/` (pure), the screens `components/calculator/`, the state `stores/calculator.ts`.
  Its rule: keys are shown only when the simulator, run on them in CI (`calculatorKeys.test.ts`),
  shows the figures the example prints, so **rewording an example's question or changing its figures
  means editing its `Keystrokes/` section too**. A practice question's keys
  (`Keystrokes/questions/<bank>/<id>.md`, `lib/calculator/questionKeys.ts`, a chunk per bank) end on its
  keyed answer choice, and their button is drawn only with the solution (`SolutionCalculator` in
  `QuestionCard`), never before the answer is checked. The quiz's More menu opens a blank one
  (`QuizCalculator.tsx`), never beside the spreadsheet. The flow is `e2e/calculator.spec.ts`. Read before
  adding keys or touching anything named `calculator*`. Mock-up: `docs/calculator-mockup.html`.
- `docs/question-spreadsheet.md` — **Open in Spreadsheet**: a question from an exam sat with a
  spreadsheet (the CAS exams at Pearson VUE, and the SOA's ALTAM and ASTAM with Excel at
  Prometric — `data/examSpreadsheets.ts`, by progress key, one profile per test driver) gets an
  **Open in spreadsheet** row in the question screen's More menu (and a **Use spreadsheet**
  button at a part that asks for numbers). It is **Pro**: a reader without Pro keeps the row (with
  a Pro tag) and the part buttons, and each opens a popup over the question
  (`components/quiz/SpreadsheetProPopup.tsx`) whose **Upgrade to Pro** is the way to Upgrade. The sheet opens docked beside the question (right
  of a wide screen, bottom of a narrow one), pops out into a movable window, and starts with the
  question's own tables (`questionWorkbook` in `lib/questionSheet.ts`, read mechanically, never
  retyped). An **Insert H3** button under an answer box drops the selected cell in at the caret.
  Exam-day rules — Off / Warn / Enforce, per mode, Warn for a quiz and Enforce for a practice
  exam (`lib/sheetRules.ts`) — check formulas against Pearson VUE's own function list
  (`data/pearsonVueFunctions.json`, generated by `scripts/spreadsheet_functions.py`; never
  hand-edit it); Excel has no list, so its rules are Off and Enforce, the disabled keys alone. The pane (`components/quiz/QuestionSheet.tsx`, lazy) carries `data-own-keys`,
  which `isTypingTarget` honours so the grid's Enter never confirms the answer. Read before
  touching anything named `questionSheet*`, `sheetRules` or `examSpreadsheets`.
- `docs/practice-exam-debrief.md` — the **Practice Exam debrief** (Pro): at the end of a
  Practice Exam for a CAS exam, an **estimated grade** on the CAS's 0 to 10 scale (a failing
  grade is score ÷ pass mark in tenths, as the Syllabus of Basic Education defines it; a pass is
  only "Pass", since 6–10 are undefined), against that sitting's own printed pass mark for a past
  paper sat whole, or the range of the exam's 2014–2019 marks for a drawn one; the MAS marks,
  set under a quarter-point guessing deduction that ended in Fall 2022, are restated onto
  today's rule. Then **By section**: points lost and time spent. The marks are
  `data/casPassMarks.json`, generated by `scripts/cas_pass_marks.py` from the CAS's PDFs — never
  hand-edit it. Logic `lib/practiceExamEstimate.ts`, drawing
  `components/session/PracticeExamDebrief.tsx`. Read before touching either.
- `docs/sprints.md` — **Sprints** (roadmap L15; free): 90 seconds of one-step calculations done in
  the reader's head, the third card on Practice for an exam with skills (P and FM so far,
  `SPRINT_EXAMS` in `lib/sprintStore.ts`). `/practice/sprints` (`pages/Sprints.tsx`) lists the
  skills slowest first against a five-second line; `/sprint` (`pages/Sprint.tsx`, a session route)
  is one sprint and its results. The engine is `lib/sprint.ts`, the draws `data/sprintSkills.ts`:
  a skill is one formula of one concept page on that exam's syllabus, its answer picked first, and
  `sprintSkills.test.ts` works each formula again from the figures shown. The clock counts
  answering time only. Five right keeps the daily streak; no points, XP or gems, and Today doesn't
  offer one. Times are localStorage only. Read before adding a skill.
- `docs/quiz-history.md` — **Quiz history** (Pro, roadmap L35): every finished quiz at
  `/practice/history` (`pages/QuizHistory.tsx`: a table on a wide screen, rows by day on a phone,
  filtered by the exam in focus or all, kind and span, with the figures for the rows shown), and
  one quiz's results read back at `/practice/history/<id>` (`pages/QuizHistoryResult.tsx`, drawn
  by `Review.tsx`'s `past` mode, which replays no ceremony, streak or rewards). Rows on the Quiz
  screen and on You (`components/practice/QuizHistoryEntry.tsx`; a free reader's opens a Pro
  popup), and a card on Today (`components/today/QuizHistoryCard.tsx`, lazy: the last 30 days, a
  free reader's a locked row to Upgrade), which opens the history and a quiz's results **over
  Today**, like Analytics (`components/today/QuizHistoryOverlay.tsx`). Logic `lib/quizHistory.ts`, reads `hooks/useQuizHistory.ts`; the store writes
  `quiz_sessions.kind`/`sitting`/points, `question_responses.position` and
  `concept_level_events.session_id` (`20261209_quiz_history.sql`), each insert retried without
  them on a database that lacks them. `recordReviewAnswers`' rows are `kind = 'review'` and are
  never listed. Read before touching `persistSessionToCloud` or the results screen.
- `docs/visual-noise-review.md` — a **review backlog**: where the app explains itself in grey
  text instead of designing the fact, the five tests for whether a muted caption has earned
  its place, and the surface-by-surface list to work through. The Exam Readiness popup (§3.1)
  is done and is the worked example; the rest is not. Read alongside the style guide before
  adding a `text-xs text-muted-foreground` line under anything.
- `docs/seo.md` — **how each page is found**: one record per exam, concept and resource
  page — and per practice question (`lib/seoQuestions.ts`, `/wiki/question/<id>`: the
  quiz's own card, answered in place with no setup screen — its static file and structured
  data the question, never its answer; concept and exam pages' static files link to it) — (`lib/seo.ts` — its title, and a description derived from the page itself: a
  concept's opening definition, an exam's counts, a textbook's facts and chapters),
  used three ways — the live head (`hooks/useWikiPageHead.ts`), a static
  `dist/wiki/<kind>/<slug>/index.html` per page with that head and a crawlable copy of
  the article, and the generated `sitemap.xml`. Also why a concept URL shows the concept
  and never redirects. Read before touching `lib/seo*.ts`,
  `documentHead.ts`, `usePageTracking`, `index.html`'s `page-head` markers, or
  `WikiConcept`.
- `docs/simulated-learner.md` — the **simulated learner** (`simulations/`, `./run-learner`): a model
  playing a configured student (YAML profiles) who studies the vault and practices questions, so
  reports show where guides and questions fail which learners. The learner may see study pages and
  question stems/options only — enforced by an allowlist loader, a context guard and a tool-less,
  MCP-less headless Claude Code backend, and proven by `simulations/tests/test_isolation.py` (CI).
  Its working is never asked for or kept; what the guide taught is measured instead, by a **control
  learner** — the same student with no pages and no notes, put to the same questions — whose score
  is subtracted (`control.py`, the report's *What studying added*). Never edits the vault; only the
  run reports are committed. Beside it is the **answerability check** (`./check-answerable --exam
  <exam>`, `learner_sim/answerability.py`): no student — one model lists what each served question's
  official solution uses without seeing any page, a second quotes where the pages teach each item,
  and code checks every quote is really on the page; the report ranks the gaps by the page that
  should hold them. It is the better instrument for content gaps (on MAS-II the control learner,
  unstudied, outscored the studied one): run it before the learner, and fix a gap from the reading,
  never with the question's own numbers. Each run is merged into a committed record per bank,
  `simulations/answerability/<bank>.json`, which `scripts/answerability_lib.py` (standard library)
  re-reads against the vault as the publication gate **G8**: a quote still on its page, the page
  still tagged, one link away, on the exam's own syllabus (a page its learning objectives link) or
  on a prerequisite exam's page (the exam page's *Prerequisite knowledge* callout), or the item
  recorded `not-required`. Items are closed with its `resolve` /
  `not-required` commands, which refuse a quote that isn't on the page; `status --exam` lists
  what is open, and `relocate --exam` re-finds the quotes a page edit reworded (no model; `--apply`
  records only the safe ones, beside the quote they replace). A page edit re-finds its quotes in
  the same PR (content plan §1.2 rule 13).
- `docs/analytics-and-monitoring.md` — **Google Analytics** and error capture. GA is not in
  `index.html`: `initAnalytics()` (`lib/analytics.ts`, from `main.tsx`) loads it only on a
  measured visit — the production host, not automation (`navigator.webdriver`, bot user
  agents), not opted out (Settings → Your data) — the rules being `lib/analyticsPolicy.ts`,
  pure and tested. The app sends its own page views (`usePageTracking`: one per settled
  address, never for a page rewriting its query in place, URL cleaned, `content_group`
  set), `user_id` + user properties (`components/AnalyticsTracker.tsx`), `content_view`
  for the concept popup and PDF reader (no URL of their own), `search` from every search
  box (`hooks/useSearchTracking.ts`) and `first_interaction`, the human signal. Every
  event is typed in `AnalyticsEventMap`; no personal data in a param. The doc ends with
  the GA4 property settings the code depends on. Read before adding an event.
- `docs/usage-report.md` — the **usage report**: real people's use of the app, from GA4 and
  Supabase with bots and the team taken out, in one command (`scripts/usage_report/run.py`,
  stdlib only). Who counts as a person (the human segment, `segments.py`; the headline is
  *engaged* people because a distributed bot passes every other filter), what each figure
  means, and the traps (GA4's cohort engine changes with the metrics requested, so returns
  come from a plain `firstSessionDate × date` report; one phone is many GA4 IDs; GA4 misses
  readers who block it). The team's emails and devices are a private config
  (`USAGE_REPORT_CONFIG` or the git-ignored `config.local.json`), never committed; outputs go
  to the git-ignored `usage-reports/`. Read before answering any question about usage.
- `docs/communications-report.md` — the **communications report**: the email the app sends, by
  type and by who got it, and the feedback and content reports readers send back
  (`scripts/usage_report/comms.py`, the usage report's config and privacy rules). Sign-up mail
  and the daily plan have no send log, so they are counted from Gmail message IDs (`--mail`).
- `docs/communications.md` — **the communications guide**: the overview of how the app speaks to a
  reader — voice, which channel a message goes in, tone by situation, phrases, the email standard
  (rules, one template, each email's words), recorded speech, and the type scale on screen and in
  email. It links to the detail docs and each wins on its own subject; what isn't built yet is
  marked **Proposed** and listed in its §9. **Every email is drawn by one template**
  (`supabase/functions/_shared/emailTemplate.ts`, each function's words in its `email.ts`, held by
  `quiz/src/lib/emailTemplate.test.ts`); Supabase Auth's two are its output in `supabase/templates/`,
  set in the auth settings by hand. Read before writing an email, a recorded line or a new
  kind of message.
- `docs/writing-style.md` — **writing for readers**, one page: wordings the maintainer chose beside
  the ones turned down, then a few rules. Conversational in the app, precise on concept pages. The
  app's glossary and decisions log are in the `app-copy` skill.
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
  before building any of X11. **Phase A, the visual base, is built** (style guide §13): the
  `--ground` / `--level-*` / `--answer-*` tokens, `components/LevelSquare.tsx` (a concept's level
  as a neutral shaded square, `lib/levelSquare.ts`), `lib/answerState.ts` (green correct, red
  incorrect, amber partial, grey unanswered) with `components/AnswerDot.tsx`,
  `components/ui/OutlineCard.tsx` (outlined cards and tiles on the one ground),
  `components/ui/Popup.tsx`, and `Button`'s `edge` variant and `main` size.
  `pages/DesignBase.tsx` shows them at `/design/base` on the dev server only. **Phase B, Today, is
  built** (its §8 lists what was decided while building it): the daily session is free and sized by
  time, Pro is the pacing, Analytics and the podcast. See `todaySession.ts` below. **Phase C, the
  session, is built** (spec §5 and §8; style guide §13.6): `/quiz` and `/review` have no rail, no place bar
  and no app header (`isSessionRoute`). The question screen (`pages/Quiz.tsx`) has one row above
  the question: leave, the progress bar, the timer, and **More** (`components/session/`:
  `SessionProgress`, `SessionMoreMenu`, `AnswerFeedback`), with **Check** and then **Next** at the
  foot. `lib/sessionProgress.ts` is the bar, one segment per question; `lib/sessionSteps.ts`
  groups it Fix mistakes / Learn / Review when the quiz is today's session;
  `lib/similarQuestion.ts` picks **Try a similar one** after a miss (`hooks/useSimilarQuestion.ts`,
  the store's `queueQuestion`; no button when no other question exists); `lib/sessionResults.ts`
  is the results (`pages/Review.tsx`): the score, the bar (each segment opens its question),
  **Questions** — every question numbered in the order sat, on any score, with All / To fix /
  Correct chips that open on To fix (`questionsChips`, `questionsShown`), a row opening the question
  in a review popup with Previous / Next through that list (`stepReview`) — **Fix these N**,
  **Levelled up**, **Back to Today**; `lib/gradeWords.ts` is the words
  on a written part's grade buttons. Two decisions made with the maintainer: while answers are
  held to the end, no segment of the bar shows whether an answer was right; and the full-screen
  `ConceptLevelUpCeremony` plays for every concept that levelled up (`ceremonyMoves`; until
  2026-12-19 only for a first collection or Level 3), every move up also a row under Levelled up. **Phase D,
  Learn, is built** (§8 again): the exam page is `pages/wiki/WikiExam.tsx` over `lib/examPage.ts`
  — the page's markdown read into objectives, their lines and each line's concepts as pills, a
  concept once per objective under the first line that names it, the set `parseExamSyllabus`
  counts (`examPage.test.ts` holds every exam page to it) — with `components/learn/ObjectiveCard.tsx`
  (one open at a time; its **Practice** is the page's held foot), the labelled **Official syllabus**
  and **Dates and fees** buttons (the sitting picker is in that panel), and foot rows for
  Readings (the Source Material shelf), the page's other notes and Fact Check; **About the exam** is a row above the objectives. **A pill opens the
  concept in the concept popup**, over the exam page, never by navigating; the open concept's
  pill is filled and the walk opens the objective that holds it. The popup's foot is Previous,
  Practice, Next. The concept's own page (`pages/wiki/WikiConcept.tsx`, `?from=<exam>`: a
  new tab, a search result, a shared link) no longer redirects into the exam page and ends the
  same way: back to where the reader came from, the level button, more, the article, **Next in
  <objective>** and the fixed **Practice**. **Phase I, Apply, is built** (§7c and §8): **Apply's home** is
  `pages/Apply.tsx` at `/apply` (lazy), outlined cards in this order, each heading tapped
  into: **Projects** (the exam in focus's briefs and the attempt in progress; for an exam with no
  project yet, a card marked *Coming soon* whose popup previews the projects being built, with
  Upgrade to Pro — `components/practice/ProjectPreview.tsx`, `lib/projectPreview.ts`, roadmap
  X13; its four steps are a demo case for the exam in focus (a loan schedule for FM, a GLM for MAS-I, a memo for the DISCs; the audit for an exam with none), played a step at a time, each step a button —
  `ProjectDemo.tsx`, `lib/projectDemo.ts`; Projects moved to Practice with X12 and back the same day), **Tools** (how many the exam in focus covers, or the
  whole catalogue's count when it covers none, and the reader's recent tools as pills with the
  level square of each tool's concept) and **Workflows** (how many are saved and the latest;
  only for accounts that can use Workflows). What each card says is `lib/apply.ts`; a card never
  disappears and never counts nothing.
  The fourth card is **Jobs** (`/apply/jobs`, `pages/Jobs.tsx` over `lib/jobs.ts`, `JOBS_ENABLED`,
  open to every reader; `docs/jobs.md`): real actuarial postings on the Community globe (`CommunityMap`, `what="jobs"`),
  full screen, with **one list** beside it (a column on a wide screen, on a phone a sheet over the
  globe's foot that rests at three stops, `hooks/useStopSheet.ts`; redesigned 2026-12-20). A city is filled on the globe when one of its postings
  names only exams the reader has passed (`strong`); a city tapped narrows the list to it, and a row
  pointed at rings its city. **The reader's city** is the button at the top left, with its flag: any
  city, with a posting or not (`lib/jobCityList.ts` over `data/jobCities.json`, written by
  `scripts/job-cities.mjs`; never hand-edit it), or Use my location. It filters nothing: the list is
  every posting, the nearest first, each row with its distance (`jobDistance`). A posting within 25 km of that city
  (`isNearby`) has a bar down its row's left edge and its distance filled. **The search** is a
  button in the globe's top right corner (`matchJobs`, `?q=`). **A posting is remote or it has a city**
  (`isRemote`: its source says remote, or it names no city): the list's head is **Remote N**
  (`?remote=1`), **Ready for me** (`readyJobs`, `?ready=1`) and **Filter** (a level, a practice area, a location —
  country, province or state, `regionCounts` — and a company, counted over the list it opens on, a tapped city's included, riding the address); then the tabs **All / Saved /
  Applied** (`?list=`) and the sort, Nearest / For you / Newest (`sortJobs`, `?sort=`). A row's bookmark
  saves it; a row opens the
  posting in the list's place (`?job=<id>`): its logo and title (`lib/jobMedia.ts`: `public/job-logos/`; the city photos,
  `public/job-photos/` by `scripts/job-city-photos.mjs`, are a card over the city's badge on the globe only, `CityCard`), a **Your exams** card with the way to the exam left,
  its facts, and **Apply on <host>** at the foot, after which it asks *Did you apply?*. **Saved and Applied
  are kept on the account** (`lib/jobsSaved.ts`, `hooks/useSavedJobs.ts`, `user_saved_jobs`: one row a
  posting, the later change winning, a removal kept as a record). Each row prints the
  posting's **tags**, an exam linking to its study guide and a designation to its credential page
  (`tagPieces`, `JOB_EXAMS`, `JOB_DESIGNATIONS`). The postings are `quiz/api/jobs-feed.js` (about 570 since 2026-12-21): employers'
  Greenhouse, Ashby and Lever boards, some forty employers' own careers sites read through the sitemap
  each publishes (a page's schema.org JobPosting, or a SuccessFactors page's meta tags: `site(…)` and
  `rmk(…)` in `api/_jobs/sources.js`), four recruiters the same way, and Adzuna's API where the
  deployment holds `ADZUNA_APP_ID` / `ADZUNA_APP_KEY` (`READ_SOURCES`), actuarial titles only, tagged by `api/_jobs/tags.js` off the title and
  description (the description is never kept or sent), deduplicated on employer and requisition, each
  placed by `api/_jobs/locate.js` in `api/_jobs/gazetteer.json` (US Census places + Natural Earth + GeoNames,
  written by `scripts/jobs-gazetteer.mjs`; never hand-edit it). **The list is made once a day** (2026-12-22, 888 postings) by `.github/workflows/jobs-snapshot.yml` (`scripts/jobs-snapshot.mjs`), which puts `jobs-feed.json` on the `jobs-feed` release; the function hands it on (`api/_jobs/snapshot.js`) and reads the sources live only when the list is over three days old. Employers on Workday (`wd(…)`, read off the sitemaps their `robots.txt` names) and Adzuna are read by that job alone (`daily`); employers on Oracle Recruiting are `oracle(…)`. **Not read**: the CAS's and the
  Academy's career centres (their terms bar it; `permission: false` until they agree), the CIA's
  board, job boards, and Workday's own search, which sits behind a bot check (never worked around: the searches
  are links under **Employers** in Where to look). One naming no city the gazetteer has (Remote,
  Nationwide) is never guessed onto it: it is **Remote** (`remoteJobs`). **Where to look** keeps the career centres,
  employers' own job searches, boards and recruiters, transcribed with the day read
  (`data/jobPlaces.ts`). **Head offices** (2026-12-22) is a layer the building button in the globe's top right corner switches on (`?hq=1`): insurers' and other
  actuarial employers' head offices as diamonds (`CommunityMap`'s `sites`), a diamond opening the city's employers with where each city was read
  (`lib/employerHqs.ts`; `data/employerHqs.json`, written by `scripts/employer-hqs.mjs` from each company's SEC record or its own page, kept only
  when the source states the city; never hand-edit it). Switching it on turns the list to a **Head offices** tab: every head office a row, the
  nearest first, with a search and country chips (`browseHqs`, `hqCountries`); a jobs tab keeps the diamonds and brings the postings back (`?hq=map`).
  **For you** (postings ranked by the reader's exams, level and area), **New** (postings not seen on this browser before), the search and the sorts are `lib/jobsDiscover.ts`; the **Resume** builder (`/apply/jobs/resume`, `pages/Resume.tsx` over `lib/resume.ts`; hidden for now behind `RESUME_ENABLED`, its address sent to Jobs, open only in the e2e build, `VITE_RESUME_PREVIEW=on`) reads the exams from the reader's record and a profile from LinkedIn's data export (a ZIP read in the browser, `lib/zipRead.ts`), and links each exam passed to LinkedIn's Add to profile form.
  Tests: `lib/jobs.test.ts`, `lib/jobsFeed.test.ts` (the function's parsers),
  `lib/jobsTags.test.ts`, `lib/jobsDiscover.test.ts`, `lib/jobCityList.test.ts`, `lib/jobsSaved.test.ts`, `supabase/tests/saved_jobs.sql`,
  `e2e/apply.spec.ts`.
  The **Tools screen** (`/tools`, `pages/Tools.tsx`) is a search row, a tab for the exam in
  focus and one for All (no tabs when the exam covers no tool), the tools grouped by practice
  area with the level square of each tool's concept, and a row for Data Sources. **A tool has
  one concept**, the first its method names (`toolConcept` in `lib/toolExam.ts`), and belongs to
  every exam whose syllabus names one of its concepts (`toolsForExam`, which takes the exam's
  own page), while its sheets' colour is still the earliest exam's (`examForConcepts`). On a
  tool's page **Practice** is fixed to the foot, and **Learn the method**, with the reader's
  level, is a row of its More sheet (`docs/tool-template-v4.md`) (the
  concept page's button, not drawn for a concept with no questions). An **attempt opens on its
  overview** (`components/project/AttemptOverviewView.tsx` over `lib/attemptOverview.ts`): title
  and company, Rehearsal or Practice as a tag, the four-step bar (`StepBar` in
  `components/apply/StepBar.tsx`), the submission checklist with its figures, each row a
  button to the view where it is done, **Continue in <step>** and a row to read the brief. The
  overview is a view of the attempt's page (`?view=overview`), so going into a view replaces the
  history entry; `briefReadAt` and `cleanRun` on the attempt's record feed it. **Anyone can read
  a brief** (`/project/brief/<case id>`, `pages/Project/BriefPage.tsx`); starting one is Pro's
  (**Upgrade to start**). **Phase H, You, is built** (§7b and §8; style guide §13.9): three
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
  their own (`isYouRoute`). The flows are `e2e/you.spec.ts`. **Phase G, Practice, is built** (§8 again), and reworked by roadmap X12 (2026-11-29):
  **Practice's home** (`pages/PracticeHome.tsx`, `/`) is the exam in focus and two cards in Apply's shape (`PlaceCard` in `components/apply/ApplyParts.tsx`): **Quiz**
  (the bank's count — counted at build time, `virtual:question-counts`, so `/` never fetches the
  bank — and the last quiz on it) and **Flashcards** (the exam in focus's cards as level
  squares and *Continue at*). The Quiz card opens the **Quiz screen** (`pages/Landing.tsx`,
  `/practice/quiz`, `QUIZ_SCREEN` in `lib/practiceHome.ts`): the setup popup, Practice Exam and
  Past papers. An old address of the home that asked the builder for something (`/?topic=…`,
  an autostart, `?concept=`) opens the Quiz screen with the same query (`quizScreenRedirect`).
  See `quizBuilder.ts`, `pastExams.ts` and `oneSearch.ts` below. Flashcards
  (`pages/Flashcards.tsx`) is one card at a time with Previous, **Focus** (focus mode) and Next at the
  foot, and **two decks** under the top row (2026-12-09, `lib/todayDeck.ts`,
  `components/flashcards/TodayDeck.tsx`): **Today** — the Learn and then Review concepts of the
  session Today built for the exam in focus, collected or not, read only, outlined in the plan's
  tint, its Got it kept per day apart from My deck's completed marks, ending on a done screen
  (*Practice today's concepts*, *Keep going in My deck*); it opens first while today has cards —
  and **My deck**, the reader's own, where **+** and Edit live. My deck **follows the exam in
  focus** (`lib/flashcardScope.ts`): a card belongs to every exam whose syllabus names its
  concept, a chip shows that exam's cards or all of them, and the reader sees only the exams they have added — a card on none of them is under **Not on
  your exams**, naming its exam. The **Deck** popup groups the cards under the exam's learning
  objectives (or the reader's exams), its level square after the name, and **Edit** for removing
  and reordering; adding is **+**, the **Add cards** sheet (`components/flashcards/AddCardsSheet.tsx`):
  one search drawn like the deck, with today's session, the levelled-up concepts not in the deck
  and the exam's objectives before anything is typed. Practice, shuffle and the back's content
  are in **More**. `/practice/quiz`, `/papers`, `/flashcards` and `/search` are sheets over Practice (`/project` is a sheet over Apply) (`deskPlace`), each
  with a back arrow to it (`components/practice/PracticeHeader.tsx`) and no phone navigation
  button of its own. **Phase E, the exam switcher, is built** (§6 and §8): one
  exam in focus, the sheet, Add an exam and the date question, read by Today, the exam page,
  Study Guides, Practice, Resources, the Store, Apply, Tools, You and the league
  (`examFocus.ts` below). **Phase F, the navigation, is built** (§8 again): the four places as
  `PlaceRail` and `PlaceBar`, the phone's top row (`PlaceTopRow`, `PlaceHeader`) and the profile
  button (`components/nav/`), over `lib/places.ts`; `Sidebar.tsx`, the hamburger and
  `lib/mobileNavHost.ts` are gone, and Flashcards, Projects, Tools, Workflows, Data Sources, the
  Store and Community have no row of the navigation (each is a row or a card inside a place, or
  of You). Learn opens on the study guide of the exam in focus. The flows are in
  `e2e/home.spec.ts`, `e2e/wiki.spec.ts`, `e2e/you.spec.ts` and `e2e/view-transitions.spec.ts`.
- `docs/redesign-consistency-review.md` — **the redesign's consistency backlog** (2026-11-24):
  where the app still disagrees with the spec's visual rules now that every phase is built.
  Old pieces a redesigned screen opens, screens still in the old system, and patterns that differ
  between screens, each with the rule it breaks. Its §1 is done: every info popup (`InfoSheet`:
  Question info, the bank's info, Quiz settings, shortcuts, Learning Progress, Fact Check, Dates
  and fees) draws the redesign's popup, with outlined grouped lists and no exam colour. Read before
  restyling a screen, and strike an item there when it is fixed.
- `docs/style-guide.md` — the app's **visual/interaction design system**: colour tokens &
  theming, the shallow type scale, the semantic state-colour map, spacing/radius/elevation,
  component & overlay patterns, motion, and a11y. Read before adding or restyling UI so new
  work stays consistent, minimalistic, and hierarchy-aware.
- `docs/store.md` — the **Store** (`/store`, a row of You; its header is the
  Resources page's — a search bar and one switch, the exam in focus or All exams; an exam with
  regional syllabi like Exam 6 opens on the region of the page in focus — `lib/storeExams.ts`): real products
  — exam **registration**, **study materials**, the **calculators** SOA and CAS allow, the
  syllabus **textbooks** — each opening a sheet of what its seller says about it, whose one
  button goes to the seller in a new tab. **Nothing is sold here** (the Gem Shop at
  `/store/gems` is the one corner where gems buy cosmetics). The rule is the vault's:
  every name, price and list of contents is **transcribed from the seller's page with the
  date it was read** (`checked`, printed beside the button), never constructed — a fact
  the page doesn't state is absent. Registration is *assembled*, not authored: the fee
  from `data/examFees.ts` (the same table the study guide's info panel reads) and the
  deadline from the sittings tables (`registrationStatus`: open / opens / closed /
  unscheduled). Textbooks come from the vault (`virtual:store-books`, `lib/storeBooks.ts`);
  sellers' logos are local copies in `quiz/public/store-sellers/`, never hotlinks; products
  are drawn (`components/store/ProductArt.tsx`) in the exam's accent. Three refinements ride
  the URL beside exam and aisle — **Free**, **Price** bands and **Publisher / author** — a
  **comparison table** lays one exam's study materials side by side
  (`components/store/CompareSheet.tsx`), **reviews** are quoted verbatim with their links from
  r/actuary (via the Arctic Shift archive), Actuarial Outpost and the sellers themselves
  (`data/storeReviews.ts`, never paraphrased), and every listing ends in the legal notice
  `storeDisclaimer` writes. Read before touching
  anything named `store*`, `examFees` or `GemShop`.
- `docs/concept-craft.md` — **Concept Craft** (`/craft`, the row beside Quiz Battle on **Games**,
  `/games` — `pages/Games.tsx`, opened by the one Games row at the top of the Quiz tab): topics crafted out of their building blocks on one dark, zoomable board. It
  opens empty; its **+** opens the **starter packs** — every topic, grouped under its exam's
  logo — and each pack added deals that topic's **seeds** — what nothing in the topic is made from, and no more
  (`seedConcepts`; 3 to 41 cards, about half of the vault) — and the reader
  drops one card on another: **any two connect** — a line joins them carrying the
  connection's **strength**, 0–100, drawn as its thickness, and what one is to the other in
  1–5 words (`lib/conceptRelations.ts`: a label written for each of the graph's connections in
  `data/craftRelations.json`, else one read off the vault for any pair); the board **scores**
  each find by its strength (squared), the points popping off its line, and plays for
  **medals** — the Pareto rule: gold for 80% of the board's score within the first 20%
  of its pairs found, silver 70/30, bronze 60/40, each target capped at what a play
  from the seeds can reach (`lib/craftMedals.ts`). A connection's practice is an
  ordinary quiz and scores nothing on the board. Where the vault ties them together, the connection
  also **makes** what is built from the pair, cause and effect — the concepts whose own pages define them by the two
  (`Pure Premium = Frequency × Severity`; the recipes are read off the made concept's page by
  `lib/conceptRecipes.ts`) — landing beside the pair filled with the exam's accent, a dashed
  line to them from the line that made them; a pair the notes barely tie is an *inferred*
  connection (`connectionFor`) that makes nothing.
  Nothing opens on a find (the map is the answer), and there is no prompt or challenge: the
  reader builds and discovers on their own. Nothing is authored but the relation labels — a topic is an exam
  page's learning objective (`craftTopics`, thirty boards), and every connection is
  **derived** (`lib/conceptGraph.ts`) from what the pages say about each other (links, and
  names written out — a common name discounted by how many of the topic's pages write it),
  which concepts the quiz pool tests together, and which the syllabus names on one line,
  combined as a noisy-OR; the sentences are kept as the connection's evidence. A card on the
  board opens in the app's **concept popup** (no board-side concept card); a line's strength
  opens the connection's card — the strength, one big **Practice** button (the pair's
  questions, or either concept's — `practiceQuestions`), what it **makes** with the made
  page's words for why, and the pages' words. The measure is how much the *vault* says
  about a pair, so a weak pair that should be strong is a page to fix, not a weight to tune
  — and a recipe that reads wrong is a definition saying the wrong thing about what its
  concept is made of. localStorage only, and only the connections found — the hand is
  re-derived from them (`boardState`); feeds no mastery or XP. Read before touching anything
  named `craft*`, `conceptCraft` or `conceptGraph`.
- `docs/formula-sheet.md` — an exam's **Formula sheet** (`/wiki/formulas/<exam page>`, lazy, free; a
  row at the foot of the exam page): every formula box of its concept pages in syllabus order, All /
  Know (Level 2 up) / Don't know yet, Main formulas (the default) or All formulas. **Open PDF**
  makes the PDF in the browser (`lib/formulaPdf.ts`, read off the sheet the browser typeset) and opens it in the
  app's PDF viewer, which downloads it, with the logo and name on every page. Each exam's sheet is a search result of its own (`formulaSheetSeo`; docs/seo.md). Derived, nothing authored (`lib/formulaSheet.ts`, pure and tested); the paper is
  `components/learn/FormulaPrintSheet.tsx`. Read before touching its print CSS: the traps are there.
- `docs/formula-symbols.md` — **what each symbol of a magnified formula means**: rows under the
  formula in math focus mode, read off the concept page's own bullets and lead-in sentence
  (`lib/formulaSymbols.ts`, pure and tested over the vault), gaps filled from other pages with the same
  formula (`virtual:formula-pages`). A symbol no page defines is left out, never guessed; a row is
  fixed by editing the page's bullet.
- `docs/knowledge-graph.md` — **the knowledge graph** (`/wiki/graph`, lazy; a row under Resources on
  Study Guides' home, `components/wiki/KnowledgeGraphRow.tsx`): one exam's concept pages as the
  reader's level squares and the wiki links between them, on one canvas that is the whole screen
  (`components/learn/KnowledgeGraphCanvas.tsx`; simplified 2026-12-19). The exam is the exam in
  focus, changed through the exam switcher in the top row, beside Find and **More** (Whole vault,
  `?view=everything`; under Show, Concepts (on unless `?concepts=0`), Resources, `?res=1`, and Questions,
  `?questions=1`, the exam's own bank beside its concepts, `attachQuestions`; and Learning objectives, on unless `?groups=0`).
  The exam's **learning objectives are its subgroups**: each gathered into a region of its own,
  outlined and named, and a row of chips at the foot that picks one (`?group=<n>`; `graphGroups`). The map prints no progress count
  (removed 2026-12-22); a concept tapped is centred, its neighbours named, and one card gives Read and Practice, with Previous and Next arrows under them that step through the concepts in syllabus order (or the learning order while it is open).
  The most-linked concepts are named at rest. **Learning order**, the filled button floating at the map's bottom left (redesigned 2026-12-20; it was Analyze), opens one card: the concepts of a set not learned yet, numbered in the order to learn them (`lib/learningOrder.ts`, `?analyze=<measure>`). When two concepts share a link the one the syllabus lists earlier comes first, and of those free to go next the highest on the measure does. One filled chip names the set: the exam, Today's plan (`?order=plan`) or the learning objective picked at the map's foot before the card opens (`?objectives=1`), with a notice for what a set builds on and leaves out (`?add=1`). A drop-down on the same row picks the measure, three of `lib/graphCentrality.ts`'s six: Recommended path (torque), Foundations, Quick wins. An info button beside the count opens *How the order is worked out*: the two rules and the score's figures for the first concept (`scoreFacts`). On a phone the card is a sheet that rests at three stops, collapsed to its header, half or full (`useStopSheet`, as on Jobs); on a wide screen it has an expand button; and Read opens the reader on the whole order, so Previous and Next walk it while the map centres and lights the concept being read. The map numbers and joins the first twelve as a route, and the order is shown as it is worked out (`lib/analysisReveal.ts`). The layout is computed at build time into
  `virtual:concept-graph` (`layoutGraph` in `lib/knowledgeGraph.ts`, pure and tested) and settles
  live for views of 700 nodes or fewer. The flow is `e2e/knowledge-graph.spec.ts`.
- `docs/workflows.md` — **Workflows** (`/workflows`, the third card of Apply, Preview — `lib/workflowsAccess.ts`; it was the Tools tab's *Workflow Builder*, then
  Cowork's, and `/tools/workflow`, `/cowork/workflows` and `/cowork/deliverables` redirect to it).
  It opens on a **library** (`components/workflow/WorkflowLibrary.tsx`, `lib/workflowLibrary.ts`):
  New and the templates, then every workflow built as a card naming its first six steps
  (`workflowThumbnail`), renamed, duplicated or deleted from its ⋯ menu — no Save, every change is
  kept; a workflow is `/workflows/:id`. A workflow is a **list of steps** (`version: 3`, since
  2026-12-27): data (a published table, a CSV, a document's table — `documentStep`), calculations and
  sub-workflows. A **concept**, or a document with no table, sits on a step (`attach`). **A link is held
  by the input it fills** (`step.links`, keyed `trend` or `rows.cdf`), always moves a value, and what a
  step uses (`uses`, `usedBy`), the run order (`runOrder`) and each input's standing (`stepStatus`,
  `stillToDo`) are derived from it. `lib/workflowSources.ts` is the one registry of where an input's
  value can come from; a step added after another **fills itself in** (`autoFill`), and a popup lists what it filled in, with Undo.
  **An input is connected from the input**: `lib/workflowConnect.ts` is what it can come from (`inputChoices`, `fillers`) and each edit, `components/workflow/ConnectSheets.tsx` the popups. Workflows saved in the
  old nodes-and-edges shape are read by `lib/workflowOld.ts`, held to the same results by
  `workflowOld.test.ts`. The page is a **numbered list** in run order (`components/workflow/WorkflowSteps.tsx`,
  since 2026-12-27; it was a board): a closed step says what it uses by name and its result under its own
  label, and the open one (`WorkflowStepView.tsx`) is in its place in the list on a phone and beside it
  from `lg`. A calculation is a `StepCard` (`components/tools/StepCard.tsx`), which knows nothing about
  workflows: each number a field, "from **Trend Fit**" under one a link fills, its tables fitted to the
  card's width. **Two marks only**: Default (still the tool's own number) and Missing; a result that rests
  on either is grey (`restsOnDefault`), and **Still to do** lists them all. **Add a step** is a popup of pages (a search over every tool and what can use the steps here, then kind → area or exam → item); an empty workflow opens on the same search (`StartSheet.tsx`). A tool step stores only
  the fields moved off their defaults (`stepOwnInput`). A library
  workflow or a template goes in another as one **sub-workflow** step, taking values into the steps
  inside it and handing on its last ones' results (`lastSteps`, `headline`,
  `evaluateWorkflow(wf, resolve)`, never nested in itself — `canNest`), and **Open** goes into it
  with a way back up. A **CSV** upload is a data step whose columns are mapped, from its own panel, onto a tool's
  table, triangle, date or number inputs (`lib/workflowCsv.ts`: `parseCsv`, `guessMapping`,
  `csvInput` — cells moved, never computed on); a source whose document publishes a table
  (`SourceResource.table` — FSRA's loss trend benchmarks) brings it as the step's data, figures
  blank until the reader reads them off the document, and maps the same way (`stepTable`). **The app calls no model and holds no key**:
  *Run in Claude* copies the workflow as a brief for the MCP connector (`lib/workflowBrief.ts`) — an
  earlier in-browser deploy on the reader's own API key was removed as a security risk. All of
  `lib/workflow*.ts` is pure and tested; the flows are `e2e/workflow.spec.ts`. Read before touching
  anything named `workflow*` or `Workflow`.
- `docs/workflows-redesign.md` — **the Workflows redesign's build plan** (roadmap A13, decided
  2026-11-28, revised 2026-12-26; Phases 0 to 3 built, 4 and 5 not; start at its §0): the board is replaced by a numbered list of steps in run
  order, a value is connected from the input that needs it, a new step fills itself in, the
  only marks are Default and Missing, concepts and documents sit on a step, and a custom
  formula is a tool (`general.formula`). It holds the maintainer's decisions (W1 to W7), the
  words to use, the new `Workflow` shape, the phases (Phase 4 waits on Q1; Formula is held) and three open questions (§2.1). Until a phase lands,
  `docs/workflows.md` is still what the code does. Read both before touching Workflows.
- `docs/quiz-battle.md` — **Quiz Battle** (`/battle`, a row on Games — `/games`, opened from the
  Quiz tab's Games row): two
  players racing through the same questions, on one screen under **buzzer** rules (first to
  buzz answers, a miss hands the other the steal) or on two devices under **simultaneous**
  rules (each locks in unseen; the fastest right answer earns most). The scoring table (100 +
  speed + streak, final question ×2), the pure reducer in `lib/battle.ts`, and the online
  design — one **host** device runs the reducer and sends the whole room, redacted, over a
  Supabase Realtime broadcast channel named after a 4-character code (no table, nothing
  stored); the guest times its own answers and the host holds a round open 1.5 s for them;
  every message is untrusted and parsed field by field. Before every online battle (a room's,
  a matched one's, each rematch's) comes the **draft** — each player draws
  4 topics as flashcard tiles in 30 s and strikes 1 of the other's in 15 s, each hidden until
  both are in; the 3 cards left in each hand are **dealt to pairs** by Concept Craft's strength
  (`readPair`), the most pairs some question tests both of first, the strongest of those the
  final; a pair no question covers is settled by a **coin** the host tosses when its round
  comes up (`lib/battleDraft.ts`, `components/battle/deck/DeckDraft.tsx` and `DeckCoinFlip.tsx`).
  On random hands a coin settles
  most rounds (measured, `docs/quiz-battle-redesign.md` §4); a same-screen battle drafts with the phone passed between turns (`LocalDraft` in `DeckLocal.tsx`). **Random opponent** is a matchmaking
  lobby on one more public channel (`quiz-battle:lobby`, presence): every device computes the
  same pairing from the same queue (oldest first, same exam or *any*; the older hosts) and an
  offer → accept → go handshake seals each match, so nobody ends up in two rooms; a matched
  battle is three questions; an empty
  lobby says so, on the way in and inside it. A battle also has its own **cues** and a
  **generative soundtrack** (calm / play / pressure, held to the sound rules). Two rules to
  keep: **nothing is saved** (no mastery, XP, streak or attempts — the other player's answers
  are not the account's; the lobby pairs on the exam alone, since a rating would have to be
  stored), and only click-markable multiple choice is raced. Read before touching anything
  named `battle*` or `Deck*`.
- `docs/classes.md` — **Classes, taught by Ami** (Pro, `CLASSES_ENABLED`, roadmap L31; Preview: one
  approved account, `CLASSES_APPROVED_EMAILS` in `lib/classAccess.ts`): **one
  class per exam**, `/class/<exam page>`, opened from a row on **Today**
  (`components/today/ClassTodayRow.tsx`, which shows who is in it now by reading the room's
  presence without joining — `useClassRoomPeek`). It is **on demand**: the first reader into an
  empty room starts it, the next joins it where it is, and it is gone when the last one leaves.
  **The room steers it by voting**: after each concept a vote offers the next concept of the
  objective, the next of a few other objectives and Finish (`voteOptions`); the sitting's
  **leader** (longest present, `sittingLeader`) decides it and every device holds the longest
  path its sitting has (`longestPath`). Every word is the
  podcast's recordings: each concept's brief, its **worked example** (a clip kind of its own,
  `examplePieces` in `lib/podcastScripts.ts`, recorded as `example/<slug>`) and eight fixed
  sentences (`CLASS_BRIDGES` in `lib/podcast.ts`), joined into one track that **stops for a
  check** after each concept (a question from the exam's bank, the same one for everyone that
  day — `pickCheck`) and for each vote. A class is **live**: the room's clock is a function of
  when its sitting started and the path it voted for (`livePosition` over `planExamClass` in
  `lib/classes.ts`; a longer path plans the same class up to where the shorter one ended), so
  everyone in a sitting hears the same moment, and they talk in the room's chat, open beside the
  board or under it on a phone, over a Realtime channel per exam with presence
  (`lib/classRoom.ts`, `lib/classTransport.ts` — the lobby's `supabasePresenceTransport`,
  generalised — `hooks/useClassRoom.ts`; nothing stored, Mute only). **Ami** is the teacher: the
  podcast's voice, drawn as a ribbon of ink loops moving with the voice's spectrum (an
  AnalyserNode on the class's `<audio>`) and pulsing on every word at its recorded time
  (`lib/ami.ts`, `components/ami/Ami.tsx`). `stores/classStore.ts` is the player (a reader can
  fall behind the room and come back to live; the track is joined again as the path grows);
  `lib/audioFocus.ts` stops the podcast when a class
  starts and the reverse. Answers are banked through `recordReviewAnswers`. Ami doesn't read the
  chat yet: answering the room in spoken asides needs a model and is the planned next phase (§7).
  The flow is `e2e/class.spec.ts`. Read before touching anything named `class*`, `ami*` or
  `CLASS_BRIDGES`.
- `docs/tutor.md` — **the Tutor**, the plan and the build spec: the learning science it is
  built on (retrieval, spacing, successive relearning, interleaving, calibration, worked
  examples), the walk through the exam (phases from the exam date and the syllabus met), the
  *moments* a part is served and the quiet rules that keep it unobtrusive, the item (one
  lettered part of a past paper, its kind read off the command word), the memory model
  (FSRS-4.5, gaps capped by the days left), the diagnosis of what is confusing, and who can
  use it (`TUTOR_STAGE`: preview → beta for Pro → open). Read before touching anything under
  `lib/tutor/`, `components/tutor/` or `tutorStore`.
- `docs/cowork.md` — **Workflows and Data Sources** (what was Cowork, the second mode): who sees
  what (`lib/workflowsAccess.ts`), the addresses (`lib/dataSources.ts` — `/data-sources`, the catalogue
  (`lib/dataCatalogue.ts`), a table at `/data-sources/<slug>` via `toolPath`, a publisher at `/data-sources/<id>`,
  every old `/cowork` and `/tools/<table>` link redirected), publishers and documents and how they
  meet a workflow (a document as a workflow's source step), and the two rules that hold the whole thing up —
  *nothing is invented* (a source's table comes with blank figures until they are read off the
  publisher; a `Sample` entry carries no date and no link because it names no particular
  document) and *there is no second reader* (a Cowork resource opens in `ConceptPopup`; its own
  documents are registered as virtual vault files to keep that true). Read before touching
  anything named `cowork*`, `DataSources`, `dataSources` or `workflowsAccess`.
- `docs/community.md` — **Community** (`/community`, a row of the account menu and of You, and a
  card on Today once out of Preview — `COMMUNITY_TODAY_CARD`, `components/today/CommunityTodayRow.tsx`;
  Preview: one approved account — `COMMUNITY_APPROVED_EMAILS` in `lib/community/access.ts`, behind
  `COMMUNITY_ENABLED`). **Since 2026-12-19 it is map first**: the map behind three tabs, **Nearby**
  (layers Events / Groups / Your sitting and *Next 3 months*, the map and the list pointing at each
  other), **Following** (one list by kind, Events as List or Month, unfollow in place) and the **Feed**
  (posts and media together, Your exams first); the logic is `lib/community/hub.ts`, old tabs land
  through `resolveHubTab`, every event and group has an address (`/community/event|group/<id>`),
  readers on a sitting are counted per city from 5 (`20261220_community_presence.sql`,
  `hooks/useCommunityPresence.ts`), the city is kept on the account (`user_metadata.community_city`).
  Some of what follows describes the tabs before that and is kept for its parts. Where actuaries
  gather — r/actuary's newest posts, read live through the
  Arctic Shift archive by `quiz/api/community-feed.js` and shown as posted; upcoming meetings and
  the communities themselves (forums, the CAS regional affiliates, local clubs, student
  associations), transcribed from their own pages into `data/communityEvents.ts` /
  `data/communityPlaces.ts` with `source` and `checked`. Since 2026-11-30 it is tabs —
  Events, Groups, **Calendar** (2026-12-14), **Media** (2026-12-15) and Posts (`lib/community/screen.ts`): one city, chosen from the *Near <city>* heading, sorts events and
  groups by distance (`lib/community/places.ts`; an affiliate matched by the territory it names,
  `servingHome`), Posts alone has a **topic** filter (`lib/community/topics.ts` — plain word
  patterns, never a model) and opens on the reader's own exams (`examTopics`), and a row opens a
  popup whose one filled button goes out (`components/community/`). An event's and a group's popup open on a **photo** of the venue or the city (2026-12-15): freely licensed Wikimedia Commons files, copied locally and credited, written by `quiz/scripts/community-photos.mjs` into `data/communityPhotos.json` (`lib/community/photos.ts`; never hand-edit it). An event is replied to (Going,
  Interested, Not going) and a group followed from their popups, listed on Events and Groups under
  **Following** (after *Near <city>*), and an event goes on the reader's calendar (Google, Outlook, or an .ics file:
  `lib/community/calendar.ts`, all-day entries). The **Calendar** tab
  (`components/community/CommunityCalendar.tsx` over `lib/community/calendarView.ts`) shows the
  reader's own calendar, the groups followed together, one group's or every event as a month, days
  with an event marked by the reply, filtered by reply. City,
  radius, last tab, filter and follows are localStorage (`hooks/useCommunity.ts`). **Media** is the
  podcasts, YouTube videos and articles the bodies publish, read off their own RSS and Atom feeds by
  `quiz/api/community-media.js` (`MEDIA_FEEDS`, each with the page it was found on) and played,
  embedded (youtube-nocookie, playing muted as soon as its popup opens, YouTube's controls off and the popup's own Sound on and pause buttons over it) or read in a popup
  (`components/community/Media.tsx` over `lib/community/media.ts`); a group with a feed lists its
  latest in its popup; the tab has a search field and a **Source** filter beside its kind chips (`searchMedia`, `fromSources`; the address carries `q` and `source`). Events and Groups open on a
  **map** (`components/community/CommunityMap.tsx` over `lib/community/map.ts`, d3-geo on a canvas): a
  slowly turning globe with the catalogue's cities marked while no city is chosen, zoomed in on the
  city and its reach once one is, with borders, rivers and nearby towns faded in; its geography is
  Natural Earth's, `data/communityMap.json` (the globe) and `data/communityMapDetail.json` (fetched
  once a city is chosen), written by `quiz/scripts/community-map.mjs` (never hand-edit them).
  **Live profiles** (roadmap X18, Phase 1, `docs/community-makeover.md` §4.1, guidelines
  `docs/community-content-policy.md`): off by default; a reader 18 or older who accepts the
  guidelines goes live with a handle, their Gem Shop character (never a photo) and the details
  they switch on, and shows on the **People** tab (off the tab row since 2026-12-15, `PEOPLE_TAB_SHOWN` in `lib/community/screen.ts`) and in face piles (three readers up). Another
  reader is read only through the functions in `20261218_community_profiles.sql` (tested by
  `supabase/tests/community_profiles.sql`); replies and group follows sync to the account
  (`lib/community/followSync.ts`); reports go to `/community/moderate`, the maintainer's alone. Read before touching
  anything named `community*` or `Community`.
- `docs/ai-connector.md` — the **AI connector**: Actuarial Notes as an MCP server that Claude and
  ChatGPT add as a custom connector (facts = the build-time vault export, tools = search / fetch /
  syllabus / concept / practice / marking, skills = MCP prompts + the uploadable Agent Skill). Covers
  the contract (nothing invented, the fact check travels with every fact, withheld questions reach
  nobody, a practice answer is never shown first), why the function fetches its own static export,
  the **two MCP protocol eras** it speaks on one endpoint (the 2026-07-28 stateless revision and the
  `initialize`-handshake ones before it), and the mirrors kept in step with the app by tests. Read
  before touching anything under `quiz/api/_mcp/`, `quiz/api/mcp.js`, `lib/knowledgeBase.ts` or
  `quiz/skills/`.
- `docs/listen-recordings.md` — **Listen recordings** (Pro): a whole concept page read in the daily
  podcast's voices, recorded nightly (`listen-recording.mjs sync`, `.github/workflows/listen-recordings.yml`:
  Pro plans' next 7 days first, up to a storage limit), which Listen plays instead of the browser voice, with the same
  word-by-word highlight (read off the audio clock from per-token start times). One script —
  `lib/listenTokens.ts` → `lib/mathSpeech.ts` (equations in spoken English) →
  `lib/listenNarration.ts` — feeds every voice; `scripts/listen-recording.mjs` makes
  `public/listen/<slug>-<hash>.mp3` + `<slug>.json` (git-ignored) and `upload`s them to the public
  Supabase Storage bucket `listen` — recordings are never committed — and a recording whose script
  hash no longer matches the page is ignored. Read before touching `useListenSpeech`, `mathSpeech.ts` or that script.
- `docs/actuarial-tools.md` — **Actuarial Tools**, the plan and what's built (§16): the Tools
  page (`/tools`, the second card of Apply, `TOOLS_ENABLED`) of actuarial
  calculators — thirty-four so far across reserving, ratemaking, loss distributions, credibility
  and financial maths, plus three Data Sources —
  that people use as a card (`components/tools/ToolCard.tsx`) and AI agents use through the
  MCP connector (`list_tools` / `describe_tool` / `run_tool`), all running one pure engine in
  `lib/tools/`. The connector runs it as a committed bundle, `quiz/api/_tools/engine.js`:
  **after any change under `lib/tools/`, run `npm run tools:bundle`** — `bundle.test.ts` fails
  on a stale copy. Every tool reproduces published work in CI (§17): Friedland's and Werner &
  Modlin's exhibits, read off the CAS PDFs by `scripts/tool_fixtures.py` into
  `lib/tools/fixtures/*.json`, and SOA FM / Exam P sample questions and CAS MAS-I/MAS-II past
  papers whose keyed answers (a value, or a range) `checks.test.ts` reads from the bank — a
  question check may chain tools, as Interest Converter → Annuity. `lib/tools/checks.ts` and
  `questionChecks.ts` are both the test lists and what the card's "Tested against" says, so
  nothing is claimed that doesn't pass. Each tool does one thing (one question, one method; bigger
  jobs chain tools), and each is one small live card in the distribution simulator's shape
  (answer on top, inputs below, no Run button). Its ground rules: tools compute and people judge (every
  judgment an explicit input), nothing invented (no benchmark factors; examples and tables
  transcribed with their source), and no tool leaves Preview until it reproduces a published
  worked example in CI. **V2** (§16.1, reviewed in §18) is built: a search bar on `/tools`
  (`ToolsSearchBar`, `lib/toolSearch.ts`, a spec's `aka` short names — `list_tools` matches the
  same words); assumptions picked rather than typed (`lib/toolColumns.ts`: a column header's
  **From** another tool in a `SourceSheet`, Every row / Scale by, arithmetic in any number cell,
  a touch stepper with candidates from the session's last runs, Age-to-Age Factors' selection
  exhibit); a live figure on every card (`lib/toolFigures.ts` → `ToolFigure`, R11: it draws only
  what the tool computed, a curve's points from `sweep`, the same engine run again); and **Data
  Sources**, the first practice area (`lib/tools/data/`: Life Table, Price Index, Yield Curve),
  whose tables `scripts/dataset_extract.py` reads off NCHS's, Statistics Canada's, BLS's and the
  Treasury's own files with each file's sha256 and licence, into
  `lib/tools/data/datasets/*.json` — never hand-edited; re-run the script for a new edition.
  **§19 is the tool template** (`components/tools/ToolTemplate.tsx`, which every tool's page draws;
  `ToolCard` remains for the cards embedded in a workflow step or a source sheet, both over
  `useToolCard.ts`): the answer card in
  the colour of the earliest exam that teaches the method (`lib/toolExam.ts`), judgments first, inline sliders
  at three inputs or fewer, a source tag on every input, the edit sheet with the app's own keypad
  (`ValueSheet.tsx`), and grids numbered as an exhibit (`TableColumn.formula`). **Template v2**
  (`docs/tool-template-v2.md`, built) is the pass on top: one swatch per quantity
  (`QUANTITY_STEPS` in `lib/toolFigures.ts`), a breadcrumb, *Takes from* / *Gives to* read off
  `spec.next` both ways (`takesFrom` / `givesTo` in `lib/toolTemplate.ts`; a hand-off's URL carries
  `?from=<sender>` and its values arrive linked), one "from" chip (`SourceTag.tsx`), and published
  figures and links explained in place (`FigureNote.tsx`). Its §8.1 is the simplified card every tool
  now draws: a row's slider opens in place (open at three inputs or fewer), the number alone opens the
  keypad sheet, and several tools able to supply one value are offered on that row as alternatives.
  **Template v3, the Ledger** (`docs/tool-template-v3.md`) is the pass after a full phone review
  (`docs/tools-ux-review.md`): every number row one line at any count, choices first, a chip only for
  a value that isn't the default, a Data Source's inputs above its answer, grids that count their
  off-screen columns, a **Solve for** strip for a spec naming `solveFor` (Bond Price), the chain strip
  (`lib/toolChains.ts`) and the catalogue's recent tools (`lib/toolRecent.ts`, drawn on
  Apply's Tools card since the redesign's Phase I, which also made the answer card an outline
  and the catalogue the Tools screen).
  **Clips** (§20, 2026-12-19) is the clipping tool: Ctrl/⌘ Shift X, the profile menu's Clip or the
  PDF reader's scissors dims the screen, a box is dragged over anything, and what is under it is
  read (`lib/clipExtract.ts`: words with their places, a formula's TeX, a PDF page's text runs
  through `registerClipSource`, a picture of the canvases and images) into text, a table and
  figures (`lib/clip.ts`, pure). Saved clips (`lib/clipStore.ts`, `stores/clips.ts`, localStorage)
  are at `/tools/clips` (`pages/Clips.tsx`), their figures on every value sheet under *From your
  clips*, a table opened in a tool through Workflows' CSV mapping. Same accounts as Tools.
  **Template v4, the simplified page** (`docs/tool-template-v4.md`, built 2026-12-19) is what a
  tool's page draws now: the answer bare (label, one big figure, the rest on one line), the
  picture, the inputs one line each, **Use in <tool>** rows (`UseIn`) and Practice at the foot.
  The method, the working, Tested against, the chain, Takes from and the copy and download
  actions are in the **More** sheet (`ToolMoreSheet.tsx`). No ◆ marks, symbols or Solve for
  strip: an open row offers *Solve for this instead* (`solveChoices`). A Data Source leads with
  its answer like any tool. Where the v2 and v3 paragraphs above differ, v4 wins.
  Read before building any of it.
- `docs/stacked-pages.md` — the concept popup's **page stack** (Obsidian's stacked pages):
  a link followed inside the popup opens a new page on top of the one being read, and the
  pages behind it fold up into title bars — vertically, along the pane's short axis, so a
  folded page keeps a readable title. Covers the push/open/close rules in `lib/pageStack.ts`,
  why exactly one page is open at a time, how a folded page keeps its scroll position, and
  the one thing to keep straight — the *stack* (what's on screen) and the *walk* (the
  Previous/Next footer) are different sequences, so every move of the walk rebuilds the
  stack from the page it landed on.
- `docs/exam-readiness.md` — the **Exam Readiness Score**: syllabus coverage (each section at
  its exam weighting), the bands and the insight line. `computeExamReadiness` is the *one* readiness
  number — the exam-page card, the Dashboard radial, the exam grid and the readiness
  projection all call it. Read before changing `lib/readiness.ts` or any readiness readout.
- `docs/team-projects.md` — **Community Projects** (the code's *team projects*; `TEAM_PROJECTS_ENABLED`, Phases 1 and 2; feature-wide admins are `team_admins`, made program admin in every cohort by `claim_team_admin()`): student teams
  working a partner's real project in Apply (CARE: program → cohort → project). Access is cohort
  membership, joined by invite code (`redeem_team_invite`), never Pro; a non-member sees nothing. In
  Preview since 2026-12-19, also only for `PROJECTS_APPROVED_EMAILS` (`lib/projectsAccess.ts`, Projects' rule):
  anyone else has no team card and `/apply/team…` redirects to Apply.
  `/apply/team/<cohort>` and `/apply/team/<cohort>/<project>?view=…` (`pages/Team/`), rules in
  `lib/teamProjects.ts`, RLS in `20261215_team_projects.sql` (tested by `supabase/tests/team_projects.sql`).
  The **Code** view is the PCPA workspace on the team's shared files (`team:<project>` →
  `team_files`, `lib/project/projectSync.ts`); its import (`lib/teamWorkspace.ts`) takes scripts
  straight in and data only under a public source, logged in `public/SOURCES.md`. **No brief or
  seed is committed** (the repo is public): `quiz/scripts/team-seed.mjs` loads one from a file kept
  elsewhere. The **Tasks** view is one open list that suggests nothing: a task's ring changes its
  status, the row opens its popup (status and who's on it, saved per tap), and three filters (All,
  Mine, No one on it). **Phase 2** is the team's edits (`components/team/TeamEdits.tsx`, `teamWrites` in
  `hooks/useTeamProjects.ts`): tasks, the weekly update, deliverable links, data request dates and
  milestones, only the lead mentor recording a partner's review; the rules are triggers in
  `20261216_team_projects_edits.sql`, tested both ways in `supabase/tests/team_projects.sql`. Read
  before touching anything named `team*`.
- `docs/pcpa-project.md` — the **Projects tab** (`/project`, the first card of Apply's home; Preview since 2026-12-19, open only to `PROJECTS_APPROVED_EMAILS` in `lib/projectsAccess.ts` — anyone else sees only the Coming soon card (its popup without *See the PCPA project*), no PCPA Project row and no search result, and `/project…` redirects to Apply; the e2e build opens it with `VITE_PROJECTS_PREVIEW=on` — working a project is a **Pro** feature, while anyone can read a brief on its own page; an attempt opens on its overview, with
  its Brief / Workspace / Report / Submit views in its top bar's switcher — `lib/attemptViews.ts`;
  the PCPA study guide's **Project** button leads there too) and the **PCPA project simulator**
  behind it: every brief is a card grouped by the exam it is a project for (`data/projects.ts`
  — Exam P's three *figures* briefs, `data/examPProjects.ts` over `lib/examPData.ts`, graded figure by figure by `lib/figureGrade.ts`, Exam FM's three on the same framework, `data/examFMProjects.ts` over `lib/examFMData.ts`, MAS-I's three, `data/masIProjects.ts` over `lib/masIData.ts`, and PCPA's), the reader *chooses* a brief from the sheet the page's **+** opens
  (each exam's briefs in that exam's colour), and its second step asks only what
  changes the attempt — **Rehearsal** (the real 16-day window, feedback after submission) or
  **Practice** (no deadline, the report checked as it is written), the language, and for a
  brief done before, fresh data or the same draw again. The briefs are `data/pcpaProjects.ts`
  (the CAS's published rules transcribed, the cases invented and labelled so), data drawn per attempt from a known model with every planted problem counted
  (`lib/pcpaData.ts`), a workspace running **webR** and **Pyodide** from their CDNs plus a
  Fortune-sheet spreadsheet, the 1,250-word / five-appendix report, submission with a clean run
  of the code, and grading on fresh assessment data against the true model. Signed in, attempts and
  their files are kept with the account (`lib/project/projectSync.ts`, last writer wins per row,
  tombstones for deletions; the data sets never leave the browser); signed out they are the
  browser's alone and the page says so. Read before touching
  anything named `pcpa*`, `project/` or `Project`. Two rules: nothing is interpreted by the app
  (the languages are their official Wasm builds), and the CAS's data sets are read-only in the
  workspace — a run can't overwrite them.
- `docs/distribution-simulators.md` — the **interactive distribution simulators** that replace the
  static `Media/*_pdf.svg` / `*_pmf.svg` embeds on the distribution concept pages: parameter
  sliders, live moments, PDF↔CDF, and a Monte-Carlo histogram. Read before touching
  `lib/distribution*.ts` or adding a distribution.
- `docs/concept-figures.md` — the **generated concept figures**: one SVG per Exam P / FM /
  MAS-I / MAS-II / 5 / 6C concept in `Media/Figures/`, drawn by
  `scripts/generate_concept_figures.py` on top of the dependency-free
  `scripts/figure_kit.py`. Each is **one picture and nothing else** — no title, formula,
  caption or table; labels of a word or two where the picture needs them, and the words
  in the `alt` text. Read before editing a figure — they are generated, so a hand edit
  to an SVG is lost on the next run.
- `docs/resource-pages.md` — **the resource-page standard** and the pipeline behind it. A
  resource page (`Resources/<folder>/`, the folder its `Type` names — §0) describes one real document and **says only what the document
  says, naming where it read it**: the canonical frontmatter (keys, order, the `Type`
  vocabulary, `Available from` only for an official copy — a book for sale carries its
  `ISBN`), then cover → lead → `> [!info] On the syllabus` (one bullet per exam whose
  Source Material lists the page) → the document's own divisions as `##` headings with
  lists beneath → `## Related readings` → `## Sources` last. The pipeline reads the
  document before a page is written (`scripts/resource_extract.py`: sha256, bookmark
  outline in the vault's shape, contents pages, page text, images of scanned pages), and
  `scripts/resource_lint.py` holds every page to the shape in CI. Also the review that
  led to it — commentary sections and a page written without reading its (scanned)
  paper. Read before writing or editing a resource page.
- `docs/resource-page-v2.md` — **how a resource page is drawn**, the Reference Card: the cover,
  title and authors, the facts as one strip of label-over-value pairs, then **On the syllabus**, a
  row per exam (`components/wiki/ResourceReferenceCard.tsx`, `resourceFacts`); *Read PDF* / *Get a
  copy* is the one filled button, at the **foot** where a concept has Practice (the reader's foot
  in `ConceptPopup`, reported up by `ConceptPagePanel`'s `onResourceMeta`; a sticky foot on
  `/wiki/resource/…`, which has no place bar); Fact Check is a row of More, then the lead and the document's divisions gathered under **Contents** —
  folded into one `<details>` per chapter past 12 rows, with front and back matter named on a
  list (Preface, Index, References…) put on one "Also included" line (`lib/resourceContents.ts`,
  a rehype plugin on the one article, so anchors and highlights still land — they open a folded
  chapter first). Phase 1 is built; "Where it's used", "New in this edition" and the syllabus
  marked on the contents are the open phases. Read before touching either file.
- `docs/resource-covers.md` — the **resource cover images**: where the metadata card gets
  a source's cover (the page's first image embed), how `scripts/generate_resource_covers.py`
  draws one from front matter for the pages with no real jacket, and the rule that a real
  jacket always wins — drop it in under a name that isn't `… - Cover.svg` and the generator
  leaves it alone forever.
- `docs/mock-exam-browser.md` — the **past-paper browser** on the quiz builder (the mode id is
  still `mock-exam`, and it is the *format*, not the source: on the quiz setup screen the
  **Past Papers** tile — **By Source** for an exam with no released sittings (`examSourceLabel`) —
  opens the shelf in the setup sheet, and a paper is sat whole as a **Practice Exam**
  (`PRACTICE_EXAM_LABEL` in `lib/pastExams.ts`), as is the **Practice exam** tile's draw): the
  authored sitting catalogue (`data/pastExams.ts`), how `lib/pastExams.ts` merges it with the
  question bank so unimported papers still list (greyed out), the **live pass-rate
  pipeline** (`api/pass-rates.js` → `lib/passRates.ts` → `hooks/useExamPassRates`) that lays
  published ratios over the authored ones, and the **in-app PDF viewer** that reads a
  sitting's examiner's report (`components/PdfViewerPanel.tsx` → `quiz/api/exam-pdf.js`). Read
  before touching any of it — in particular the rule that a ratio is transcribed or fetched,
  never estimated, that an unparseable source must yield *no* figures rather than wrong ones,
  and the same rule for the report links in `data/examPdfLinks.ts`: transcribed from the
  publisher, never constructed from the filename pattern. That doc also covers the
  **syllabus button** on a study-guide page (`components/wiki/ExamSyllabusButton.tsx`),
  which reads the same table and reuses the same viewer, and the **Read PDF** button on a
  resource page's metadata card (`components/wiki/ResourceMetaCard.tsx`), which opens an
  `Available from:` PDF — an ASOP, a CAS study note — in that viewer instead of a browser tab.
  A PDF is always *read*, never downloaded: every host the vault links a PDF on is on the
  proxy's allowlist (`examPdf.test.ts` reads every `Resources/` page to hold it there), and
  the resource cards on both shelves carry a **PDF** pill (`PdfPill`) for such a source.
  And the study guide header's **info button** (`components/wiki/ExamSittingInfoButton.tsx`),
  which lays the selected sitting's dates out as a timeline — see "The sitting's details".

Other important `lib/` modules:
- `parser.ts` / `questionParser.ts` — questions as data: `parser.ts` is the `Question` type and
  what is done with one (marking, `questionCredit`, `filterQuestions`), `questionParser.ts` reads
  question markdown (frontmatter + body) into `Question` objects (`parseQuestion`,
  `parseAllQuestions`). They are split because the second carries the YAML reader (front-matter →
  js-yaml), which the first paint has no use for. **Read the bank through
  `lib/parsedQuestions.ts`**, asking for what the surface needs: `loadQuestions({ exam })`, `{ ids }` or
  `{ concept }` (hooks: `useExamQuestions`, `useScopedQuestions`, `useQuestionBank`) downloads only
  those exams' banks, and gives whole banks to filter; `loadConceptQuestionCount` downloads none.
  `loadParsedQuestions()` is every exam's, 9 MB, only for a surface that looks across them all (the
  one search, Craft, Battle): it fetches the bank and the parser together
  and parses once per session; never `fetchAllQuestions().then(parseAllQuestions)` again in a new
  surface — each copy is another parse of four thousand questions on the reader's phone.
- `sharedQuestions.ts` — **a question served to a second exam** (content plan D54):
  `scripts/shared_questions.json` is the reviewed list (bank label → question id → objective and
  concepts there), and `loadParsedQuestions` adds each as a copy in that exam's bank under its own
  id (`cas5-2019s-q3@exam-6u`, `shared_from` naming its exam). Anything filtered to an exam sees the
  copy; anything across exams leaves it out (`filterQuestions` with no exam, `matchesFacets`,
  `hasQuestionPage`), so a new surface that walks the whole bank must too. The readiness check
  counts it (`shared_bank`). Pure and tested.
- `verification.ts` — the app-side read half of **VERIFY** (`docs/verification.md`): parses the
  `verification:` block off any content file (`parseVerification`, and `Question.verification`
  via `questionParser.ts`), parses a sidecar log (both readers of raw text, which need the YAML
  library, live in `verificationParse.ts`), and decides what the **Fact Check** badge says
  (`factCheckBadge` → `components/FactCheckBadge.tsx` → `FactCheckPanel`; on a concept or
  resource page the way in is the *Fact Check* item of the action menu (a concept's **more**
  button), on a question it is
  both the explanation panel's badge (outside a quiz; a quiz's own feedback carries none) and the
  verdict row in the **Question info** sheet, which a quiz opens from More, and on
  an exam page it is the **Fact Check** row at the page's foot). The panel leads with
  the verdict and one sentence (`factCheckOverview`: checked when, against how many sources,
  what is open), then folding cards — **Open issues** (unfolded), **Checked against**,
  **Check history** (each pass, `summarizeLog`'s `checks`), Fixed, Notes, and on a question
  **Answerability** (`components/AnswerabilitySection.tsx` over `lib/answerability.ts`): the
  answerability check's history from the bank's committed record, fetched when the panel opens.
  It leads with where the question stands **now** — the verdict in its header, each requirement's
  state today (`requirementNow`: closed by a resolution, or brought into reach since by a retag or
  the exam's own syllabus pages, D30) — then the check as it found things, and every
  `resolve` / `not-required` since. `answerability.test.ts` holds it to the gate: on every ready
  exam, every served question reads Answerable.
  `summarizeSource` and `summarizeLog` are what keep it short — the first cuts an auditor's
  citation into the source's name, the chapters/pages checked and its link (the sha256 never
  reaches the screen), the second splits the log into Open / Fixed / Notes and folds each
  resolution into the finding it closes;
  On a concept page and in the reader, the more menu's Fact Check row turns on **Fact Check on
  the page** instead: the article's text marked green (checked and unchanged since), yellow
  (written after the check, or never checked) and red (a sentence an open finding is about),
  the strip's ⓘ opening the record (`lib/factCheckMarks.ts`, `hooks/useFactCheckMarks.ts`,
  `components/wiki/FactCheckLayer.tsx`; docs/verification.md, "Fact Check on the page").
  `lib/factCheckTone.ts` is the feature's one palette (tinted surface + icon per tone, and the
  severity → tone map), shared by the badge, the action-menu pill and the panel. Two rules live
  here rather than
  in a surface: an open **critical** finding outranks every other badge state including
  `verified`, and `hasCriticalFinding` is what makes `filterQuestions` keep such a question out
  of quiz sessions — ahead of the `ids` short-circuit, so a saved mistake-review link can't
  serve one either. Sidecar logs are deliberately *not* bundled; the panel fetches one on
  demand through `github.ts`.
- `reportIssue.ts` — the panel's **Report** flow as data: the category catalogue (split by
  question vs page), the three steps of `components/ReportIssueModal.tsx` (category →
  description → what happens next; no consent is asked before the reply), and the credit
  name (display name, never the email). A category value must also be in the
  `content_reports_severity` CHECK constraint and in `SEVERITY_HINT` in
  `scripts/sync_reports.py`; `reportIssue.test.ts` reads both. **Replies**
  (`lib/reportReplies.ts`): an admin (`report_admins`) answers from the inbox,
  `/you/reports/inbox`, the `report-reply` edge function emails it, and the reader reads it
  under You › Your reports (`/you/reports`) and chooses to publish it named, anonymously or
  not at all; `sync_reports.py` takes only the published. See `docs/verification.md`,
  "The reader's write path".
- `vaultMath.ts` — normalises the vault's math delimiters into the shapes `remark-math`
  can tokenise. The content is authored for Obsidian, whose math parser is looser: an
  escaped dollar inside inline math (`$\$400$` — currency is everywhere in ratemaking
  examples) closes the span early and swallows the rest of the sentence as italic "math",
  and a multi-line `$$\begin{align*}` block whose fence is not alone on its line loses the
  `\begin` as fence *meta* and runs to the end of the page. Both render as red KaTeX error
  text. `normalizeVaultMath` is applied by `WikiArticle` and `MarkdownText` before parsing;
  it only ever moves delimiters, never edits a LaTeX body, and is idempotent. Write the
  vault the Obsidian way — this module is what makes that render. Its last pass,
  `formulaBoxes.ts`, gives **every equation its own formula box**: a `> $$…$$` box holding
  several equations (more `$$` lines, or `a = 1, \qquad b = 2` on one line, or an `aligned`
  block whose rows each have their own left-hand side) is split at render time — never in
  the vault, so no page's fact check goes stale. It splits only at top-level separators, only
  between pieces that each carry an `=`, and keeps an index range (`k = 1, 2, \ldots`) and
  anything with an implication arrow whole; `formulaBoxes.test.ts` holds it to the vault.
  Because a one-line `$$…$$` parses as *inline* math, KaTeX would typeset every formula box in
  text style (a small ∫ with its limits beside it, shrunk fractions); `displayMath.ts`
  (`remarkDisplayFormulaBoxes`, after `remark-math` in `WikiArticle` and block `MarkdownText`)
  prefixes `\displaystyle` to every `$$` span written on a line of its own, and breaks the line
  either side of one that shares a paragraph with prose or with more lines of working.
- `wikiParser.ts` / `wikiIndex.ts` / `wikiExtract.ts` — parse wiki pages, build search index, extract syllabus structure
- `conceptMatch.ts` — resolves concept name variants/aliases to a canonical slug (`slugForLink`)
- `examStatus.ts` — how far along each exam's material is, keyed by exam_progress key:
  `ready` (an exam that passes all eight gates of `scripts/publication_readiness.py --check` —
  **P and FM today**: the twelve that were — P, FM, FAM, SRM, MAS-I, MAS-II, the three DISCs and
  Exams 5, 7 and 9 — went back to beta on 2026-12-07, when the concept pages rewritten since
  2026-11-06 had lost their fact checks (G4) and the quotes the answerability record leans on (G8);
  each is promoted again once `--check` passes, P on 2026-12-19 and FM on 2026-12-26),
  `beta` (the other ten, Exams 6C, 6U, 6I and 8, the FSA pathway's 23 courses, keyed `FSA-GH101` etc.,
  the CIA's F1PC, F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET, F1FIE, F2FIE and the ACIA Capstone,
  ASTAM and ALTAM, from their sample sets and
  released papers, PA and ATPA — their banks the vault's own questions, since both are sat as
  projects — and PCPA) or `development` (Exam 6T, the CIA's other requirements — and the **non-exam
  requirements**: the three VEEs (`VEE-MS`, `VEE-ECON`, `VEE-AF`), the SOA's e-learning modules
  PAF, ASF, FAP and DMAC (`FSA-DMAC`), its APC and FAC (`FSA-FAC`), and the CAS's Course on
  Professionalism, page id `COP`, still keyed `CAS-APC` because readers' progress is stored
  under it — a syllabus outline with no question bank yet). Exam 6T is the CAS's credit for
  the Actuarial Institute of Chinese Taipei's Exams 6GA3 and 6GB3, not a CAS sitting. The DISCs publish no papers — The Institutes sells their sample questions —
  so their banks (`exam-disc-da` / `-rm` / `-ia`) are the vault's own, written for
  the DISC campaign (`docs/content-plan.md`, Appendix A.2). PCPA's first part is a
  40-question exam the CAS publishes nothing for, so its bank (`exam-pcpa`) is questions shared from
  other banks (`sharedQuestions.ts`) and the vault's own (`pcpa-an-001` …). No exam is exempt from having questions. The CIA's own requirements are keyed under the body —
  `CIA-F1PC`, `CIA-PC-M1`, `CIA-ACIA-CAPSTONE` (`wikiExamIdToProgressKey`) — with their own
  ACIA and FCIA tracks in `data/tracks.ts` (the FCIA's five specialty tracks as pathways,
  `electiveSlots: 5`). Exam 6's variants share `CAS-6` but not a status, so a surface that knows
  which page it is drawing passes the page's id too (`examStatus(key, '6U')`, the id from
  `examPageIdFromFile` in `lib/examMenu.ts`); with no id, `CAS-6` reads as beta. A beta exam
  promoted before all its readings had `Resources/Books/` pages carries
  `"source_pages": "partial"` in `scripts/exam_catalog.json`, and `syllabus_lint.py` warns
  about a missing source on it rather than failing — drop the key once the pages exist. No
  exam carries it today (Exam 9's and then Exam 8's readings all have pages). The DISC pages
  (`DISC-DA (CAS).md` …) transcribe The Institutes' course syllabi, which carry no
  section weights — `"weighted": false` in `scripts/exam_catalog.json`, and the app counts
  each topic equally. The one definition; the exam rows on both tabs dim
  those exams under a dashed *In Development* tag instead of a Beta one (`components/ExamRow.tsx`),
  the exam page shows the amber *In Development* banner (`WikiFloatingSearch`), and Add an exam uses it (together with "does
  the vault have an `Exam *.md` page at all?") to decide which exams get an **Add** button.
  Move an exam out of development here (and in `scripts/exam_catalog.json`, which
  `lib/examCatalog.test.ts` holds to it), not in the surfaces — and add it to the DEFAULT
  track in `data/tracks.ts`, which `data/tracks.test.ts` requires to offer every studiable
  exam. The quiz builder offers any exam with a question bank (its hand-kept `QUIZ_EXAMS` in
  `lib/quizBuilder.ts`, a practice exam's shape — length or points, formats, section weights — in `lib/practiceExam.ts`) and would show an
  in-development one dimmed, under the same dashed *In Development* tag. Exam 6's regional variants share the
  `CAS-6` progress key and two have banks, so `bankLabelFor` in `lib/examIds.ts` binds
  the 6C syllabus to `Exam 6C`, the 6U one to `Exam 6U` and the 6I one to `Exam 6I` (6T stays unbound) — read a
  syllabus's bank label through it (or `questionExamLabel`), never through
  `EXAM_ID_TO_LABEL[progressKey]`, which names only Exam 6C; `labelsForExamId('CAS-6')` is
  all three, for a store filed by label (`quiz_sessions.exam`). The credential tracks in
  `data/tracks.ts` list ~50 requirements and the vault has a page for every one of them
  (a syllabus page, `isSyllabusPage`), but most are still in development, so
  an exam can be tracked on a credential path without being studiable — `data/tracks.test.ts` pins the
  DEFAULT track (what a new account lands on) to exams that *are*.
- `data/tracks.ts` — the credential tracks. Each associate credential's sections run
  **Preliminary Exams → Exams → `MODULES_AND_COURSES` → `VEE_CREDITS`** (the two
  `NON_EXAM_SECTIONS`: what the body requires but doesn't call an exam — the DISCs, the SOA's
  modules and ATPA assessment and the professionalism courses under the first, the VEEs under
  the second). The FSA puts what every pathway shares first (its Modules and Courses — DMAC and
  FAC — then Cross Practice) and then its six practice areas, marked `pathway: true`, which the
  Study Guides page draws together under a *Pathways* heading as a grid of small lists; the FCAS
  lists its ACAS requirements in one collapsed section and so has no group of its own. The Study
  Guides page (`pages/wiki/WikiHome.tsx`) draws a credential in chunks, one heading per section,
  when it has electives or a non-exam section, and titles a non-exam requirement's row without "Exam"
  (`requirementDisplayName` in `lib/wikiRoutes.ts` — `examDisplayName` keeps "Exam DISC-DA",
  which is the DISC banks' quiz label).
- `examGuides.ts` — turns the tip pages the build collects out of `Guides/<exam page>/` into
  one guide per exam, in the reading order their `order:` frontmatter authors (a page with
  none sorts last rather than into the middle of the run). Pure and tested;
  `data/examGuides.ts` applies it to `virtual:exam-guides`. **Nothing renders it today** —
  the exam page's *How to Study* card was removed — but the content, the bundle and the
  `kind: 'guide'` walk in the concept popup are all still here, so resurfacing it is a
  matter of adding a surface. Every tip ref carries an explicit `path` — "Scoring" is a page
  under every exam, so only the folder says which one to fetch.
- `examColors.ts` — the **exam accent colour**: one hue per exam, stepping chromatically
  around the wheel from blue at Exam P to red at Exam 9, so the colour says where on the
  ladder an exam sits. Pure and tested, and it paints nothing itself —
  `examAccentStyle(examKey)` hands back four CSS custom properties (`--exam-accent`,
  `--exam-accent-muted`, `--exam-accent-soft`, `--exam-accent-vivid`) to spread onto whatever
  element scopes the exam. The first three are translucent or mid-lightness so they wash over
  either theme; `--exam-accent-vivid` is the opaque fill for a shape carrying white text.
  Anything that needs an exam's feature colour should read it from there rather than growing
  a second palette. **Every ready or beta exam has a colour** (the test fails otherwise), so promoting
  an exam to beta means adding it to its **series** (`EXAM_SERIES`: the DISCs, Cross Practice, each
  practice area's fellowship exams at the SOA and at the CIA). A series is one hue that only gets
  brighter, first exam darkest; PCPA sits between Exams 5 and 6. Requirements still in development get
  `undefined`, not a colour. `compareExams` is "earliest exam": the ladder's first. See
  `docs/style-guide.md` §2.3.
- `examLogo.ts` — the **exam logo**'s monogram: an exam key cut down to something that fits a
  square (`MAS-I` → `MAS` over `I`, `CAS-5` → `5`) and the type scale that says how big it may
  be drawn, as a fraction of the tile's edge. Pure and tested; the tile itself is
  `components/ExamLogo.tsx`, filled with the exam's own `--exam-accent-vivid` so a row of
  logos also reads as the ladder. The tile's *shape* — the three edge lengths and the radius
  that tracks them — is one level down in `components/LogoTile.tsx`, shared with the Study
  Guides page's general-guide card, which carries an icon in the same `lg` tile so a guide
  and an exam lead their cards with the same object. It leads every exam row on the Study Guides and Quiz
  tabs (`components/ExamRow.tsx`), and it is branding rather than information — the row's title
  names the exam, so the tile is `aria-hidden`. See `docs/style-guide.md` §2.3.
- `quizResume.ts` — **a quiz outlives its page**: the session lives in `stores/quizStore.ts`
  (including the timed quiz's clock, the unconfirmed answer and whether the pre-quiz concept
  list was read past), so a reader can leave `/quiz` mid-question — to look something up —
  and come back to the same question with their answers intact and the clock still running.
  The rules are here: what counts as *in progress* (started, not finished), and that opening
  `/quiz` **at the URL the session was started under** resumes it (the pill's Return, or the
  browser's Back) while any other URL starts a new quiz. `components/QuizResumeButton.tsx`,
  mounted once in `App`, is the **Return to quiz** pill on every other page — position,
  timer when timed — which opens a choice of **Return** or **Leave** (`leaveQuiz`, the same
  discard the quiz page's Quit does). **A reload keeps it too**: the session is written to
  localStorage as it changes (`savedSession` / `restoreSession`, the questions under their own key
  so an answer rewrites only the small record) and read back when the store is created, so a
  refresh lands on the same question with its answers, unconfirmed answer and clock. The quiz screen has no navigation of its own, so its
  leave dialog's **Come back later** is the way out that keeps the quiz open for the pill. It is still chrome in a page move (`paper-resume`) and
  rides above `--action-bar-height` / `--concept-split-height`, in the **resume dock**
  (`components/ResumeDock.tsx`) it shares with Quiz Battle's **Return to lobby** pill — a
  ready player's place in the battle queue outlives the lobby screen the same way
  (`lib/battleQueue.ts`, `stores/battleQueueStore.ts`, `e2e/battle.spec.ts`). One trap, commented in
  `Quiz.tsx`: after Quit resets the store the page is still mounted until the (deferred)
  route change lands, so the start effect is guarded or it would draw a phantom new quiz.
  Pure and tested; the flow is `e2e/quiz-resume.spec.ts`.
- `revealMode.ts` — **when the answers show**: `'during'` marks and explains each
  answer as soon as it's confirmed, `'end'` holds the lot back for /review. The quiz
  page has always read a `reveal` search param; this module is the reader's side of
  it — the *Show answers after each question* switch in the quiz setup popup
  (`components/practice/SetupSheet.tsx`, opened by any pill on Practice's quiz card; a Practice
  Exam's and a past paper's popups carry the same three switches), remembered per mode in localStorage. The defaults split (`DEFAULT_REVEAL`) because the two modes are for
  different things: a quiz is practice *with* feedback (`during`), a practice exam is
  a rehearsal of the sitting (`end`). Reveal is a *choice*, not a property of the
  mode — `Quiz.tsx` gates `showExplanation` on the choice alone, so a practice exam
  run for feedback reveals and a quiz run as a dry run doesn't. A launch surface that
  sets no `reveal` param gets the saved choice rather than a hardcoded `during`.
  With `'end'` the right-answer chime is silent too — it would give the verdict away
  (`docs/sound-design.md` rule 7). Pure and tested (the storage read/write wrap pure `revealFromStored` /
  `storedWithReveal`).
- `conceptMentions.ts` / `quizConceptLinks.ts` — **concepts in a question, tappable**: a concept
  the question is tagged with (`wiki_link`) and writes out in its stem or a part's ("the concept
  of materiality") is wrapped by a rehype plugin in a `button.concept-mention` carrying the study
  guide's `data-wikiref`; a tap opens it in `ConceptPopup` and the popup walks every mention on the
  card (`mentionWalk`, walk kind `question`), highlighting and scrolling each one through
  `hooks/useConceptHighlight.ts` — the hook `WikiArticle` uses for the same thing. Only words already
  on screen are marked. On by default for a quiz, off for a practice exam — the setup sheet's
  *Tap concepts to read them*, per mode, riding the URL as `links=1`/`links=0`. The quiz's **Question info**
  panel's concept rows open the same popup. Pure and tested.
- `quizBuilder.ts` — the **quiz builder** (the Quiz screen, `pages/Landing.tsx`) as data: the
  exams it offers and their track headings (`QUIZ_EXAMS`, `quizTrackGroups`), an exam's
  concepts in syllabus order and grouped by objective, today's plan's pool
  (`todaysPlanSelection`), the pool each source covers (`builderPool`), the draw's size and
  signature, and the `/quiz` address every launch writes (`quizLaunchUrl` — each kind keeps
  its key order, since a quiz resumes by its address). The page holds only the state that
  joins it to what it draws: `components/practice/` (and the Games row, `components/landing/`).
  **The Quiz screen** (`docs/redesign-spec.md` §7a, built as Phase G; its own screen since X12) opens on the exam in focus
  (`useQuizExamScreen`, `practiceTopic` in `lib/practiceHome.ts`: `?topic=`, else the exam in
  focus; the exam at the top is the exam switcher, and the old exam list is gone; the top row's magnifier opens the search on the exam's questions): `QuizCard`, the reader's quiz as an
  outline (the count between a minus and a plus, typed when pressed, the time it should take, two
  buttons — **Topics**, saying the topics picked, and **Settings**, with no count on it
  (`settingPills`; simplified 2026-12-14, count removed 2026-12-19) — **Shuffle**, which draws the questions now at random
  (`drawIdsAtRandom`), lists them and is what Start then sits (a stored-ids launch; any change to the card
  clears the draw), and Start, the page's one filled
  button); then rows for **Practice Exam** and **Past papers** (`/papers`, `pages/PastPapers.tsx`; or
  **Sample questions**, a popup, for an exam with no released sittings). Each
  opens its own `StartPopup` (`SetupSheet.tsx`, a black popup): **Topics** the learning objectives as
  checkboxes with their question counts (`topicQuestionCounts`, `toggleTopic`; a chevron unfolds a
  topic's concepts), **Settings** difficulty as three buttons with counts, the **All / Not tried /
  Tried** box for a signed-in reader (`keepsTried`, `triedCounts`, remembered in localStorage) and
  three switches; each with its own Start. Today's
  Study Plan has no tile here; the page still launches the session Today's Start hands over
  (`useDashboardAutostart`, `useTodaysPlanQuiz`). What the card says is `lib/quizSetup.ts` and
  `lib/practiceHome.ts`. Pure and tested; the flows are `e2e/quiz-format.spec.ts`.
- `quizDifficulty.ts` — the quiz builder's **difficulty multi-select** (the setup sheet, the
  card's quiz only): Easy / Med / Hard, any combination, at least one ticked. It is a *filter* —
  an unticked level is out of the pool, so the setup card's count, the count clamp and
  Today's Plan pool all move with it (`inDifficultyLevels`, the quiz builder's `inLevels`), and each level
  shows how many questions it holds. It rides the URL as `levels=easy,hard`
  (`QuestionFilter.difficulties`, applied by `filterQuestions`; omitted when every level is
  ticked). The module also keeps the older weighted *lean* (`drawByDifficulty` /
  `orderByDifficulty`, a 0–1 target) that Quiz Battle draws with, and that an old
  `level=0–100` link still applies. Pure and tested.
- `quizTiming.ts` — **Timed** quizzes: the per-exam pace table (transcribed from each exam's
  `Guides/<exam page>/Format and pacing.md` — per question for the MC papers, per *point* for
  Exam 5), the set's time budget (`timeAllowanceSeconds`, null rather than invented for an
  exam with no pace), and the per-mode stored choice. The setup sheet's *Timed* switch sets
  `timed=1` (and the setup card's time estimate is this pace, `estimateSeconds` in `lib/quizSetup.ts`); `components/QuizTimer.tsx` counts down in the quiz header from the first
  question (not the pre-quiz concept list), goes amber in the last tenth and counts the
  overrun in red rather than ending the quiz. Pure and tested.
- `writtenAnswer.ts` — the **written parts** of a long-answer question (`answer === ''`: a CAS
  essay or calculation part the reader marks against the sample answer). `splitSampleAnswers`
  cuts a part's sample answer into the separate answers the examiners printed — `Alternatively:`,
  `Or:`, a lead-in such as `Alternatively, with phasing:`, `Sample Answer #1` and `Accepted Answer 2 — <title>` headings (the title kept) — so
  `components/AnswerReference.tsx` can draw each as its own card inside one *Sample answer*
  panel, with the examiner's report a card of its own. A bare `or`, and an alternative *inside*
  one section of a sectioned answer, split nothing: both are used within one answer as often as
  between two. `ungradedWrittenParts` is what makes Next (or Finish) on a question with written
  parts still ungraded open `components/GradePartsDialog.tsx`, which takes the grades right there
  (`components/SelfGradeButtons.tsx`, the one Full / Partial / None control, in green, amber and
  red, each button saying the points it gives) — only
  while answers are revealed as the quiz goes. The grades are recorded (`manualGrades`) and
  scored: `questionCredit` counts a self-graded written part like a keyed one (full, half, none),
  each part weighted by its points, leaves an ungraded one out, and gives a question with nothing
  graded no credit — never a free "correct"; the store's `effectiveIsCorrect` is that credit at 1.
  The results screen weights each question by its `points` too (`quizPoints` in `lib/quizScore.ts`).
  Pure and tested; the flow is in `e2e/quiz.spec.ts`.
- `numericCheck.ts` — the **suggested grade** for a written part's final figure
  (`docs/answer-checking.md`): the reader's last figure (`finalFigures`) against the part's
  `### Answer` line (`keyFigures`) or where each sample answer ends, read through markdown and
  LaTeX with labels — AY 2012, 36 months, `($000)` — left out (`parseNumbers`). Within 0.5% is a
  match (Full), within 3% close (Partial), else None against a key and nothing against
  a sample. `components/GradeSuggestion.tsx` says why, as `SelfGradeButtons`' `hint`, and the
  suggested button is outlined until the reader picks — it never grades for them. No model.
  `numericCheckVault.test.ts` holds every key to checking as a match against itself. Pure and tested.
- `essayChecklist.ts` — the **essay checklist** (roadmap L14, `docs/answer-checking.md` layer 2):
  an essay part's sample answer cut into points where its text already breaks — a top-level
  bullet or numbered item, a paragraph of prose — with headings, lead-ins, formulas and short
  labels left as text and the "Other acceptable …" paragraph a box that stands in for a point
  (`sampleChecklist`); a heading over candidates' responses ("Sample responses:", "Responses for
  Model 1") makes its list a **pool**, any one (or the heading's or stem's count) making the point.
  Where the examiner's report lists what full credit needed ("Candidates were expected to:", "Any
  two of the following received full credit:"), that list is the checklist instead (`reportRubric`,
  its boxes in the Examiner's report card, ticks under `RUBRIC` from `lib/checklistKeys.ts`). The reader ticks what their answer makes (`components/SampleChecklist.tsx`,
  inside `SampleAnswerCards`; ticks in `stores/checklistStore.ts`), and the ticks suggest Full
  credit or Partial against the sample the answer covers most of, as many points as the stem asks
  for (`askedFor`, `checklistSuggestion`). `essayChecklistVault.test.ts` holds every cut to keeping
  every word of the sample (and of a report used as the rubric). With `numericCheck.ts` it is one lazy chunk, `lib/answerChecks.ts`,
  fetched by `hooks/useAnswerChecks.ts` when a written part is locked in — keep both off the first
  page's bundle. Pure and tested.
- `quizBankInfo.ts` — what the quiz builder's **info button** (`components/QuizExamInfoButton.tsx`,
  in the exam's strip — the study guide's strip, less the version menu and syllabus) says about
  one exam's bank: how many questions a quiz can draw, where they came from (the exam's own past
  papers with their sittings and span, the body's published samples, questions moved here from
  another exam's paper, the vault's own), how many are kept off-syllabus, and the real paper's
  length and time per question or point from `quizTiming.ts`'s pace table — none for an exam
  with no pace on file. Pure and tested.
- `questionAttempts.ts` — turns a learner's per-question response tally (`hooks/useQuestionAttempts`,
  backed by `question_responses`) into the display state every question list shows: attempted or not,
  and how many attempts were successful vs unsuccessful. Rendered by `components/QuestionAttemptBadge.tsx`,
  which is the single chip used by the Search page, the quiz floating search and the concept question
  browser — add it to any new surface that lists questions rather than
  writing a new chip. Attempt history is server-side only, so signed-out viewers pass
  `showNew={false}` (via the hook's `tracked` flag) and see no chip instead of a false "Not attempted".
- `questionPreview.ts` — the collapsed preview every question list shows: a few lines of the
  question's *prose*, not six words of it. A stem is prose wrapped around data, so the
  flattening drops the tables, images and fenced blocks (keeping their captions, which is
  the part that says what the data is), turns list markers into bullets, strips emphasis so
  a surface can cut the text at a search match and `<mark>` it, and marks anything dropped
  or cut with an ellipsis. `stemSnippet` windows onto a match that falls past the preview;
  `questionPreview` falls back to the first *part* of a multi-part question whose stem is an
  empty preamble — those rows previewed nothing at all before. Read by
  `components/QuestionSearchRow.tsx` (clamped to three lines) and the Search page.
- `questionFilters.ts` — the filters **every list of questions** offers — Difficulty,
  Type (multiple choice, short answer, written — `QUESTION_TYPE_LABELS`, which the quiz's Info
  panel names a question's type with too), Concepts, Source, Exam and Sitting — as one definition: what each matches, the options each
  offers over a pool (with the count choosing it would leave, the other filters applied),
  and `splitSearchFilter`, which turns the quiz builder's exam and past paper into the
  search panel's *starting* Exam / Sitting choices rather than a narrowed pool (a panel
  scoped to one exam hid its Exam filter). One rule lives here rather than in a surface:
  once an exam is chosen, a sitting means that exam's paper, so a question carried over
  (`originally_exam`) is on none of its sittings — `filterQuestions`' rule for the shelf.
  Drawn by `components/QuestionFilterBar.tsx`, the one filter row used by the quiz search
  panel, the concept question browser (Type + Source + Exam + Sitting)
  and the Search page (Type, Source, Sitting); Source, Exam and Sitting are always on screen,
  Sitting disabled for an undated pool. Add it to any new surface that lists questions.
  Pure and tested.
- `questionPublisher.ts` — who published a question, the **Source** filter's values:
  `SOA`, `CAS` or `Actuarial Notes`. A past paper's question is its examining body's (the
  body of `originally_exam` when the material has moved — `EXAM_BODIES`, held to
  `scripts/exam_catalog.json`'s `body` by `examCatalog.test.ts`); the undated Exam P / FM
  questions are the SOA's sample sets, filed as `p-<n>` / `fm-<n>` for sample question n;
  and the vault's own questions are known by id rather than by a frontmatter key, which
  would stale every fact check on them (P4): the first Exam P set by list
  (`VAULT_QUESTION_IDS`, `p-901`–`p-964`), everything since by shape — the bank's prefix,
  `-an-`, a number (`masi-an-001`, `VAULT_QUESTION_ID_RE`). `questionPublisher.test.ts`
  holds the list to the bank both ways (every listed id is an undated question not checked
  as the SOA's, and every unlisted undated question with a fact check cites the SOA sample
  question its id numbers) and fails a dated `-an-` question. Write a new original question
  with the **question-writer** skill (`.claude/skills/question-writer/`), under an `-an-` id.
- `questionSource.ts` — where a question came from, for the **Question info** sheet
  (`components/QuestionInfoDialog.tsx`: in a quiz, a row of the question screen's More menu; on a
  question list's row, `components/QuestionInfoButton.tsx`): the sitting it
  was sat on, the published paper behind it (`data/examPdfLinks.ts`), and its vault file —
  recovered from the `verification:` block's `log:` path, since the build collects question
  *contents* and an id doesn't map to a filename. Provenance is read off the frontmatter,
  never inferred: an undated question says it names no sitting rather than being attributed
  to a paper, and a question re-tagged onto another exam keeps its original exam's paper.
  The panel hides topic / objective / difficulty until the answer is in, for the same reason
  `QuestionCard` does (`showMeta`). It also carries the question's **Fact Check** row: the
  same verdict, opening the same `FactCheckDialog`, because "where did this come from" and
  "has anyone checked it" are one question asked twice, and it is reachable while the question is still live. In a
  quiz it is the only way to the question's Fact Check.
- `factCheckSources.ts` — the sources a page was fact checked *against*, for the Fact Check
  panel's **Checked against** shelf (`components/FactCheckSources.tsx`). `summarizeSource`
  (in `verification.ts`) cuts a citation into the work's name, the chapters/pages the claim
  was checked on and its link, dropping the sha256; this module finds the vault's own page
  for the work, matching against every reading of every exam page (`syllabusSourcePages`
  over the bundled exam pages) on *words*, since the two are authored independently — the
  vault files `Basic Ratemaking (Werner - 2016)`, an auditor writes "Werner & Modlin, Basic
  Ratemaking (CAS, 5th ed. May 2016)". The match is one-directional and strict — every word
  of the page's title must appear in the citation — so a citation that names something the
  vault has no page for is drawn from the citation alone rather than matched to a book it
  isn't. Rendered as the same `ResourceMetaCard` a resource page leads with, with the
  locator as the card's `note`. See `docs/verification.md`.
- `resourceExams.ts` — which exam(s) a resource is a syllabus reading for. A
  `Resources/Books` page names no exam; the relationship is authored the other way round, in
  each exam page's `Source Material` callout, so this module inverts those callouts into a
  resource-name → exam-labels map. It is built once at bundle time (`vite.config.ts`) and
  hung on the wiki index's `document` items as `exams`, which is what lets a resource card
  lead its pill row with **Exam P-1** / **Exam MAS-I** without re-reading every exam page.
  Imports are relative, not `@/`-aliased — the vite config pulls it into its own Node graph.
- `resourceFilters.ts` — the **Resources** page (`/wiki/resources`, `pages/wiki/WikiResources.tsx`),
  the Study Guides tab's second page: every `Resources/Books` page as one shelf, filtered by
  **Exam**, **Publisher** and **Year**. This module is what each filter matches (the index
  item's `exams`, `publisher`, `year` — a page that names none is under none), the options
  each offers with the count choosing it would leave (the other filters applied, OR within a
  filter, AND across them — `questionFilters.ts`'s rule), and the URL the choice rides
  (`?exam=…&year=…`, so Back and Learn's return keep it). Drawn with the question
  lists' `MultiSelectDropdown`. Both pages are in Learn, and Resources is a row of Study Guides'
  home. Learn itself returns to the page last read there from another
  place and leads to its home from inside it (`learnTarget` in `lib/places.ts`); a question's page and
  a page opened as a search result are never that remembered page (`remembersWikiPlace`,
  `FROM_SEARCH`); which one a path is under is `studyGuidesSection` in `wikiRoutes.ts`
  (a resource page is under Resources, an exam or concept page under Exams). Pure and tested.
- `resourceVintages.ts` — the Resources page's **Vintage** filter: with exactly one exam
  chosen, which *edition* of its syllabus the shelf shows (the newest by default, so a
  retired reading an exam page keeps for the record is off it), and what that edition
  **added** and **dropped** against the one before. Additions are **always** marked (green
  ring, a fixed *Added N* count under the filter row — not a toggle: switching it off left
  the additions leading the grid with nothing saying why); **Dropped** is the one toggle,
  putting the dropped readings back on the shelf (red ring, struck title) to be seen. The
  changes lead the grid. The editions are
  `data/syllabusVintages.ts`: per exam, newest first, each edition's document (URL and the
  version line it prints — CAS overwrites outline files in place) and its diff; the newest
  edition's list is the exam page's Source Material and every earlier one is walked back
  through the diffs. **Transcribed, never constructed** — an edition is listed once its PDF
  has been read, and one that's no longer published is absent. `syllabusVintages.test.ts`
  holds the table to the vault. Rides the URL as `?vintage=…&changes=dropped`.
  Pure and tested.
- `copyPlaces.ts` / `bookOffers.ts` / `amazonPrice.ts` — the *Get a copy* menu
  (`components/wiki/GetCopyMenu.tsx`, also the Store's "Where to get it"). `copyPlaces.ts` is the
  places, grouped Borrow free (WorldCat), Buy new (The Actuarial Bookstore, only for a book it stocks,
  with its prices and availability transcribed with the day read; Amazon), Ebook and preview (Google
  Books) and Used and compare prices (AbeBooks, BookFinder), every one a search on the ISBN, each led by
  the place's own logo from `quiz/public/copy-sources/`. It opens the redesign's `Popup` (outlined
  `ListPanel`s, no fills). Its country row (`COUNTRY_CODES`: every ISO 3166-1 country and territory
  plus Kosovo, named by `Intl.DisplayNames` in English and the reader's language; `NATIONAL_STORES` the
  ones with their own Amazon or AbeBooks site, the rest sent to the .com sites in USD;
  `hooks/useCopyCountry.ts`: guessed from the time zone, never a location request, changed from a
  searchable list, kept in localStorage and on the account as `user_metadata.copy_country`, which wins
  on sign-in) swaps in the national sites and
  prints a foreign currency as such (US$ / CA$). `bookOffers.ts` reads `quiz/api/book-offers.js`
  (Google Books, server-side: the ebook's price in that country and how much can be previewed, only for
  the volume carrying the ISBN). A row with no known price shows none. `amazonPrice.ts` is the **Amazon
  price** on the amazon.com row. The price comes from
  `quiz/api/amazon-price.js`, which asks Amazon's **Creators API** with an Associates account's
  credentials (Vercel env: `AMAZON_CREATORS_CREDENTIAL_ID` / `_SECRET` / `_VERSION`,
  `AMAZON_PARTNER_TAG`); with none set it answers `price: null` and the row is the plain ISBN
  search. Rules from Amazon's licence that the code keeps: a price only for an item carrying
  the page's own ISBN, the vended detail-page link used untouched, an hour at the CDN and
  nothing cached in the browser, and the "as of" stamp, disclaimers and associate disclosure
  beside any price (the wording is pinned by `amazonPrice.test.ts`).
- `storeKit.ts` — the Store's **exam kit** (`docs/store.md`, "The kit"): one exam's shelf as
  steps (register → calculator → learn → practice → review), what the kit costs (`kitCost`:
  the fee plus the lowest price of each product chosen), a step's products filtered and sorted
  for the chooser (`stepKinds`, `stepOptions`), prices on one scale (`priceScale` / `priceBar`,
  shared with the question-by-question comparison), and the reader's choices
  (`hooks/useStoreKit.ts`, localStorage). Drawn by `components/store/ExamKit.tsx` (cost,
  registration's status, a row per step, the aisles as rows, one filled button for the next
  decision) and `components/store/KitChooser.tsx` (a step's products in a popup); pure and tested.
- `apply.ts` / `attemptOverview.ts` / `toolCatalogue.ts` — **Apply** (`docs/redesign-spec.md`
  §7c). `apply.ts` is what the home's cards say: the attempts still open
  (`openAttempts`), each card's count (`projectsCount`, `toolsCount`, `workflowsCount`), the
  recent tools still in the catalogue (`recentTools`) and which of the Tools screen's tabs a
  `?tab=` opens (`resolveToolsTab`). `attemptOverview.ts` is an attempt's overview: the four
  steps and which is current, and the checklist's rows with their figures, held to the Submit
  view's rules (`MIN_BODY_WORDS`, the word and appendix limits, the Tweedie power question
  never counted); `recordTally` counts the report off the record alone, for a surface with no
  workspace open. `toolCatalogue.ts` is the tools the Tools screen lists: every calculator,
  the published tables left to Data Sources. Pure and tested; the flows are
  `e2e/apply.spec.ts`, `e2e/tools.spec.ts` and `e2e/pcpa-project.spec.ts`.
- `store.ts` / `storeBooks.ts` — the **Store** (`docs/store.md`). `store.ts` is its logic,
  pure and tested: the four aisles, the exams the shelf narrows to (`STORE_EXAMS`, in
  ladder order), price printing (`Free` for nothing, "From" over choices), registration
  assembled from `data/examFees.ts` and the sittings tables (`registrationStatus` — a
  deadline transcribed into `examSittingDetails.ts` replaces the sittings row's), the shelf
  (`buildStoreItems`, `storeShelf`, `showcase` one exam at a time up the ladder,
  `registrationUrgency` soonest deadline first), and which calculators an exam allows
  (by the body that sets it; the DISCs, The Institutes' exams, none). `storeBooks.ts`
  runs at bundle time (relative imports, like `resourceExams.ts`): every `Resources/Books`
  Textbook or Casebook with an ISBN that an exam's Source Material lists, with each exam's
  chapters. The authored half is `data/storeCatalog.ts` (sellers, study materials,
  calculator policies and calculators — `storeCatalog.test.ts` holds each offer to its
  seller's domain and each calculator to its line on both lists).
- `pastExams.ts` — the past-sitting shelf behind Practice's **Past papers** row:
  `buildPastExamRows` unions the authored catalogue (`data/pastExams.ts`) with the sittings the
  question bank actually holds, so a released paper that hasn't been imported still lists
  (greyed out, "Not added yet") and a freshly converted one appears without a catalogue edit.
  A sitting is sat in the paper's own order, not shuffled: `inPaperOrder` sorts on the
  number in the question id (`cas5-2019s-q12` → 12), which `useQuestions` applies whenever
  the draw is a sitting — so a converted question's id must keep its `-q<n>` suffix.
  Drawn by `pages/PastPapers.tsx` (`/papers`): one row a sitting, the older ones folded under one
  row (`foldPapers`), and a paper already sat showing its last result as a bar in the answer
  colours — `lib/paperResults.ts`, kept in the browser when a whole sitting is finished as a
  Practice Exam (`keepPaperResult` in `stores/quizStore.ts`). A row opens `PaperPopup`
  (`components/practice/`): the paper's size, the pass rate where one is published, the last
  result, its PDFs and Start Practice Exam. See `docs/mock-exam-browser.md`.
- `conceptPapers.ts` — **a concept on the past papers** (roadmap L22, L23): the **On past papers**
  row of a concept's More menu, on its page and in the reader (`hooks/usePastPapers.tsx`, which
  hands back the row and the overlay it opens, `components/learn/PastPapers.tsx`; no row when
  there is nothing to show). **One exam at a time**: the exam the concept is being read for
  (`conceptExam`, Learning Progress's rule), and only the questions in that exam's bank.
  `conceptPaperSeries` counts how many of the papers the bank holds the concept is on (one
  square a paper), a moved question counted on the paper it was sat on (`originally_exam`), an
  off-syllabus or withheld question left out. `conceptExaminerNotes` is **Where candidates lost
  credit**: the Tutor's `lossPassages`, verbatim, kept only where the words say the sentence is
  about this concept — the part's own prompt names it, or the sentence does (a "Common mistakes:"
  list is cut to the items that name it) — each linked to its question. Read off the bank at
  draw time, so no vault file changes and no fact check goes stale. Pure and tested over the
  Exam 5, 7 and 9 banks.
- `syllabusChapters.ts` — the syllabus's **chapters**: which learning objective each stop of
  an exam page's walk belongs to, read off the page's `[!example]` callouts
  (`buildObjectiveIndex`), and the marks that cut the **concept popup's** progress bar into
  them (`objectiveMarks` → `NavProgressBar segments`). Plumbed as `objectives` through
  `openAt` → `useConceptPopup` → `ConceptPopup`, so a walk down an exam's concepts shows
  which part of the syllabus it is in; a walk with no syllabus behind it (the dashboard, a
  search result) keeps the plain bar. The index has two halves and the popup's mode picks
  one: `byOccurrence` for the document-ordered walk (a *mention* belongs to the callout it
  sits in — keying by first introduction breaks a chapter apart wherever a later objective
  re-uses a concept) and `byConcept` for a walk of concepts. Nothing is inferred — a concept
  outside every callout belongs to no objective and its stretch stays unnamed. `isSyllabusConcept`
  is the shared "this link is a concept, not a source" predicate the exam page walks too, so
  both sides count the same mentions. Pure and tested. See `docs/style-guide.md` §7.5.
- `sittingTimeline.ts` — **one sitting, as a timeline**: the study guide header's info
  button (`components/wiki/ExamSittingInfoButton.tsx`, **Dates and fees** on the exam page, with the version menu at the top of its panel) shows the
  selected sitting's registration dates, window and results in date order, a check on what
  has passed and a countdown on what comes next. This module merges a sittings row's own
  window / registration deadline with what `data/examSittingDetails.ts` transcribes (a
  transcribed one replaces the row's, under the publisher's label) and places today among
  them — at most one step is *next*, none while a window is open.
  It also writes the panel's **status banner** — the headline and countdown
  (`sittingHeadline`: "Exam window open · Closes Nov 15 · 7 days") and the to-scale
  **ruler** under it (`sittingRuler`: every date placed by its distance in days, today
  ticked) — and the rest of the panel is grouped lists (`components/ui/GroupedList.tsx`;
  the fee first and long values under their label, sources folded past two —
  `lib/sittingInfo.ts`). A note about sitting the window itself is the details'
  `windowNote`, drawn under the window's row. Which sitting is selected
  is `hooks/useExamVersion.ts`, shared with `ExamVersionMenu` so the two can't disagree.
  Pure and tested. The drawing is `components/SittingTimeline.tsx`, which the Store's
  registration sheet draws too — its own small module, so the Store importing it doesn't
  pull the info button into a chunk the exam page then waits on. See
  `docs/mock-exam-browser.md`.
- `pdfChapters.ts` — the exam-PDF reader's **chapters**: a document's own outline (the
  bookmarks a viewer shows in a sidebar) turned into the marks that segment the page bar,
  resolved against the document by `hooks/usePdfChapters.ts`. Pure and tested. Chapters are
  *transcribed, never constructed* — the same rule as the pass-rate and examiner's-report
  tables: a document with no outline keeps the plain bar rather than being cut into even
  pieces. See `docs/mock-exam-browser.md`.
- `examPdf.ts` / `pdfViewer.ts` / `pdfjsSetup.ts` — the exam-PDF reader behind the mock-exam
  shelf's **Examiner's Report** button. `examPdf.ts` decides which sources are viewable (the
  same allowlist `quiz/api/exam-pdf.js` enforces) and builds the proxy/download URLs — the page
  can't fetch a publisher's PDF itself, and can't save one cross-origin; `pdfViewer.ts` is
  the pure reading maths: the fits (a document opens with the *whole page* on screen —
  `pageFitZoom`, which is fit-to-width on a phone and well below it on a wide desktop
  panel), the render resolution and pixel budget (a page is drawn at ~216 dpi rather than
  the screen's ratio, so a scan is squeezed less far to fit), and the zoom range —
  whole-page fit up to 4× — with the pan/re-anchor maths behind pinch, ctrl+wheel and the
  `+`/`−` keys (the panel has no zoom control in its chrome);
  `pdfjsSetup.ts` is the dynamically-imported pdf.js instance (the **legacy** build) and the
  URLs of the four asset directories pdf.js fetches at run time — `pdfjsAssets.ts` is the
  shared list, copied out of node_modules by `vite.config.ts`. `wasm` is the load-bearing
  one: CCITT fax and JBIG2 decode through it, so without it every *scanned* page renders
  as a ghost, and pdf.js only warns. The reader itself is `PdfDocumentView` (in
  `components/PdfViewerPanel.tsx`) and it has two frames: `PdfViewerPanel`, in the concept
  popup's shell, mounted **once** at the app root by `components/PdfReaderHost.tsx` off the
  `hooks/usePdfReader.ts` store, for every PDF button outside the popup; and a page of the
  popup's own stack (`components/wiki/PdfPagePanel.tsx`) for a **Read PDF** on a page
  being read *in* the popup, which stacks like a followed link instead of covering the pane
  (`PdfLinkButton`'s `onRead`; see `docs/stacked-pages.md`).
  `components/PdfLinkButton.tsx` is the one PDF button that opens either. The
  rule: *every* PDF the app offers is read in the app, never in a browser tab — the
  past-paper shelf's report and solutions, an exam's syllabus, a resource card's **Read
  PDF**, the paper behind the question in the quiz's **Question info** sheet, and the sources on the
  Fact Check panel's *Checked against* shelf. `opensInReader` (in `examPdf.ts`) decides:
  a plain left click reads here, a modified or middle click stays a link, and a source the
  proxy won't serve is left as an out-link rather than opening a panel that can't load. A
  surface that binds `Esc` or the arrows hands them over while a document is up
  (`useIsReadingPdf()`). Pinned by `components/PdfLinkButton.test.ts`. See
  `docs/mock-exam-browser.md`.
- `pageStack.ts` — the concept popup's **page stack**: which pages a followed link leaves
  open and which one of them is open on screen (one at a time — the rest are folded into
  title bars down the pane). Pure and tested; the store half is `pages`/`pageIndex` in
  `hooks/useConceptPopup.ts`, the rendering is `ConceptPopup` (shell + bars) over
  `ConceptPagePanel` (the open page, mounted per ref, with the scroll memory that lets a
  folded page come back where it was left). A page's **Read PDF** stacks its document the
  same way (`PdfPageRef` → `components/wiki/PdfPagePanel.tsx`), whose own page bar and
  footer stand in for the walk's while it is open. See `docs/stacked-pages.md`. The popup is one store
  for the whole app, so a concept opened outside the wiki (the search, Today, Flashcards, a
  tool) is closed when the reader goes to another page (`closeIfLeft`, called from `App.tsx` on
  every change of path); without it the popup came up again over the next page that mounts it.
- `sheetDrag.ts` — (also the stops of a sheet that is never closed, `hooks/useStopSheet.ts`, Jobs) **a sheet's handle**: the line at the top of every sheet (`components/ui/SheetHandle.tsx`)
  is dragged up to make the sheet taller and down to make it shorter, and pulled past its smallest
  size (or flicked) to close it. `hooks/useDragToClose.ts` is the one hook: `Popup`, `InfoSheet` and
  the tools' value sheet use it below `sm`; the concept reader, the PDF reader and Fix mistakes
  (`PANE_SHELL`, a popup's sheet at every width) use it handle-only, with a mouse too, their height
  kept by `hooks/useSplitHeight.ts`. Pure and tested.
  **A concept always opens in the reader, over the page it was tapped on**: a surface with no walk
  of its own calls `openConceptOverlay` (`hooks/useConceptPopup.ts`), which stacks on a reader that
  is already open; `components/ConceptPopupHost.tsx`, at the app's root, is the reader for a page
  that mounts none; a full-screen dialog that would cover it provides `ClosesForConcept`. A link's
  address stays the concept's page, for a new tab.
- `places.ts` — **the four places** (`docs/redesign-spec.md` R2, §8 Phase F): Today, Learn,
  Practice and Apply (`PLACES`), which place a path is in (`placeOf`; You, the Store, Community
  and Upgrade are in none), and where Learn leads (`learnTarget`: its home is the study guide of
  the exam in focus, Study Guides one step up; from another place it returns to the page last
  read there). `showsPlaceBar` says where the phone's bar is drawn: on every page a reader moves
  between places from, and off a screen that owns the bottom edge or the whole screen, each with
  its own way back (the session, a game's board, You's three screens, Upgrade with Get Pro at its foot, a concept or a
  tool with its Practice this foot, Flashcards and Search, an attempt or a brief, a workflow's
  board). `drawsOwnTopRow` says which pages open on a top row of their own below `lg`; `App.tsx`
  gives every other page the app's (`PlaceHeader`: the exam in focus and the profile button), so
  a route added there must draw its own row or it ends up with none. `isSessionRoute` is `/quiz`
  and `/review`, which have no rail, no bar and no top row but their own, at any width. The
  drawing is `components/nav/Places.tsx` (`PlaceRail`, `PlaceBar`, `PlaceTopRow`, `PlaceHeader`)
  and `components/nav/ProfileButton.tsx`. The rail's width is `--sidebar-width` and the bar's
  height `--place-bar-height` (0 where it isn't drawn; `index.css`), which the resume dock, the
  toast, the Tutor and a page's own fixed foot read to stay clear of them. Pure and tested. See
  `docs/style-guide.md` §5.0.
- `upgradeOver.ts` — **Upgrade opens over the page it was pressed on** (2026-12-19), from any link
  or `navigate('/upgrade')` in the app: `PaperRouter` adds the page under to every push to it,
  `App.tsx` keeps drawing that page and lays `components/UpgradeOverlay.tsx` over it, and the same
  `pages/Upgrade.tsx` draws the popup (`onClose`) or, opened by its address, the page. Signing in from it comes back to
  it over the same page. Chrome outside the routes reads `hooks/usePageLocation.ts`. Pure and
  tested; the flow is in `e2e/dashboard-session.spec.ts`. See `docs/style-guide.md` §13.5.
- `viewTransition.ts` — **paper on a desk**, the app's motion between states: every page is a
  sheet and the app is the desk. The four places lie side by side in the navigation's order, with You after them, so a move between places
  slides the desk (`next`/`prev`); a link deeper into a tab lays a sheet over the current
  one (`push`); Back — or a link *up* the tab — swipes the top sheet off (`pop`); and within a
  page a quiz's Next/Back flicks the question off the pile or slides it back
  (`turn`/`return`). `paperMove` decides the move from two paths and the history action
  (`deskPlace` is the tab/depth table — add a new route there); `startViewTransition` writes
  it to `data-paper` on the root and `index.css` ("Paper on a desk") draws it. A change of
  *screen* the address doesn't show — the Quiz tab's exam list → one exam's builder, Quiz
  Battle's way in → its lobby, a setup, a battle — is drawn by the page itself through
  `moveScreen` (`push` deeper, `pop` back), so add one there for any new in-page screen. **Every
  navigation goes through it** without opting in: `components/PaperRouter.tsx` is
  `BrowserRouter` with the history listener wrapped, so links, `navigate()` and the browser's
  Back all animate; a `REPLACE` (a redirect) and a query/hash-only change don't. One curve
  and one pace for every move (`--paper-ease`, the **smear cut** of `lib/motion.ts`: eased off
  its place, the middle of the journey skipped in one frame, eased into the new one — the
  same curve every list, pill, sheet, count and transition in the app runs on), every move ends with the
  arriving sheet exactly where the page lies, and **everything on a page travels with its
  page**: nothing but the chrome (`paper-rail`, `paper-bar`) is given a
  `view-transition-name`, because an object lifted out flies against its sliding sheet —
  `e2e/view-transitions.spec.ts` sweeps for strays. Nothing may hold the click up either,
  since the old picture stays frozen on screen until the new page renders: lazy routes are
  `lib/lazyRoute.ts` (a plain `React.lazy` suspends once even with its chunk loaded),
  `PaperRouter` warms a route's chunk when the pointer reaches its link, and
  `WarmCoreRoutes` in `App.tsx` fetches Today's, the question screen's, the results' and Study
  Guides' chunks one after another when the app is idle (and `main.tsx` fetches the landing page's
  chunk while it reads the session, so a lazy first page draws without a loading screen). A move
  waits for its chunk at most `CHUNK_WAIT_MS` (1.5 s), then goes unanimated to the page's loading
  screen, so a slow line never leaves a tap looking ignored; the boot waits at most 1.5 s. **Every
  lazy route has its own `ErrorBoundary` and `Suspense`** (and an app-level lazy overlay an
  `ErrorBoundary fallback={null}`): without them a chunk that fails blanks the whole app. A chunk
  is tried twice (`loadChunk`), a tab left open across a deploy reloads onto the new build when
  index.html names another entry script, and the crash screen's Try again loads afresh
  (`retryFailedChunks`). Dialogs
  get the matching entrance from the `paper-scrim` class (or `paper-fade` + `paper-drop` for
  a separate backdrop and panel). Their closing is drawn too, by
  `components/OverlayExit.tsx` (mounted once in `App`): an element with one of those classes,
  or the reader's pane, is put back for a 180ms exit when it is removed, marked
  `data-paper-leaving`, inert. Behind the pictures is the page's own colour and sheets slide
  edge to edge, so no second colour shows between them. A named piece of chrome must be **one
  element for the page's life** (the top row's `paper-chrome-lead` / `-profile` wrappers): a
  named element replaced while a move is drawing ends the move on the spot.
  Pure and tested. See `docs/style-guide.md` §9.1.
- `pickSlide.ts` / `flipList.ts` / `countTween.ts` / `swipeNav.ts` / `arrive.ts` — **the moves inside a page**
  (`docs/style-guide.md` §9.2), each the pure half of one shared piece: the chosen one of a set
  slides its fill to the new choice (`components/PickSlide.tsx`, one listener in `App` reading the
  ARIA attributes, so no control opts in; `data-pick-slide="none"` opts out); a filtered list
  slides the items that stay (`hooks/useFlipList.ts`, `data-flip`); a figure counts to its new
  value (`components/AnimatedNumber.tsx`); what loads after a page was drawn rises in, staggered top to
  bottom (`components/ArriveIn.tsx` over `lib/arrive.ts`; `data-arrive`, or `data-arrive="cascade"` on a
  frame whose children arrive in turn — Today's cards and the session card's rows, Practice's and Apply's
  cards and each `PlaceCard`'s lower half; the app's first draw arrives the same way); and on a phone a sideways swipe goes to the place
  beside this one, or turns a quiz's question (`components/SwipeNav.tsx`, read when the finger
  lifts; `data-no-swipe` opts out). Beside them: `.reveal` with `hooks/usePresence.ts` folds
  content open and shut, a global rule in `index.css` makes every control give under a press
  (`data-press="none"` for a board), and a sheet let go keeps its speed (`settleMs`,
  `coastHeight`, `rubberBand` in `sheetDrag.ts`). Use these before writing a new animation.
- `spotlight.ts` — **Spotlight** (2026-12-19): on a concept's page and in the reader, one block
  at full contrast and the rest dimmed (Gentle, Medium or Strong, the default — `--spotlight-dim`), from the
  rows under Listen in the concept's More menu (`components/learn/SpotlightRows.tsx`); off by
  default, kept in the browser. The block in focus is the first whose top shows under the page's
  top edge (the header, or a pinned section heading), with 12px of grace; a clicked or tapped
  block holds the focus while it is on screen; with a mouse the block under the pointer is in
  focus, until a scroll hands it back to the top block (scrolling never lifts the dimming). In Listen the voice leads:
  the block being read aloud is in focus (`spokenBlock`, `ListenView`'s `spotlight` prop). The rule is pure and tested here; `hooks/useSpotlight.ts` measures and marks the
  blocks (`data-spotlight`), through `WikiArticle`'s `spotlight` / `spotlightScroll` props, and
  `.spotlight` in `index.css` dims them (headings by colour, since a pinned one has a background).
- `routeScrollMemory.ts` — **the reader's place** across pages: `PaperRouter` records the
  window's scroll as a page is *left* (keyed by history entry, mirrored to sessionStorage)
  and `arrivalScroll` decides on arrival — Back/Forward return to where that entry was left,
  a new page opens at its top, an up-link carrying `state={RESTORE_SCROLL}` (an exam's
  "All exams" arrow, a resource's "All resources") returns to where that page was last left,
  and a same-page change (query, hash) or a redirect leaves the window alone. The browser's
  own restoration is off. Pages don't save or restore their own scroll — don't add a
  per-page copy. Pure and tested; the flow is in `e2e/wiki.spec.ts`.
- `navTrail.ts` — **where the reader came from**: the app's own record of the history stack,
  fed by `PaperRouter` on every move (keyed by the `idx` the router stamps on `history.state`,
  mirrored to sessionStorage, checked by entry key so another visit's record is never trusted).
  `backTarget` is the nearest earlier entry on another *page* (a filter, a `?concept=` popup or
  a hash is the same page; the sign-in screens are never a target), and `placeLabel` names it.
  **Every back control goes through `hooks/useBack.ts`**: `useBack({ to, label })` returns the
  way back — the browser's own Back to the page left (scroll, filters and search intact, drawn
  as a `pop`), or up to the `to` fallback for a reader who came in from outside the app — and
  its name ("Back to Exam P-1"); `usePageLabel` lets a page name its own entry better than its
  path can (an exam's builder, a publisher, a workflow, a project brief). Don't hardcode a parent in a
  back arrow; pass it as the fallback. Two moves keep the history honest: the Quiz tab's open
  exam is an entry of its own (`/?topic=…`), so quitting a quiz returns to that exam's builder,
  and a finished quiz hands its entry to the review (`replace` with `REPLACE_AS_PUSH` from
  `viewTransition.ts`, still drawn as a push), so Back from a review never lands on a quiz that
  is over. Pure and tested; the flows are in `e2e/wiki.spec.ts` and `e2e/quiz-resume.spec.ts`.
- `bodyFilter.ts` — the **SOA / CAS / CIA picker**: which body's exams a list shows, one stored
  choice with one fallback (the reader's track's body). Until Phase E it rode the title row of
  the Quiz tab, Study Guides, Resources and the Store; those four read the exam in focus now and
  have no picker. It is the picker on **Add an exam** (`GuideBody`, with the CIA) and on
  Flashcards (`ExamBody`; a stored `CIA` reads as no choice there, `loadBody`). Pure and tested.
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
- `navScrub.ts` — the maths behind a **scrubbable** progress bar: which item a point on the
  track means (the exact inverse of `navProgressPercent`, so a drag can't land off by one),
  where a key press moves to, and how a list of chapter marks becomes the **segments** the
  bar is cut into (`navSegments`, YouTube-style: a piece of track per named stretch, the
  run before the first mark unnamed, a plain bar when the marks say nothing). Read by `components/NavProgressBar.tsx`, which is the one
  position bar above every Previous / Next footer and becomes a video-timeline-style control
  wherever a surface passes `onScrub` — the exam-PDF reader, the
  concept popup, flashcard study, the concept detail and mistakes modals, math focus. Bars
  that measure something *earned* (mastery, XP, readiness, stickers) deliberately don't get a
  handler: there is nowhere to drag to. A quiz's own bar is `SessionProgress`
  (`components/session/`), pressed or dragged the same way. See `docs/style-guide.md` §7.5.
- `passRates.ts` — the client half of the live pass-rate pipeline: sanitises what
  `api/pass-rates.js` returns, caches it in localStorage for a week, and `applyPassRates`
  lays the published ratios over the authored catalogue per field (live wins, authored is
  the floor). The fetch is server-side because the examining bodies send no CORS headers;
  the parsing lives in `api/lib/passRates.js` — one implementation, exercised from
  `lib/passRateParser.test.ts` / `lib/passRateEndpoint.test.ts` rather than mirrored.
- `resourceTimeline.ts` / `resourceTimelineFilters.ts` — build/filter the dated Resources timeline (heatmap)
- `readiness.ts` — exam-readiness scoring. `computeExamReadiness` is **the** readiness score
  (syllabus coverage, plus band, section breakdown and concept
  tally); every surface that prints the percentage calls it — Today's **Syllabus** tile and
  desktop panel (`components/today/`, where the number is labelled *Syllabus*: it is coverage, and
  "ready" read as a forecast), the exam grid and the readiness projection. The readiness wheel and
  the Exam Readiness popup were removed with the old Dashboard. The exam page prints it as the
  syllabus bar in its header, and each objective's own on its card (`lib/syllabusObjectives.ts`,
  the figures Today's Syllabus panel prints). `computeReadiness` is the
  weighted section score it is built from — an input, not a second number to display.
- `readinessDelta.ts` — the **movement arrow** beside that KPI: how far the score has moved
  *today*, green up / red down, absent when it hasn't moved. A mastery record carries no
  history, so yesterday's score can't be recomputed — this is the memory that makes the arrow
  possible (pure core here, `hooks/useReadinessDelta.ts` persists it to localStorage). The rule
  to keep: the day after a sighting baselines on **yesterday's last score**, so overnight decay
  shows as a red arrow, while a gap longer than a day starts flat rather than blaming today for
  a week of decay. The delta is measured between the *rounded* scores so it always agrees with
  the number on screen. See `docs/exam-readiness.md`.
- `todaySession.ts` — **Today's session** (`docs/redesign-spec.md` §4), the one card of work on
  Today (`pages/Dashboard.tsx`, `components/today/SessionCard.tsx`). A session is **sized by
  time**: the reader's length (10 / 25 / 45 / 120 minutes, one setting for every exam —
  `StoredLength`) at the exam's own pace is a budget of questions (`secondsPerQuestion`,
  `sessionBudget`; a paper paced by the point prices a question at its bank's average points, an
  exam with no pace uses a 5-minute default kept in the code), shared between **Fix mistakes**,
  **Learn** and **Review** by `splitSession` (a third to Fix, a third of the rest to Learn, the
  rest to Review; a floor of one each; unused shares to Review, Fix, Learn). A paid plan's Learn
  and Review are today's study plan, and its default length is **Today's plan** (`PLAN_LENGTH`):
  `planBudget` is the shortest session holding every concept the plan has today, offered first in
  the length sheet at its minutes (`sessionMinutes`); a shorter length takes the first of the
  plan, a longer one finishes it and goes on to the plan's next concepts and what is due for
  review (`SessionSupply.more`). **A length in minutes is a quiz of N questions**: the quiz covers every concept first and then adds more questions on the same concepts up to the count. **Today's plan is not padded** (2026-12-07): its quiz stops once every concept is covered, the misses counting for the concepts they are on, and the card's minutes and the plan row's question count are that draw's (`StoredSession.questions`, `SessionOption.questions`); the length sheet prints each row's questions and what they are (`questionsLine`, `countsSummary`). A free reader's are the next New concepts in syllabus order
  and the concepts closest to stepping down (`learnCandidates`, `reviewCandidates`). The session
  is **built once a day and kept in the browser** (`StoredSession`, by `hooks/useTodaySession.ts`)
  and read against the day (`readSession`): finished when everything has been got right, or tried and wrapped up. A concept is ticked when an answer today moved its level, or when its latest answer today, on a question crediting it, was right (`rightToday` in `lib/sessionDraw.ts`, over each answer's result kept per day by `appendTodayResults` in `lib/dailyProgressStore.ts`): a question answered again the same day moves no level, and without this a reader who got every question right was left with concepts open. **Everything answered right, or put right after a miss, always finishes the day** (`sessionCompletesVault.test.ts`, `e2e/today-completes.spec.ts`): Start pressed before the bank has loaded waits for it (without the bank the quiz held the misses alone), a miss in Fix mistakes is fixed when its latest answer today is right, without waiting for the account (`questionsRightToday`), a miss got right on the similar question queued after it counts as put right for today (`similarOf` in the quiz store, `withCorrections`), and a concept no question can ask is dropped from a kept session (`askableSession`). **Practice done before the session is built counts
  towards it** (an exam practised, then added), whichever concepts it was on (`SessionCredit`, `buildCreditedSession`). Start hands
  the misses and the concepts to the quiz builder (`storeSessionMistakes` with `concepts`), whose
  autostart launches one quiz. Also here: the week row (`weeksAround`: it scrolls a week at a time,
  from the first day studied to the exam date) and what the card shows for a day picked in it,
  under that day's date in place of "Today" (`planDayView`: a paid plan's concepts for a day
  ahead; `dayNote` / `dayPractice`: one sentence for any other day), and the plan's tick on the
  syllabus bar (`planTickPct`). Pure and tested; the flows are `e2e/dashboard-session.spec.ts`.
  **Ticks land**: back on Today after a quiz, a tick new since Today was last on screen plays once —
  the concept's mark pops in and its line is struck through, one after another (its step unfolds),
  then the card's check and today's circle in the week, each with the pencil `tick` cue
  (`lib/doneReveal.ts`, `hooks/useDoneReveal.ts`, `.done-reveal` in `index.css`; what was seen is kept
  per account, exam and day). The first time the whole session is done, the card's header draws no check:
  once the ticks land, Today plays `components/today/SessionCelebration.tsx` (confetti over the screen,
  the desk bell `complete`, a popup saying what the day got done — `finishedSummary`). It shows on the first frame because `useConceptMastery` opens on the
  browser's copy of mastery, which a quiz writes before the database, and keeps a local record newer
  than the database's (`preferNewer` in `lib/localMasteryStore.ts`); the week counts a quiz finished
  on this device today the same way. `e2e/today-ticks.spec.ts`.
  Which exam Today shows is the exam in focus (`hooks/useExamInFocus.ts`, `examFocus.ts` below). **Syllabus and Analytics open as overlays on
  Today**, never as screens: `SyllabusOverlay` (`components/today/SyllabusPanel.tsx`: each learning
  objective's concepts as level squares, with the way to the exam's study guide) and
  `AnalyticsOverlay` (`components/today/AnalyticsScreen.tsx`, lazy, the drawing maths in
  `lib/todayAnalytics.ts`; Pro only; `/dashboard/analytics` redirects to Today and opens it). A
  square (`components/today/ConceptSquares.tsx`) names its concept when pointed at and opens it in
  the concept popup.
- `sessionDraw.ts` / `sessionIntro.ts` — **Start's quiz and its intro** (`docs/redesign-spec.md` §4.3, "Starting
  the session"): `drawSessionQuiz` (`sessionDraw.ts`, small enough for Today's card to size the
  plan by) draws today's session as one quiz. A question covers only the concepts it gives a full
  point (`credited`, `lib/masteryCredit.ts` below) and not answered today, and a concept by a question that **mainly tests it** whenever one would, a side credit only when none does (`coverLinks`): the misses, one answered today covering nothing; the
  fewest questions covering the rest (`selectQuestionsForCoverage`, whose `onPick` reports each
  pick), reaching first for one never answered, then one answered before (the longest ago first),
  then one that covers nothing (`repeat`), then
  one answered today (`QuestionHistory` from `useQuestionAttempts` and the browser's record); and a top-up only for a
  length in minutes (`fill`). `planSessionQuiz` (`sessionIntro.ts`) names each question and
  returns the record the intro plays (the pool, each pick and what it covered first, the
  questions held back). One more rule: no question brings in a New concept outside today's
  Learn, unless nothing else is left. Start hands the ids to the builder (`SessionMistakes.quiz`), which launches them as
  they are. The intro is `components/today/SessionIntro.tsx` (lazy, one screen, about four seconds:
  the concepts and how many questions are on them, then each question picked dropping into the
  session, marked **New** or with what the reader did on it before (`questionSeen`, none for a
  signed-out reader), lighting up the concepts it covers, ending on "N questions · M min";
  Skip, a tap or Esc ends it; reduced motion shows its last frame). Pure and tested; the flows are in `e2e/dashboard-session.spec.ts`.
- `readingRoutes.ts` — **readings in the daily study plan** (`docs/study-plan-generation.md`,
  "Readings"): Today's card lists a **Read** step above the session's steps, the fewest readings
  that cover the day's Learn concepts. Derived, never scheduled: the plan engine, its cache, the
  email and the podcast don't know about it. `buildReadingRoutes` runs at build time
  (`virtual:reading-routes`, relative imports): a syllabus concept is tied to one of a reading's
  own `##` divisions when the resource page links it there, or when its fact check cites that
  reading's chapter; a reading the newest syllabus dropped is left out; a concept neither names
  has no reading. `dayReadings` is the greedy cover and `hooks/useDayReadings.ts` the lazy load,
  the ticks (localStorage, a division's key to the day ticked; a division ticked on an earlier
  day covers its concepts from then on) and `openReading`. Reading pays no XP, adds no minutes
  and is no part of Done. A resource page's link is a mention, not always where a concept is
  taught, which is the open content item (roadmap L30). Pure and tested;
  `e2e/today-readings.spec.ts`.
- `masteryCredit.ts` — **what an answer counts for** (`docs/concept-learning-progression.md`, "Points"
  and "What an answer counts for"): a concept's level is **points** (1 reaches Level 1, 2 Level 2, 3
  Level 3; `points` and `level_up_at` on `concept_mastery`, `pointsOf` in `mastery.ts`), and a right
  answer gives a **full point** (`FULL_CREDIT`) to a question's **main concept** (its `topic`, else
  its first link), to any tagged concept fewer than `MIN_MAIN_QUESTIONS` (5) questions in its bank
  mainly test (both worked out when the bank is parsed, `withCreditedLinks`, carried as
  `Question.credited`; nothing is written to a question file) and to the concept the reader chose
  to practise (`practise=` in the quiz's address, `practiseQuery` / `practisedConcepts`), and to **each lettered
  part's main concept** (`lib/partCredit.ts`: the most specific tag the part's instruction names, never one
  more general than the question's own; carried as `Question.partMains`, and marked on its own parts alone,
  `conceptAnswers`; every parse of a bank goes through `withCredit`), and
  **half a point** (`HALF_CREDIT`) to every other tag (`conceptCredits`). A partly right answer earns that share, to the nearest half (`pointsEarned`: 7 of 8 marks earn 1), and is a miss only when it earns none. Every answer counts, one
  answered again included (the waiting times of 2026-12-16 to 12-18 are gone); one level a day still
  holds, the points past it carried to the next day. A miss counts only at full credit; a second in
  a row drops Level 2 or 3 one level (`dropsOnMiss` in `mastery.ts`). A concept's level on screen is
  the best of its ladders across exams (`bestMasteryRecord`, `hooks/useConceptStanding.ts`), and the
  results list **Your concepts** with the points each gained (`conceptRows` in `sessionResults.ts`).
  `masteryCredit.test.ts` holds the bank to leaving no tagged concept without a full point somewhere.
- `examFocus.ts` — the **exam in focus** and the **exam switcher** (`docs/redesign-spec.md` §6
  and §8, Phase E, built). One exam every place opens on: always one of the reader's exams, the
  one last used (`resolveFocus`; the nearest date the first time), kept on the account
  (`user_metadata.exam_in_focus`) and mirrored in the browser by
  `contexts/ExamProgressContext.tsx`, where the account's value wins on load and on return to
  the tab. `hooks/useExamInFocus.ts` is the hook. **An address that names an exam still opens
  that exam**: if it is one of the reader's it comes into focus, and any other is a **visit**
  that leaves the focus alone (`addressFocus`); reading an exam never requires adding it. Because
  the address wins, **choosing an exam in the sheet moves a page whose address names one**
  (`switchDestination`): an exam's study guide goes to the chosen exam's guide, and Practice
  opened on `?topic=` drops the topic. Resources, the Store and Quiz history drop
  their Exam filter the same way (`EXAM_FILTER_PARAMS`), a named exam or All exams, and keep the rest. An exam added from Practice lands on Practice, on its
  quiz setup (`AddExamFlow`'s `to`); added anywhere else it lands on Today. The
  module is also what the sheet lists (`switcherRows`), what Add an exam lists
  (`addExamSections`: ready and beta exams by credential, in-development ones folded; it is the
  full ladder) and which sittings "When is your exam?" offers (`offeredSittings`: rows of
  `data/examSittings.ts`, never made up; a sitting held over a window then asks which day,
  `windowWeeks` in `lib/planSetup.ts`). With Pro the flow goes on to the plan's own questions —
  **When do you want to be ready?** (the day before, 1 week or 2 weeks before, or another date)
  and **How do you want to study?** (Recommended path, syllabus order or heaviest topics first) — saves them as the
  exam's study-plan config, builds the plan Today will show and plays it forming, from the ready
  date back to today (`components/switcher/PlanForming.tsx`, paced by `lib/planForming.ts`). A free
  reader's flow ends at the date: there is no plan to pace. A **visitor's exams live in the browser**
  (`quiz.browserExams`, read and written by the same context, joined to the account once on
  sign-in), so `useExamProgress` works signed out and Today is open to a visitor. The screens are
  `components/switcher/`: `ExamSwitcherButton` (the control: logo, name, chevron),
  `ExamSwitcherSheet` (Your exams, with Edit: change date, mark as passed, remove) and
  `AddExamFlow`, mounted once by `ExamSwitcherHost` and opened through `stores/examSwitcher.ts`.
  **Each place reads it and has no chooser of its own:** Today; the exam page (the strip's logo
  and name are the control); Study Guides' home (`pages/wiki/WikiHome.tsx`: the exam in focus as
  one row, Your exams, Resources, the six credentials); Practice (`hooks/useQuizExamScreen.ts`
  over `practiceTopic` in `lib/practiceHome.ts`: the exam `?topic=` names, else the exam in focus;
  Add an exam for a reader with none; a sentence for an exam with no bank; the old exam list and
  `?exams=1` are gone); Resources (`shelfExams`
  in `lib/resourceFilters.ts`: `?exam=` names, `?exam=all`, else the exam in focus) and the Store
  (`?exam=<key>`, `?exam=all`, else the exam in focus, on the region of the page in focus). The
  last two carry one switch, this exam or **All exams**. Pure and tested; the flows are
  `e2e/exam-switcher.spec.ts`. You, the league, Apply, Tools and the one search read the same
  hook. The parked onboarding tour's `quiz-exam-p` target went with the exam list; re-enabling the tour means re-pointing that step.
  **All exams is the exam switcher's last row, Browse all exams** (2026-12-02; the Your exams / All
  exams switch on Study Guides and Practice is gone): it opens `/wiki?exams=all`, or
  `/practice/quiz?exams=all` from Practice — every exam by society (`AllExamsList.tsx`, lazy, over
  `addExamSections`), each opening its study guide (Learn) or its questions (Practice, `/?topic=`,
  only exams with a bank) as a visit, never adding it. `ExamScopeSwitch` is still Flashcards',
  Resources' and Add cards' this-exam / all switch. A reader with no exams sees one **Add an exam** row
  (`AddExamPanel`, opening the switcher) on Today, Study Guides and Practice, never the inline flow.
- `examOutcome.ts` — **How did the exam go?** (roadmap L18, D34): once an exam date the reader set
  has gone by (from the published results date where `examSittingDetails.ts` transcribes one, never
  a guessed one), Today shows one notice (`components/today/ExamOutcomeNotice.tsx`): Passed, Didn't
  pass, Didn't sit, Waiting for results (asked again in 14 days or on the results date) or Rather not
  say; no score. Once per exam and date (`outcomeToAsk`), kept in the browser and, for an account,
  in `exam_outcomes` (`hooks/useExamOutcomes.ts`; private rows, read only in aggregate). A pass
  offers Mark as passed; Didn't sit, the date question; Didn't pass, nothing more. Pure and tested.
- `writtenGrades.ts` / `writtenFeedback.ts` — **written-answer feedback across attempts** (Pro,
  Exams 5 to 9; `docs/answer-checking.md`, "Feedback across attempts"). `writtenGrades.ts` turns a
  quiz's `manualGrades` into `written_part_grades` rows (one per self-graded part, with the grade
  the checks suggested; written by `persistSessionToCloud` for quizzes, Fix mistakes, a question's
  page and the Tutor). Nothing read off the vault is stored: `writtenFeedback.ts` reads each part's
  kind, command word (`commandWord` in `lib/tutor/items.ts`) and examiners' lost-credit sentences
  (`lossPassages`) at draw time, for the **Written answers** section of Today's Analytics overlay
  (`components/today/WrittenAnswers.tsx`, `hooks/useWrittenGrades.ts`): points kept by kind and by
  command word over the span, and a group's lost parts with every attempt and the report's words.
  Pure and tested over the five banks; the flow is `e2e/written-answers.spec.ts`.
- `examCreditClaims.ts` / `creditGuide.ts` — **exam credits** (roadmap L36): the reader's record of
  requirements held by credit (with the route or CIA pathway rule each came by, `data/examCredits.ts`),
  designations held and the checker's answers, kept in the browser and `user_metadata.exam_credits`
  (`hooks/useExamCredits.ts`). A claim also saves the requirement as `completed`, so every surface
  treats it as done; the route marks it *By credit*. `creditGuide.ts` is the checker as questions: which
  to ask for the answers so far, the pinned one-line answer (`pathwaySummary`), what a pathway skips,
  the credit one save records (`pathwayClaim`), VEE route headings and an accredited program's courses as
  a checklist. **Your path** (`components/credits/YourPathSheet.tsx`, `stores/yourPath.ts`, mounted once
  by `YourPathHost`; 2026-12-13) is one popup: the credential as a card (its steps as squares,
  `credentialSteps`: an `or` pair one step, a fellowship's electives one step never counted done),
  **Completed** (`completedItems`: every `completed` requirement joined with the claims, a credit tagged
  *By credit* with its rule; what isn't on the credential under *Also done*), **Add** and **What's
  left**, each requirement opening its ways. It is Settings' one *Your path* row and You's (value
  `pathValue`: "ACAS · 3 of 13"), the exam switcher's Edit row, and opens at a view (`show({ kind })`):
  the credential (the Credential Path page's `%%credit-checker%%`), Add (Add an exam's "Already have
  credit"), or one requirement's ways (a VEE's or ACIA module's page). **Add starts from what the
  reader did** (`lib/creditSearch.ts`): one search over today's requirements, the retired exams, the
  VEE courses and the designations, a result saying what it counts for before it is picked ("MFE ·
  Counts for ATPA"); a retired exam's screen quotes its row with the source and saves every grant
  (`retiredPlan`, halves combining into Exam FAM), a designation is kept as itself. `waysFor` is the
  reverse: the retired exams, courses and CIA pathways that give one requirement. **The credential is
  chosen on its own view**, each with how much of it is done; *Help me choose* opens the **route
  finder** (`components/credits/CreditChecker.tsx`, `lib/routeFinder.ts`), which reads where the reader
  starts from Your path (`finderStart`: a designation held, one society's exams or both, or nothing)
  and asks only the field (not for a designation holder), where, and for Canada an accredited program,
  then suggests a route with a second option, or lists every pathway (`allPathways`); only Canada
  brings in the CIA's pathways. Choosing a route makes its designation the credential and records
  nothing else. **The ACIA is counted by a pathway** (`CreditAnswers.pathway`, an ACIA rule's id): choosing
  the ACIA asks for it next, a row under the credential card changes it, and Your path then lists what
  the pathway asks the reader to hold (a designation, or a society's exams) and the ACIA requirements it
  still names (`pathwaySteps`; the workshop and the like are `pathwayNotes`, listed under What's left but
  not counted). A CIA route chosen in Help me choose sets it. Retired exams are `data/retiredExams.ts`, the SOA's and
  CAS's transition tables transcribed with their sources (`retiredCredits`: an id once, under the
  first row of the table that grants it).
  Pure and tested; `e2e/credits.spec.ts`.
- `analyticsSummary.ts` — the Analytics figures' helpers (`dailyColumns`, `formatMarks`, accuracy
  by difficulty) that Today's Analytics overlay draws through `lib/todayAnalytics.ts`. Pure and tested.
- `distributionMath.ts` / `distributions.ts` / `distributionPlot.ts` — the distribution-simulator
  engine: special functions + seeded samplers, the per-distribution spec catalogue (with the
  `Media/*.svg` → spec map), and the pure curve/histogram/tick helpers the SVG reads. Rendered by
  `components/wiki/DistributionSimulator.tsx`. See `docs/distribution-simulators.md`.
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
- `dailyEmail.ts` — pure core of the opt-in daily study-plan email: the day's concepts as Today
  divides them (`emailConceptLists`), the fallback list off an earlier day's plan and the local
  send-time math. The
  actual sending happens server-side in the `daily-plan-email` edge function, which
  mirrors these helpers verbatim (it can't import from `quiz/src` — same duplication
  contract as the league SQL; `duplicationContracts.test.ts` runs both copies against
  golden vectors, and holds the SQL rollover to `leagues.ts` the same way). Prefs live in `user_email_prefs`
  (`hooks/useEmailPrefs.ts` + `components/you/DailyEmailSheet.tsx`, opened from Settings' Daily email row). Gated by
  `DAILY_PLAN_EMAIL_ENABLED`. See `docs/daily-plan-email.md`.
- `accuracyTrend.ts` / `difficultyBreakdown.ts` / `registrationNudge.ts` — three answers to one
  reader's review: the accuracy figures behind Today's **Analytics** tile and screen (via
  `hooks/useAccuracyTrend.ts` — one exam's `question_responses` over a 7 / 30 / 90-day span the
  reader picks, every figure covering that one span), a **Pro** feature: a free account's tile is
  locked and links to Upgrade, the old `/dashboard/analytics` address sends it there too, and none of its answers
  are fetched (Today passes `useAccuracyTrend` a null exam). Beside it, `lib/performanceAnalytics.ts`:
  **marks lost**, each syllabus section's misses weighed by its share of the paper (`sectionLeaks`),
  and **pace**, the median time a question or point took against `quizTiming.ts`'s allowance
  (`pacing`); a quiz's score **by difficulty** (`scoreByDifficulty`, `difficultyHeadline`), which
  no screen draws since the results were rebuilt (its one caller, `ConceptCoverageSection`, is
  unused; Today's Analytics screen reads only the module's `DIFFICULTY_LABEL`); and the
  **what to do about it**, `lib/analyticsInsights.ts` (pure and tested): the **one question** the
  overlay leads with, above the figures (`focusQuestion`, `components/today/FocusQuestion.tsx`;
  every Practice button in Analytics starts one question, never a set), the **Biggest win** it is drawn from
  (`biggestWin`: a section's marks lost shared among the concepts its misses were on; its misses
  also go first in Today's Fix mistakes, `winConcept` → `focusFirst` in `useTodaySession`), the
  questions *Missed more than once*, the slowest answers, and a section's **Learning Objectives**
  (`objectiveGroups`: the exam page's numbered lines, read through `ObjectiveLine.names`) — each
  opened in place of the main view by `components/today/AnalyticsViews.tsx`; and the
  **registration deadline nudge** (`components/RegistrationNudge.tsx`, lazy, on the quiz builder, drawn as a `Notice` — `components/ui/Notice.tsx`, the one shape of every inline banner, style guide §13.11): within 14 days of the deadline `registrationStatus` reads off the transcribed
  sittings tables, dismissed per sitting in localStorage. Pure and tested; flows in
  `e2e/accuracy.spec.ts`.
- `learningSignals.ts` — the **learning instrumentation** (roadmap L1): whether studying
  *worked*, as pure functions `lib/analytics.ts` sends. `concept_retention` — a concept
  answered for the first time after its decay window (`decayIfStale` steps it down), with
  `retained` its first answer, once per decay episode (keyed by `last_correct_at`, the keys
  kept in localStorage), fired by `quizStore` before any mastery write; `reminder_opened` / `reminder_session` — a landing whose
  `utm_source` names a reminder (`REMINDER_SOURCES`; the daily email's CTA carries
  `daily-plan-email`, held to the edge function's source by the test) and the first quiz
  finished within six hours of it; and `mistake_reviewed` for each answer in the Fix mistakes
  step of Today's session (`mistakeReviews` in `quizStore`), which the Second Look sticker counts.
  Read `docs/analytics-and-monitoring.md`, "Reading the learning events", before using them.
- `mathFocus.ts` — math focus mode: tapping a rendered equation magnifies it in a
  full-screen overlay with Previous/Next through the equations around it. This module
  is the decision layer (what counts as a hit, which equations form one set, how far
  to scale); `components/MathFocus.tsx` is the single delegated click listener mounted
  in `App`, and `components/MathFocusOverlay.tsx` is the overlay. It works on *any*
  surface that renders KaTeX because nothing opts in: a formula box is marked
  `data-math-block` by `MarkdownCallout`, a container that groups equations into one
  prev/next set is marked `data-math-scope` (`WikiArticle`, `MarkdownText`, and the
  popup/flashcard bodies that stack several of them), and `data-math-magnify="none"`
  opts a subtree out. Note the vault writes formulas as `> $$…$$` on one line, which
  remark parses as *inline* math — so equations are matched on `.katex`, not
  `.katex-display`.
- `imageFocus.ts` — image focus: tapping a figure opens it in the full-screen
  `ImageGalleryModal` (pan/zoom, Previous/Next), so the diagrams the exam banks ship
  with are readable on a phone. Same shape as math focus — this module is the decision
  layer, `components/ImageFocus.tsx` is the single delegated click listener mounted in
  `App` — but the *opposite* default: an avatar, a cosmetic and an exam diagram are all
  `<img>`, so nothing is clickable until a surface opts in by marking its images
  `data-zoomable`. `MarkdownText` does that for every rendered markdown image, which is
  what makes a quiz stem, a part and an explanation tappable; `data-image-scope` groups
  the images that step together, and `data-image-zoom="none"` opts a subtree out. An
  image inside a control (an answer option) is that control's label and never opens.
- `soundConfig.ts` / `soundEngine.ts` / `soundInteractions.ts` — the sound system.
  `soundConfig.ts` is the cue catalogue as plain data (tones, noise sweeps,
  envelopes) — edit sounds there; `soundEngine.ts` holds the single AudioContext,
  the synth (its pink noise, room impulse and soft-clip output curve are pure and
  tested in `soundEngine.test.ts`) and the enabled/volume store; `soundInteractions.ts` is the pure
  press-cue decision table used by `components/SoundEffects.tsx`, the one
  delegated listener (mounted in `App`) that sounds every button in the app.
  Override per element with `data-sound="<cue>"` / `data-sound="none"`. Overlays sound
  themselves through `components/OverlaySound.tsx` (`data-overlay-sound="sheet" | "menu" |
  "none"`, `Popup`'s `sound` prop): don't add `useSoundOnMount('open')` to a new popup. Nothing
  plays for a wrong answer — that's deliberate and pinned by a test. See
  `docs/sound-design.md`.
- `components/FloatingSearchBar.tsx` — the **floating search bar**, as parts: the sticky
  blurred container, the input line (with a `trailing` slot: Learn's bar carries the profile
  button there on a phone — see `places.ts`), the title strip, the scope pills and the dimmed
  backdrop. What a query *means* differs per place; the chrome around it does not, so the
  wiki's `WikiFloatingSearch` and Data Sources' `CoworkTopBar` are built from these and a
  search feels the same wherever a reader is. `components/SearchHighlight.tsx` is the matched run,
  marked — the one implementation the wiki search, the one search and Cowork all call (`INK_MARK`
  is the redesign's mark, the text colour filled).
- `oneSearch.ts` / `appSearch.ts` — **the one search** (`/search`, `pages/Search.tsx`, lazy;
  `docs/redesign-spec.md` §7a.4, R18), opened by Ctrl/⌘ K, by a concept's Practice button and from
  **the header of every page** (`components/nav/HeaderSearch.tsx`: a magnifier in a phone's top row,
  `PlaceTopRow`, and a Search row at the head of the rail). It covers study guides, concepts,
  resources, questions, **tools** (a Tools tab) and the app's own screens (`lib/appPages.ts`, under
  *Go to*), and is **context aware** (`lib/searchContext.ts`): the header opens it with `?from=<the
  page>`, and that page decides which exam leads (an exam's study guide, a concept read for one,
  Practice on one, else the exam in focus), the order of the kinds under All (Learn concepts,
  Practice questions, Apply tools; a query naming a screen puts it first), what is offered before
  anything is typed (the page's concept's or exam's questions, the tools), where Back goes, and which
  place the rail keeps lit (`placeShown`). **It is the only search field** (2026-12-02): Learn's
  "Search concepts" field and Practice's "Search questions" field are gone, and **the header opens
  it as an overlay over the page** (`SearchOverlay` in `App.tsx`): the address is still `/search?…`,
  and the entry's state carries the page under it (`searchOverState` / `searchUnder` in
  `lib/searchContext.ts`), which `ShownRoutes` keeps drawing beneath; Back lifts it off, and
  `PaperRouter` neither slides nor scrolls for that move (`isSearchOverlayMove`). A `/search` link
  or a reload with no such state is still a page of its own. From Practice it opens on the
  Questions tab filtered to the exam showing (`headerSearchHref`). `PracticeSearchPanel` is still
  the concept's Practice overlay's list (`components/practice/PracticeOverlay.tsx`; the rows are
  `components/search/QuestionRow.tsx`, shared with the page). **Pressing a question's row ticks it
  for practice** on every surface; the chevron opens the whole question under the row (stem,
  options, parts, never an answer), which is where its own page is linked from. Question lists
  load their next page as the reader nears the foot (`ShowMore`'s `auto`). It
  replaced the old Search page, the Quiz tab's floating search and the Flashcards bar. The field,
  then four tabs with counts — All, Concepts, Resources, Questions — over every exam, the exam in
  focus's results first within each kind and a result from another exam labelled with it
  (`runSearch`, `focusFirst`). **A concept result opens on its exam's study guide**
  (`?concept=`), where the page opens its objective, scrolls to its pill, fills it and opens the
  reader (`WikiExam.tsx` waits for the pill to be drawn before scrolling); a concept on no
  syllabus opens on its own page. Under All each kind shows its first few and a row for the rest; the
  Questions tab adds `QuestionFilterBar`, a dot a row (green last answered right, red last
  missed, an empty ring not tried — `attemptDot`; none for a signed-out reader) and the filled
  **Practice these N**, which starts a quiz on the results (the first 100). Query, tab and filters
  ride the URL (`?q=&tab=&difficulty=…`; the old `?type=` and `?concept=` links still land).
  `appSearch.ts` is the ranking (`rankMatch` / `searchBy`: a name that *starts* with the query,
  then one that contains it, then its initials — "bf", "glm" — then one every query word appears
  in; both sides folded by `foldText`, so accents, apostrophes and hyphens never decide a match;
  `near: true` offers the names a typing slip away when nothing matches). **Learn's bar uses the
  same ranking.** Questions are ranked by `matchQuestions` (the id itself, then tagged with a
  concept the query names, then holding the query as written, then every word of it; a question's
  parts are read as well as its stem). **Typing must stay instant**, and four things keep it so:
  the field is the page's own state, the results follow through `useDeferredValue` and the
  address is written after a pause (never per keystroke); a concept's place on a syllabus is
  looked up in a map built once (`placements`), never by scanning the syllabi per concept; the
  questions are matched once per query and passed to `runSearch` as `matched`; and the parsed
  bank is shared (`lib/parsedQuestions.ts`, `loadParsedQuestions`) — don't `parseAllQuestions`
  again in a new search surface. Every long list is paged. A snippet always holds its match and
  is never cut inside `$…$` (`stemSnippet`, `matchedRun` in `questionPreview.ts`). The field and
  tabs are sticky and new results start at the top; before anything is typed the page offers the
  reader's recent searches (`lib/recentSearches.ts`, remembered when a search led somewhere) and
  a row to all the questions. Every search answers the same keys
  (`components/search/resultKeys.ts`: Down and Up walk the rows marked `data-result`, Enter opens
  the first, Escape closes an overlay). Pure and tested; the flows are
  `e2e/question-search.spec.ts`.
- `conceptGraph.ts` / `conceptRecipes.ts` / `conceptCraft.ts` / `craftMedals.ts` / `craftLayout.ts` — **Concept Craft**
  (`docs/concept-craft.md`). `conceptGraph.ts` is the derived graph: `pageMentions` (what a page
  says about other concepts — every link, and every topic concept named in its text, longest
  name first, never inside a link, math or code — with the sentence it sits in),
  `connectionStrength` (the noisy-OR over pages, questions and syllabus lines, weights in
  `STRENGTH_WEIGHTS`, cut-off `MIN_STRENGTH`, bands `STRENGTH_TIERS`) and `buildConceptGraph`
  (which also hands back how common each name is, `share`). `conceptRecipes.ts` is what a
  connection makes, cause and effect, read off the page of the concept it makes:
  `openingNames` (the topic's concepts its definition sentence, defining formula — `\text{}`
  names or the abbreviation a page gives itself — lead and opening points name, each sentence
  cut at its first aside, `beforeAside`: a use, a contrast, an instance, a pointer),
  `buildRecipes` (two connected ingredients, one in the definition/lead/formula or both in one
  short sentence; never an effect of the concept, by its own definition; a foundation only by
  a plainly stated recipe; best two per concept — `RECIPES`, `PLACE`) and `recipesByPair` (at
  most three per connection, none far below the best). `conceptCraft.ts` is the game: topics
  read off the exam pages (`objectiveBlocks`, `craftTopics` — studiable exams, objectives with
  six or more concept pages), a topic's graph with its recipes (`topicGraph`, `craftGraph`,
  `madeBy`, `recipesOf`), the starting hand (`seedConcepts` — what nothing makes, plus the
  fewest that open a circle, pruned to none the others make; the best-explained connected
  pair dealt first), a board as one list of found pair keys (all that
  `hooks/useConceptCraft.ts` stores) read back into the hand, what made each card and which
  are new (`boardState`), `combine`, `withConnection`, `topicTally`, and a connection's
  practice (`practiceQuestions`). `craftMedals.ts` is the medals: every pair of the
  board at the least it can score (`leastPoints`), the best a rule-keeping play from the
  seeds reaches in so many connections (`bestPlay` — what caps a target), each medal's
  target and connections (`medalPlan`) and where the connections found, in order, stand
  against them (`medalStanding`). `craftLayout.ts` is the board's physics and
  camera: bodies, springs sized by strength (`connectionSpring`), collision, seeding
  (`spawnBeside` for what a find made, `spawnNear`, `seedPositions`), a dragged card as a
  **ghost** (no force reaches it — or collision would shove the target out from under the
  drop), `fitView` with insets for the panels. All pure and tested;
  `conceptCraftVault.test.ts` runs the first three over the real vault, playing every topic
  out from its seeds to every concept and connection, and pins a handful of recipes
  (*Frequency* + *Severity* → *Pure Premium*), and replays every topic's medal plays to
  check each medal can be won.
- `workflowsAccess.ts` / `dataSources.ts` / `cowork*.ts` — **Workflows and Data Sources**
  (what was Cowork; Preview, approved accounts only via `PREVIEW_APPROVED_EMAILS`,
  `COWORK_ENABLED`; the e2e build opens it to everyone with `VITE_COWORK_PREVIEW=on` →
  `COWORK_OPEN_TO_ALL`). `workflowsAccess.ts` is who may use Workflows and the publishers
  (`canUseWorkflows`, read through `hooks/useWorkflowsAccess.ts` by Apply's home, the Data Sources
  page and `WorkflowRoute`); `dataSources.ts` is the Data Sources page's addresses, and
  `dataCatalogue.ts` the page itself as data: every value, table and document as one item
  (`buildCatalogue`, from the bank and the source catalogue), the need each is filed under
  (`NEED_BY_KIND`, `NEEDS_BY_TABLE_TOOL`), the filters and their counted options, the groups the
  list is drawn in, and the query the filters ride.
  `coworkSources.ts` is the entity/resource model (a resource's `table`, for Workflows),
  the search bar's two-list lookup (`searchSources`, where each side matches on its *own*
  account), the per-publisher lookups (`entityById` / `entityResources`)
  and the library reducers (adding a document follows its publisher; dropping a publisher
  drops its documents). (`xlsx.ts`, the minimal dependency-free
  `.xlsx` writer that Cowork's retired Deliverables exported through, stays for the tool card's
  and the Projects tab's exports.) `coworkContent.ts` is the one impure one: it installs
  the wiki bundle's lookup *and* registers Cowork's sample documents as virtual vault files,
  which is what lets both kinds of resource open in `ConceptPopup` rather than a second
  reader. The two rules to keep are in `docs/cowork.md` — nothing is invented, and there is
  no second viewer.
- `knowledgeBase.ts` / `aiConnector.ts` — the **AI connector**'s build-time half
  (`docs/ai-connector.md`). `readKnowledgeBaseSources` is the one list of what an assistant can
  read (root exam pages, `Concepts/`, all of `Resources/`, `Guides/`, the question bank, the exam
  catalogue and alias table), taking an injected `VaultReader` so it stays free of Node imports;
  `buildKnowledgeBase` turns it into the export through the app's own parsers (`parseQuestion`,
  `parseExamSyllabus`, `extractSourceMaterial`, `factCheckBadge`), withholding any question with an
  open critical finding. `aiConnector.ts` holds the public addresses (connector URL, skill zip) the
  Settings popup (`AiAssistantsSheet` in `components/you/SettingsSheets.tsx`) and `llms.txt` hand out. The run-time half is
  plain JS under `quiz/api/_mcp/` (`protocol.js` both MCP eras, `server.js` tools/resources/prompts,
  `knowledgeBase.js` index + search, `load.js`, `usage.js` the usage log and link tags); a few helpers are mirrored there
  (`normalizeTerm`, `objectiveKey`, `normalizeAnswerText`) and pinned by `mcpServer.test.ts`.
- `battle.ts` / `battleDisplay.ts` / `battleSetup.ts` / `battleRoom.ts` / `battleSession.ts` /
  `battleTransport.ts` / `battleLobby.ts` / `battleMatchmaking.ts` / `battleTopics.ts` / `battleDraft.ts` /
  `battleMusic.ts` / `battleMusicPlayer.ts` — **Quiz Battle** (`docs/quiz-battle.md`). `battle.ts` is the game as a
  pure reducer (`battleReducer`: tick / buzz / answer / ready / next / forfeit, each carrying its
  own time; a disallowed event returns the state by identity), the scoring constants, the
  summary, and the question pool (`isBattleQuestion` — multiple choice only — over
  `filterQuestions`). `battleDisplay.ts` is how it is drawn: the two **player colours** (sky and
  fuchsia, `playerAccentStyle` — identity, never a verdict; style guide §2.3) and the words a
  round is told in. `battleSetup.ts` is the remembered setup. The online half:
  `battleRoom.ts` is room codes and the wire protocol, with a validator for every message
  (`parseMessage` / `parseBattleState` — the channel is public to whoever has the code);
  `battleSession.ts` is `HostSession` (runs the reducer, sends the redacted room on every change
  and every 2 s) and `GuestSession` (sends moves, draws the room shifted onto its own clock),
  framework-free and tested against each other over an in-memory channel — the host also runs
  the **draft** (`openDraft`, the draw's and the strikes' clocks and their grace, the deal, then
  `start`, and each coin round's toss — `settleCoin`, after the reducer, so its rules are
  untouched); `battleTopics.ts` is the topics an exam offers (`topicCatalogue`, grouped by the
  syllabus); `battleDraft.ts` is the draft as data: a hand (`cleanHand`, `topUpHand`), a missed
  strike (`autoStrike`), the pairing and its order (`dealPairs`, `orderPairs`, `roundPairs`), a
  round's question and its fallbacks (`drawRound`), the pair reader over Concept Craft's
  `readPair` (`battlePairReader`), and the `BattleDraft` the room carries, redacted per seat
  (`redactDraft`) — plus the words the draft is told in, kept out of `battleDisplay.ts` because
  that module is in the first-paint bundle; `battleDraftVault.test.ts` plays it on the real bank
  (`BATTLE_DRAFT_MEASURE=1` prints the coin share); `battleTransport.ts`
  is the channel — Supabase Realtime broadcast, or BroadcastChannel with
  `VITE_BATTLE_TRANSPORT=local` (the e2e suite). The **matchmaking lobby**: `battleLobby.ts` is
  its rules as data (entries and handshake messages validated, the queue, `planMatches` — the
  pairing every device computes alike — and the matched exam); `battleMatchmaking.ts` is
  `MatchmakingSession`, one player's end of it (or an *observer*, which only counts — the
  Battle page's "No one's in the lobby right now"), plus `presenceOverBroadcast`, the presence
  the BroadcastChannel build and the tests emulate (Supabase has its own). The **music**:
  `battleMusic.ts` writes the generative score (84 bpm, an eight-bar harmony, a line drawn
  per beat, three intensities; every note from the pentatonic, nothing sustained above 1 kHz)
  and holds its on/off switch; `battleMusicPlayer.ts` plays it, look-ahead scheduled onto
  `soundGraph()` from `soundEngine.ts`, driven by `setBattleMusic(intensity | null)` —
  `useBattleMusic` in `hooks/useBattle.ts`, with the intensity from `battleMusicIntensity` in
  `battleDisplay.ts`. The battle's cues are `BATTLE_RECIPES` in `soundConfig.ts`. All pure
  modules are tested.
- `featureFlags.ts` — build-time feature flags (`COWORK_ENABLED`, `TUTOR_ENABLED` and `TUTOR_OPEN_TO_ALL` (the Tutor; the e2e build's `VITE_TUTOR_PREVIEW=on` opens it only to a page that sets `actuarial_tutor_preview`), `RESEARCH_AI_ENABLED`, `RESEARCH_TAB_ENABLED`,
  `STREAK_ENABLED`, `XP_ENABLED`, `STICKERS_ENABLED`,
  `LEAGUES_ENABLED` and `LEAGUES_OPEN` (off: the League row and screen say *Coming soon*, with classes; `docs/community-strategy.md`; the e2e build sets `VITE_LEAGUES_PREVIEW=on`), `DAILY_PLAN_EMAIL_ENABLED`, `PODCAST_ENABLED`, `FACT_CHECK_UI_ENABLED`, `TOUR_ENABLED`, `GAMES_ENABLED` — off: the Quiz tab's Games row is hidden while Quiz Battle and Concept Craft are in development, their pages still open by address; the e2e build sets `VITE_GAMES_PREVIEW=on`). `TOUR_ENABLED` is
  **off**: the guided onboarding tour (`components/OnboardingTour.tsx` +
  `hooks/useOnboardingTour.ts`) is parked pending a simpler rebuild, so `App.tsx` doesn't
  mount it and Help, on You, hides the "Take the tour" row. The component, store and
  the `data-tour` markers across the app are left intact — re-enabling is a one-line change.
- `research*.ts` (researchOntology / researchMetrics / researchPeriods / researchProjectMeta) — Research-tab logic (flag-gated)
- `flashcardSync.ts` — cross-device persistence for the flashcard state: the collected
  set (`hooks/useCollectedCards`) and the deck / custom order
  (`hooks/useFlashcards`). Both stores stay synchronous and localStorage-first; this
  module holds the pure merge functions and the Supabase reads/writes against
  `user_collected_cards` / `user_flashcards` (row per card, so
  two devices converge instead of clobbering). `hooks/useFlashcardSync.ts` orchestrates
  it, mounted at the app root as `components/FlashcardSync.tsx`. The rule to keep in mind:
  local state is unioned into the server **once per device per user** (so guest work
  survives sign-in), and after that the server wins — see `docs/flashcard-collection.md`.
- `localMasteryStore.ts` / `dailyProgressStore.ts` — localStorage-backed offline fallbacks that sync with Supabase
- `github.ts` — fetches wiki content from GitHub raw URLs at runtime (for the live site, vs. the
  build-time bundle). Note that `listRepoContents` hits the GitHub **API**, which is limited to
  60 requests/hour per IP without `VITE_GITHUB_TOKEN` — don't put it on a path that has to work.
- `supabase.ts` — Supabase client + shared row types
- `seo.ts` / `seoPrerender.ts` / `seoPages.ts` / `documentHead.ts` — **SEO**
  (`docs/seo.md`). `seo.ts` is pure and runs in both the vite config and the app:
  `buildSeoPages` describes every public page from the vault (title, description,
  canonical path, breadcrumb, `noindex` for stubs), `pageHead` / `fallbackHead` say
  what the document head should hold, `headTagsHtml` writes it as HTML and
  `sitemapXml` the sitemap. The heads the app sets on its own (`fallbackHead`, `NOT_FOUND_HEAD`,
  the Store's, Tools' and Data Sources' heads, the site constants) live in `seoHead.ts`, which
  `seo.ts` re-exports: the app shell imports them from there, since `seo.ts` reads front matter
  with the YAML library. `seoPrerender.ts` is build-only (unified → a minimal hast
  serialiser): the crawlable article each page's static file carries. `seoPages.ts`
  looks the build's records up by route (`virtual:seo-pages`, wiki chunk only);
  `documentHead.ts` writes a head into the live document by the same selectors the
  static files use. Imports in `seo.ts` and everything it reaches are relative —
  which is why `findSyllabiForConcept` lives in `wikiParser.ts` (re-exported from
  `conceptMatch.ts`) and `examIds.ts` imports `./wikiParser`.

`*.test.ts` files sit alongside the modules they test (vitest). There are **about 350 test files /
~7000 tests**, concentrated on the trickiest logic (mastery, study plan, parsing, ontology
matching, the gamification engines, the sound catalogue, the research/resource-timeline
modules, and the AI connector's protocol and tools — `mcp*.test.ts` exercise the plain-JS
endpoint under `quiz/api/` the way `passRate*.test.ts` do theirs).

## Feature flags & the Research tab

`quiz/src/lib/featureFlags.ts` holds build-time flags (plain module constants, no env vars,
annotated `: boolean` so both branches stay type-checked). Two of them gate a large,
**currently-off** feature — the **Research tab**, a Canadian P&C insurance research corpus
with search, a resource timeline, source-collection "projects", and an AI "Ask" assistant:

- `RESEARCH_TAB_ENABLED = false` — hides the whole tab. The nav drops the Research entry and
  `/research` redirects to `/wiki` (see `App.tsx`; its row on Study Guides' home,
  `pages/wiki/WikiHome.tsx`, is drawn only while the flag is on).
- `RESEARCH_AI_ENABLED = false` — hides only the AI surfaces (the "Ask AI" search button +
  answer panel, and the project "Ask"/FAQ views) while leaving keyword search + source
  collection working.

**Nothing behind these flags is deleted** — the pages (`pages/Research/`), components
(`components/research/`), store (`stores/researchStore.ts`), `research*` lib modules and
hooks, the `api/research*.js` endpoints, and the `research_*` Supabase tables all remain.
Re-enabling is a one-line change per flag. Read `docs/research-ai-disabled.md` before
touching any of this. When making unrelated changes, remember the disabled branches still
compile — don't "clean up" the flagged code as dead.

## Content conventions (markdown vault)

- Wiki links use Obsidian syntax: `[[Concept Name]]` or `[[Concept Name|Display Text]]`.
- Concept pages (`Concepts/*.md`) follow the `actuarial-concept-definitions` skill. Since
  2026-11-06 the shape is short and open: figure → `A **Term** is …` (a singular noun) →
  `> $$formula$$` → one bullet per term the words before it didn't define (a new term is a
  sentence, never a bullet) → a folded `> [!example]- <the whole question> {Example}` right under
  it (the `{Example}` tag draws it as a green card with an *Example* pill —
  `WORKED_EXAMPLE_STYLE` in `MarkdownCallout.tsx`; untagged, `[!example]` is a learning objective)
  → `##` sections, one per variation, headed plainly, each built the same way → an optional
  `[!idea] The idea` (one sentence; a table or worked line expanding it goes below the card as
  plain text) and at most one `[!trap]`, both open. No running example, *Try it* or *Exam
  traps* fold. A rule on another page is linked at its heading, `[[Page#Heading|rule]]`, which
  the concept popup opens scrolled to (`headingSlug` in `lib/wikiRoutes.ts`; every `##`/`###`
  carries that id). One symbol per thing across an exam (Exam P's
  table is in the skill's `references/vault-mechanics.md`: $S$, $s$, $E$/$F$, ${}_nP_k$,
  $\binom{n}{k}$). Every page is converted (2026-12-18; Probability, Combinatorics, Permutation are the
  models; Pure Premium, Loss Ratio and Exposure Base for an actuarial page), and the skill's
  `shape_check.py` checks a page against the shape. `[!idea]` and
  `[!trap]` are **note cards** — always open, in the Examiner's report shape (`MarkdownCallout`,
  style guide §7.2b). Nothing callout-shaped goes above the bullets: the opening is read by
  Concept Craft's recipe reader (`pageOpening`, which skips a leading figure) and the SEO lead.
  `Resources/Books/` pages have their own skill, `resource-pages`.
- Exam pages use callout blocks (`> [!example]-`) listing learning objectives with weight
  percentages, e.g. `{23-30%}`. The app draws each as a card (`lib/examPage.ts`): the lines
  as written, the concepts they link as pills under them.
- The study tips under `Guides/<exam page>/` are still bundled (`virtual:exam-guides`) but no
  surface renders them: the exam page's orientation row — the **Exam Readiness Score** card
  beside the **How to Study** card — was removed, along with the `<div class="exam-guides"></div>`
  position marker the exam pages used to carry. Each tip is a vault page —
  `Guides/<exam page>/<tip>.md`, e.g. `Guides/Exam MAS-I (CAS)/Format and pacing.md` — with
  frontmatter `exam`, `section` (`exam-day` / `how-to-study`, authoring context only) and
  `order`. Write the body like a concept page: no `# Title` (the file name is the title),
  markdown, `[[Wiki Links]]` and LaTeX all fine. The folder name is what ties a guide to its
  exam — `examIdFromFile`, so a dash-less exam picks up a `-1` suffix and Exam 5's key is
  `5-1`.
- A guide page at the **top level** of `Guides/`, beside those folders, belongs to no exam —
  it is an orientation to the course of study itself (`Guides/How to Study for Actuarial
  Exams.md`). It is authored the same way (no `# Title`, wiki-links and LaTeX fine, no
  frontmatter needed), rides along in `virtual:wiki-content`, and is listed on the Study
  Guides home page from `GENERAL_GUIDES` in `data/examGuides.ts` — which is where the card's
  title, one-line description and vault path are authored. It stays out of
  `virtual:exam-guides`, which only walks the exam folders. Its questions are
  `> [!question]-` callouts, which `MarkdownCallout` draws as soft grey FAQ cards (no side
  rule, body-size answers). A bare `%%credential-path%%` line — an Obsidian comment, so the
  vault shows nothing there — is swapped by `WikiArticle` for the interactive SOA/CAS path
  (`components/wiki/CredentialPath.tsx`): start → associate → fellow → continuing education,
  authored in `data/credentialPaths.ts` and held in step with `data/tracks.ts` both ways by
  its test. It is the first thing on the guide, and each designation page (below) places it
  too, naming itself — `%%credential-path ACAS%%` — so it opens on that society at that
  stage (`readCredentialPathMarker`; a name no stage has is left on the page as text). The continuing-education stage (CE/CPD rules, iCAS's CSPA and cat credentials,
  CERA, FCIA) has no track behind it and is transcribed from the societies' own pages.
- The six credential pages — `Concepts/Associate of the Casualty Actuarial Society
  (ACAS).md` and its ASA / FCAS / FSA / ACIA / FCIA siblings — are what the Study Guides page's
  track headings open. `data/tracks.ts` names them (`Track.conceptPage`), so a renamed page is a
  one-line change there. Each is short: a one-sentence definition (no `##` heading repeating the
  title), then its `%%credential-path <designation>%%` line — the **route**, drawn down the page
  (`components/wiki/CredentialPath.tsx`: a stop per stage, the page's own open and marked *This
  page*, a SOA / CAS / CIA switch), carrying the reader's own progress on each requirement
  (`lib/credentialProgress.ts`: done, studying with the readiness score, from `exam_progress`;
  nothing for a reader with nothing on the path) — then only what the route doesn't say. No
  requirements list: the route is the list. `credentialPaths.test.ts` fails if a marker goes
  missing. **`Concepts/Credential Path.md`** is the page about choosing between the societies:
  its `%%credential-map%%` line is `components/wiki/CredentialMap.tsx`, the three societies'
  credentials on one map (P and FM one trunk splitting into the SOA and CAS, the CIA from a
  degree, dashed where credit carries over), a tapped node opening that stage underneath.
- Every exam page ends with a `## Source Material` heading over a
  `> [!answer]- Source Material` callout: one top-level bullet per syllabus reading (a
  `[[wiki link]]`, normally to a `Resources/Books/` page) with an indented bullet naming the
  chapters or sections covered. The vault keeps the callout — it is what Obsidian renders,
  and `parseExamSyllabus` reads its links — but the app doesn't: `lib/sourceMaterial.ts`
  lifts the entries out and `WikiArticle` renders them as
  `components/wiki/SourceMaterialGallery.tsx`, the same shelf of cover/title/metadata cards
  the Resources page shows, with each card carrying its reading assignment — and the
  Resources page's own filters above it (Publisher, Year, Vintage with its Added / Dropped
  row; `sourceMaterialShelf` in `lib/sourceMaterial.ts`, the marks shared through
  `components/wiki/VintageChanges.tsx`), less the Exam strip, since the page is one exam. The
  metadata comes from the resource page's front matter via the wiki index, so a source with
  no `Resources/Books/` page still gets a card, just a bare one. Obsidian inline footnotes
  (`^[…]`) in a reading line are flattened into parentheses, and a `[[link]]` in a note to
  its text. A reading line that opens with learning-objective codes (`A1, C1-C5`) gives
  the shelf a **Learning objective** filter (`readingObjectives` / `objectiveFilterOptions`
  in `lib/sourceMaterial.ts`), each code named from the page's own numbered objectives —
  but only where every cited code is one the page numbers. Exam 5, 7, 8, 9, MAS-I,
  MAS-II and PCPA have it; Exam 6U cites codes from an earlier outline than its objectives'
  numbering, so it gets none until the two agree; and a page can switch it off with
  `%%objective-filter: off …%%` inside its Source Material callout — Exam 6C does, because
  CAS's Fall 2026 reading table kept the Fall 2025 numbering of the domain C tasks it
  reworded (`extractSourceMaterial(md).objectiveFilter`). A task's `*Key concepts:*` line
  (editorial, marked) keeps a concept on the syllabus that the outline's own words don't
  name — the exam pages transcribe CAS's and the SOA's words and put the vault's additions
  there (content decision D8). `sourceMaterial.test.ts` holds Exam 5's, 6C's and MAS-I's
  readings to their objectives.
- **Every** content file (`questions/`, `Concepts/`, `Resources/`, the root syllabus pages) carries a
  `verification:` block as the last key of its YAML frontmatter — including concept and exam
  pages, which is why they now have frontmatter at all (`WikiArticle` already stripped it).
  Never hand-edit `content_hash`, `status`, `open_findings` or `open_critical`: they are
  derived, and `python3 scripts/verify_check.py --sync` owns them. A new content file with no
  block is backfilled by the same command. See `docs/verification.md`.
- Question files (`questions/<exam-id>/*.md`) have YAML frontmatter: `id`, `exam`, `topic`,
  `learning_objective`, `difficulty` (`easy`/`medium`/`hard`), `type`, `wiki_link` (array
  of concept paths), `answer`, `points` — followed by the question body, options, and an
  `## Explanation` section (LaTeX via `$$...$$`). A `wiki_link` entry is the concept's vault
  path with no `.md` and **every space written `+`** — `Concepts/Bayes+Theorem`, never
  `Concepts/Bayes Theorem` — and every reader of it (`parser.ts`, `studyPlan.ts`,
  `questionFilters.ts`, `knowledgeBase.ts` …) turns the `+` back into a space before matching.
  A question file sits **directly** in its bank's folder: the build collects
  `questions/<exam-id>/*.md` and nothing deeper (`validate_content.py` warns about a nested
  one; a log may not be renamed, so a file is moved by copying it to its new path and
  withdrawing the old one, as the four early seed questions under `exam-p/probability/`,
  `exam-p/statistics/` and `exam-fm/interest/` were, to `p-an-010`–`012` and `fm-an-001`). Current banks: `exam-p`, `exam-fm`,
  `exam-fam` (the SOA's two FAM sample sets — FAM-S as `fams-<n>`, FAM-L as `faml-<chapter>-<n>`
  after its numbering by AMLCR chapter — and six of the vault's own, `fam-an-001` …),
  `exam-srm` (the SOA's SRM sample set, `srm-<n>`, and five of the vault's own, `srm-an-001` …),
  `exam-astam` (written answer: the SOA's ASTAM sample set as `astam-<n>`, its seven released
  sittings, Spring 2023–Spring 2026, as `astam-<year><s|f>-q<n>` — the Excel-workbook question of
  each left out — and two of the vault's own, `astam-an-001` …), `exam-altam` (the same shape: the
  SOA's ALTAM sample set as `altam-<n>`, most of its questions old MLC and LTAM papers', and its
  seven released sittings as `altam-<year><s|f>-q<n>`), `exam-pa` and `exam-atpa` (the vault's own
  questions on the syllabus concepts, `pa-an-001` …, `atpa-an-001` …: both exams are sat as
  projects, so the SOA publishes nothing to convert into a bank),
  `exam-mas-i`, `exam-mas-ii`, the three DISCs' `exam-disc-da` / `exam-disc-rm` / `exam-disc-ia`
  (the vault's own questions, `discda-an-001` …), `exam-5` (hundreds of questions each), `exam-6c` — the
  fourteen Fall 2012–Fall 2019 Exam 6-Canada papers, 431 questions (Fall 2012's 37 unverified) — `exam-6u` (the CAS's
  Exam 6-US papers, `cas6u-<year><s|f>-q<n>`; all fourteen converted and
  fact checked — `docs/question-sources.md`, Step 1; beta), `exam-6i` (the CAS's own 6I sample
  workbooks, `cas6i-sample-<n>`, written by `scripts/cas_xlsx.py`, which also wrote the CAS's retired items, `cas5-practice-<n>` and
  6C, 7, 8 and 9's; two of them Canadian and so in `exam-6c`;
  fact checked, with the vault's own `cas6i-an-<n>`), the 23 FSA courses' banks
  (`exam-gi-101` … `exam-inv-201`: the SOA's curated sets of the old written-answer exams' questions,
  `<course>-<old exam>-<year><s|f>-q<n>`, `originally_exam` the old exam, written by `scripts/fsa_extract.py` and
  `fsa_write.py`, and the courses' own sittings since November 2025, `<course>-<year><mar|jul|nov>-q<n>`, written by `scripts/fsa_sitting.py`; Step 3 there), `exam-f1pc`
  (the CIA's June 2025 FCIA Exam 1-PC paper with its participants' sample solutions, `cia-f1pc-2025s-q<n>`,
  converted by `scripts/cia_extract.py` — Step 4 there; a French answer is shown in English first with the
  published French folded below, and an answer's errors in a `[!warning] Errors in this answer` callout, both from
  sidecars, `scripts/cia_translations/` and `scripts/cia_notes/`, bound to the answer's sha256, and a part the CIA left unanswered solved by Actuarial Notes from `scripts/cia_solutions/`, its figures computed from the question's own tables by `scripts/cia_solve.py`; a second agent's check verifies a question carrying them; F1PC, F2PC and F3PC are beta, each with the vault's own questions beside the paper's, `f1pc-an-<n>` …), the CIA's
  fourteen other solved 2025 papers (`exam-f1fie` … `exam-f3ret` and `exam-acia-capstone`, 136 questions, the same
  converter and sidecars; F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET, F1FIE, F2FIE and the Capstone are fact checked and beta), those exams' 2024 papers and F3FIE's May 2025
  one (`exam-f3fie`, 140 questions with nine from the solved papers: `no_solution`, below) and `exam-7` /
  `exam-8` / `exam-9` — the 2012–2019 Exam 7 and Exam 8 papers: reserving in `exam-7`,
  classification and individual risk rating in `exam-8`, and in `exam-9` with
  `originally_exam:` Exam 7's ERM questions (CAS moved Brehm's ERM there) and Exam 8's
  reinsurance and catastrophe questions (Clark, Bernegger, Grossi & Kunreuther). `exam-9` also
  holds Exam 9's own seven Spring 2013–2019 papers (`cas9-*`, 172 questions); their syllabus
  ("Financial Risk and Rate of Return") was mostly BKM's *Investments* and the rate-of-return
  papers, so only the 23 on readings today's Exam 9 kept (Panning; Coval, Jurek & Stafford;
  Cummins's capital allocation and CAT bonds) are on it, the rest `off_syllabus`. Two optional keys
  say a question has outlived its paper's syllabus: `originally_exam` (the material moved to
  the exam in `exam`, so it stays off that exam's past-paper shelf) and `off_syllabus: true`
  (no current exam covers it — Exam 7's old valuation questions, Exam 8's NCCI hazard-group
  mapping and Mahler's excess-ratio estimation, and Exam 6C's pre-IFRS 17 valuation (PfADs and
  MfADs, premium deficiency and DPAE, the future-income-tax asset, asset-yield discount rates,
  IAS 39 bond classes), A.M. Best's BCAR (Feldblum Section 5, now excluded) and U.S.-only
  regulation such as TRIA and Dodd-Frank, and Exam 9's old portfolio theory, bond management,
  Hull, Butsic, Goldfarb, Bodoff and rate-of-return questions; kept for the record, out of
  quiz draws, still found by its sitting, its id or a search, and not held to the exam page
  by `syllabus_lint.py`). A third, `no_solution: true`, is a question published without a solution
  and with none here yet (the CIA's 2024 papers): served and hidden as an off-syllabus one is, marked
  *No answer yet*, never graded, scored or recorded, and not served by the AI connector
  (`lib/noSolution.test.ts`). Give it an answer and drop the key. A CAS question with no lettered parts is `type: multi-part` with
  `### Explanation` / `### Examiner Report` and no `## Part` heading — under `## Explanation`
  the app parses it to nothing; `lib/questionBank.test.ts` fails on any file that doesn't parse.
- Comprehension-check files (`comprehension-checks/<exam-id>/<Concept Name>.md`) used to gate
  flashcard collection and are now rendered nowhere (kept in the vault): YAML frontmatter (`concept`, `exam`, `topic`, `correct` letter) + a `- A) …` option
  list, then an authoring-only `<!-- rationale -->` comment. One file per concept; the filename is
  the concept's display name. See `docs/flashcard-collection.md` and the
  `flashcard-comprehension-check` skill.
- Dated resource pages (`Resources/Regulation|Events|Benchmarks/*.md`) carry frontmatter
  with a `date`/`type` and source links (`source_url`, `source_type`, `pdf_url`) — these feed
  the Resources timeline/heatmap. See `docs/research-corpus-plan.md` for the full schema.
- Resource pages (`Resources/<folder>/*.md`) follow `docs/resource-pages.md`. **A new one goes in
  the folder its `Type` names** — `Papers/` (Paper, Study Note), `Reports/`, `Standards/`
  (standards of practice, accounting standards, educational notes), `Regulation/` (guidelines,
  instructions, returns, legislation), `Data/`, `Benchmarks/`, `Books/` (books, guides) — and its
  filename (its address) is unique across every folder and doesn't clash with a concept page.
  Existing `Books/` pages stay put. Frontmatter `Title`, `Authors`,
  `Publisher`, `Year`, `date`, `Edition`, `Type`, `Code`, `ISBN`, `Available from` — in that
  order, every value double-quoted — then the body's fixed shape ending in `## Sources`.
  `python3 scripts/resource_lint.py` checks it (CI: `content-validation.yml`).
- `scripts/*.py` are batch maintenance tools for the content vault — e.g.
  `standardize_questions.py` enforces a canonical topic→concept→learning-objective mapping
  (`ontology_map.py` is the data table it consumes), `update_wiki_links.py` rebuilds
  `wiki_link` arrays, `generate_coverage_report.py` regenerates `Concepts Without Review
  Questions.md` (per exam: syllabus concepts no question in that exam's bank is tagged with),
  `tag_missing_concepts.py` backfills concept tags. Run these when doing bulk content
  cleanup, not for one-off edits.
- `pdf_extract.py` / `question_classify.py` / `question_write.py` / `question_lint.py`
  (+ `mdmath.py`) — the **PDF → question bank** pipeline; see
  `docs/pdf-question-pipeline.md`. `pdf_extract.py` and `resource_extract.py` are the only
  scripts in the repo with a non-stdlib dependency (PyMuPDF, imported lazily so the rest
  stays importable without it). `mdmath.py` is the math-aware text normaliser the pipeline and the linter share —
  it mirrors what `quiz/src/lib/vaultMath.ts` fixes at render time and covers what the
  renderer cannot (a literal `\n` escape, an `align*` row packing formula and result,
  OCR characters). Tests: `scripts/test_pdf_pipeline.py`.
- `verify_lib.py` / `verify_check.py` / `verify_targets.py` / `verify_context.py` /
  `verify_record.py` / `sync_reports.py` / `generate_validation_status.py` — the **VERIFY**
  toolchain. The **packet tooling** beside it (`docs/verification-plan.md` §4):
  `verify_sources.py` (the shared source cache, outside the repo, OCR'ing scans),
  `verify_paper.py` (one past paper and every question sat on it: blind stems, stems
  located and diffed in the booklet, the report side), `verify_route.py` (concept →
  syllabus task → reading → focus pages, one packet per reading), `verify_record.py batch`
  and `verify_targets.py --by-source`. Cloud sessions get PyMuPDF and Tesseract from
  `.claude/hooks/session-start.sh`. Tests: `scripts/test_verify_wave0.py`. `verify_check.py` is the CI gate (and `--sync` the repair pass);
  `verify_record.py` is the only supported way to write a finding, resolution or status —
  it dedupes findings by fingerprint and refuses to mark anything `verified` without a
  cited source. Stdlib only, no PyYAML. Tests: `python3 -m unittest discover -s scripts`.
- `generate_concept_figures.py` (+ `figure_kit.py`, `figure_registry.py` and the builders in
  `scripts/figures/`: `mass_kit.py` and one `mass_<exam>_<n>.py` per batch of an exam's
  concepts) draws the per-concept SVGs in `Media/Figures/` and inserts their embeds. Every
  figure is black and white in the **Mass** style (ink and ground only, no grey — the test
  fails one that draws grey); read `scripts/figures/BRIEF.md` before drawing one. The figures
  are **generated** — edit the builder, not the SVG. See `docs/concept-figures.md`. In the app
  a figure is shown by default under a small **Hide figure** link at the top right that stays put and reads **Show figure** once hidden, one
  choice for the concept page and the reader (`components/wiki/FigureFold.tsx`,
  `hooks/useFiguresCollapsed.ts`; `docs/image-refresh-plan.md`).
- `question_image_tones.py` — which question scans invert in dark mode (greyscale on white
  paper) and which go on a white plate, read off the pixels into
  `quiz/src/data/questionImageTones.json` (`lib/questionImageTone.ts`). Re-run after adding a
  scan; `--check` reports a stale file. Needs Pillow.
- `dataset_extract.py` — published tables → the **Actuarial Tools** Data Sources
  (`quiz/src/lib/tools/data/datasets/*.json`): NCHS's and Statistics Canada's life tables, BLS's
  and Statistics Canada's price indexes, the Treasury's par yield curves, each file's URL, sha256
  and date read recorded with the licence. Downloads cached outside the repo (`--cache`,
  `--offline`); openpyxl for NCHS's `.xlsx`. Tests: `scripts/test_datasets.py`.
- `osfi_extract.py` — OSFI's insurer filings from the **Open Government Portal's API**
  (`datastore_search`, OGL-Canada) → `.osfi/<dataset>/<period>/`: one quarter of PC1–PC4 (or the
  Life returns) paged, cached outside the repo, hashed, labelled with OSFI's own bilingual labels,
  and checked (each filed MCT ratio recomputed, balance-sheet identities), findings never
  corrections. Manifests, institutions and checks are committed; labels and values are rebuilt by
  re-running it. Stdlib. Tests: `scripts/test_osfi_extract.py`. See `docs/osfi-pc-data.md`.
  `export-summary --to <quarter>` writes PC4 page 10.00, every quarter, to
  `quiz/src/lib/tools/data/filings/osfi-pc4-summary.json` — what **Insurer Return** and
  **MCT Ratio** read. The engine never carries it: it is *installed* (`lib/tools/filings.ts`),
  fetched by the app (`lib/toolFilings.ts`) and by the connector (`/ai/osfi-pc4-summary.json`),
  and an input may be a filed cell, `{ "filed": "osfi-pc:<quarter>:<id>:<address>" }`. Never
  hand-edit the file; re-run the export. See `docs/osfi-tools-design.md` §8.
- `cia_programs.py` — the CIA's accredited programs and their mandatory courses → `quiz/src/data/ciaPrograms.json`
  (one page, hashed and dated; `--check` reports a stale copy; never hand-edit the JSON), searched by
  `lib/ciaCourses.ts` for the credit checker (roadmap L36, `data/examCredits.ts`). Stdlib. Tests:
  `scripts/test_cia_programs.py`.
- `tool_fixtures.py` — published worked examples → **Actuarial Tools** fixtures
  (`quiz/src/lib/tools/fixtures/*.json`): Friedland's and Werner & Modlin's exhibits read off
  the CAS's PDFs, each checked by sha256, with no model retyping a number. PyMuPDF, imported
  lazily. Tests: `scripts/test_tool_fixtures.py`. See `docs/actuarial-tools.md` §17.
- `resource_extract.py` / `resource_lint.py` — the **resource-page** pipeline
  (`docs/resource-pages.md`): the first fetches a page's real document and extracts what
  can be read rather than judged (sha256, metadata, bookmark outline as vault markdown,
  contents pages, page text, images of pages with no text layer; an HTML page's headings
  and citation tags; a workbook's sheets), the second is the CI lint for the page shape
  (`--fix` canonicalises the frontmatter). Tests: `scripts/test_resource_pages.py`, which
  also holds every resource page, in every folder, to zero lint errors.
- `generate_resource_covers.py` (+ `cover_kit.py`) draws the resource pages' cover
  images in `Media/Attachments/… - Cover.svg` and inserts their embeds, skipping any page
  that already has a real jacket. Also **generated** — edit the builder.
  See `docs/resource-covers.md`.

## Running things

```bash
cd quiz
npm install
npm run dev        # vite dev server
npm run build      # tsc + vite build (with a 4 GB heap: the build needs more than Node's ~2 GB default)
npm run lint       # eslint src --ext ts,tsx
npm test           # vitest run
npm run mcp:local  # after a build: the AI connector at http://localhost:8787/api/mcp
npm run size       # after a build: first-paint bytes against the CI budget
```

Vite plugins (`vite.config.ts`) bundle the markdown content at build time via virtual
modules that read directly from the repo root:
- `virtual:exam-syllabi` — every root syllabus page **parsed at build time** (`parseExamSyllabus`,
  each concept's `excerpt` left out for size), emitted as a `JSON.parse` string, read by
  `hooks/useWikiSyllabus.ts` in the first-paint bundle: the browser parses no syllabus markdown.
  `useWikiSyllabus.test.ts` holds it to parsing `virtual:exam-pages`. Separate from `virtual:wiki-content` on purpose: that
  module is megabytes and is imported from `WikiLayout`'s lazy chunk, but the Dashboard,
  the navigation, the quiz builder and Flashcards all need to know *which exams exist* and none of
  them mount `WikiLayout`. They used to resolve that from GitHub's Contents API at
  runtime, so a rate-limit or outage left the app with no exams at all — an account
  could add one and never see it appear. **Which exams exist is a build-time fact; keep
  it off the network.**
- `virtual:exam-pages` — the root syllabus pages' raw markdown (`isSyllabusPage`, ~1 MB), for the
  few lazy screens that read a page's text (the Tutor, which needs `excerpt`; Analytics; the
  answerability section). Never import it from the first-paint bundle — use `virtual:exam-syllabi`
- `virtual:question-counts` — how many questions a quiz on each exam can draw (`filterQuestions`
  with the exam alone), by lower-case exam label: a few bytes, so Practice's home shows the count
  without the question bank's chunk. `lib/questionCounts.test.ts` holds it to the bank
- `virtual:formula-counts` — how many formulas each exam's formula sheet holds (`docs/formula-sheet.md`)
- `virtual:wiki-content` — the syllabus pages, `Concepts/`, every folder under `Resources/` (resource
  pages in any folder are indexed as documents; `installWikiBundle` in `lib/wikiBundle.ts`
  registers where each lives — `lib/resourceFolders.ts`, `resourceRepoPath`)
- `virtual:cowork-vault` — the practice resource pages read for Cowork's catalogue
  (`lib/coworkVault.ts`): title, publisher, type, year, link, the lead's first sentence
- `virtual:assumption-bank` — every `Assumptions/*.md` set, parsed by `lib/assumptionBank.ts`
  (small; Cowork's chunk reads it). A set the parser can't read fails the build
- `virtual:calculator-question-keys` — the practice questions' keys, a chunk per bank behind a list of
  the questions that have any
- `virtual:calculator-keys` — every `Keystrokes/*.md` file, parsed, by concept (the calculator's own
  lazy chunk). A file the parser can't read fails the build
- `virtual:question-banks` — `questions/`, **a chunk per exam** (`lib/questionBanks.ts`): the manifest
  is an index (`lib/questionIndex.ts`: which bank holds an id, tags a concept or sat a paper, and how
  many questions a quiz on each concept draws) and a loader per bank for `virtual:question-bank/<folder>`,
  its own files, and `virtual:question-borrowed/<folder>`, the ones it borrows from other exams, so
  opening an exam never downloads another's bank. A folder holds one exam's questions (the build
  fails otherwise). It was one chunk of every exam until 2026-12-24. **Never import it statically** —
  `npm run size` (`scripts/bundle-budget.mjs`, a CI step) fails a build whose first paint
  (the entry script, what it preloads and its CSS, gzipped) is over budget
- `virtual:comprehension-checks` — `comprehension-checks/<exam-id>/`
- `virtual:exam-guides` — the tip pages under `Guides/<exam page>/` (their markdown rides
  along in `virtual:wiki-content`; bundled but unrendered — see `lib/examGuides.ts`). A
  general guide at the top level of `Guides/` rides along in `virtual:wiki-content` too, but
  never in this module
- `virtual:resource-timeline` — the dated `Resources/{Books,Events,Regulation,Benchmarks}/`
  pages that power the Resources timeline/heatmap
- `virtual:podcast-scripts` — every concept page's daily-podcast script hashes, by slug
  (`buildScriptHashes` in `lib/podcastScripts.ts`, ~60 KB, the podcast's own chunk). The vite
  config runs the Listen pipeline to make it, which is why `listenTokens.ts` and what it imports
  use relative imports and read no Vite env (`stripFrontmatter` / `BREADCRUMB_RE` live in
  `wikiParser.ts`, re-exported from `wikiMarkdown.ts`)
- `virtual:learning-paths` — what each exam's Recommended path is worked out from (concepts, torque
  ranks, links; `lib/learningPathBuild.ts`), for the study plan; fetched lazily
- `virtual:reading-routes` — each exam page's current readings and the syllabus concepts tied to
  each reading's own divisions (`lib/readingRoutes.ts`), for Today's Read step; fetched lazily
- `virtual:team-media` — the concept figures' file names, each resource page's first picture and
  its `Available from` link (how a project's public source finds its resource page),
  for the Community Projects screens' pictures (`lib/teamMedia.ts`, read only by their lazy chunk)
- `virtual:updates` — the weekly posts in `Updates/` (`virtual:updates-live`: whether there is one)
- `virtual:store-books` — the Store's textbook aisle: the `Resources/Books` textbooks with
  an ISBN that an exam assigns, with each exam's chapters (`lib/storeBooks.ts`, ~20 KB)
- `virtual:seo-pages` — every exam, concept and resource page, described (`lib/seo.ts`).
  The same plugin (`seoPagesPlugin`) writes, after a build, one static
  `dist/wiki/<kind>/<slug>/index.html` per page and `dist/sitemap.xml` — the sitemap is
  generated, never hand-edited (see `docs/seo.md`)

The `ai-connector-assets` plugin also **emits** three files into the build (not virtual modules —
the app never imports them): `ai/knowledge-base.json` (the whole vault for the MCP endpoint,
~45 MB), `ai/actuarial-notes-skill.zip` (`quiz/skills/actuarial-notes/`, zipped with
`lib/xlsx.ts`'s `buildZip`) and `llms.txt`; the dev server serves all three, rebuilt per request.

If you add new top-level exam files or content directories, make sure the relevant collector
picks them up — `readKnowledgeBaseSources` in `lib/knowledgeBase.ts` included.

`quiz/.env.example` lists required env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
`VITE_GITHUB_REPO`/`VITE_GITHUB_BRANCH` (for runtime content fetches), `VITE_GITHUB_TOKEN` —
and the optional `VITE_BATTLE_TRANSPORT=local`, which plays online Quiz Battles over the
browser's BroadcastChannel instead of Supabase Realtime (two tabs; set by the e2e config).
Server secrets (e.g. `GOOGLE_CLOUD_TTS_API_KEY`, Stripe keys, `ANTHROPIC_API_KEY`) are set
via `supabase secrets set`, never as `VITE_*`.

## Backend (Supabase)

- `supabase/migrations/` — SQL migrations, dated filenames (`YYYYMMDD_description.sql`).
  They cover: concept mastery, quiz sessions, exam progress, study plan config/cache,
  user subscriptions/gems/cosmetics, beta codes, daily completions, store expansion,
  flashcard sync (collected cards + deck), project sync (PCPA attempts + workspace files), and
  (most of the recent additions) the flag-gated **research** feature — `research_documents`,
  full-text search, ontology, projects, project questions/sections, cron.
- `supabase/functions/` — Deno edge functions: Stripe checkout/portal/webhook/sync,
  account deletion, beta code redemption, Google Cloud TTS proxy, `research-ingest-url`,
  and `daily-plan-email` (the pg_cron-driven study-plan email sender).
- `20261111_drop_actuaria.sql` — removed **Actuaria Online**, the game layer that the four
  `*_actuaria*.sql` migrations before it added: every `actuaria_*` table and function is
  dropped and `award_gems` is back to its plain form (no risk-pool multiplier).
  `supabase/tests/run.sh` runs `supabase/tests/drop_actuaria.sql` against a throwaway local
  Postgres (the Actuaria migrations, then the drop); CI doesn't.
- `content_reports` (`20260823_content_reports.sql`) — the reader-report inbox behind VERIFY's
  "Report an issue". Insert/select own rows only; **no** UPDATE or DELETE policy, so only the
  service-role `scripts/sync_reports.py` can mark a report synced.
- `.github/workflows/deploy-functions.yml` — auto-deploys edge functions to Supabase on
  push to `main` when `supabase/functions/**` changes.
- `.github/workflows/jobs-snapshot.yml` — the Jobs page's daily list (`docs/jobs.md`, "The daily list").
- `.github/workflows/verify-check.yml` — the VERIFY gate on every PR (fails on a false
  verification claim or an edited log entry; repairs and commits back what is merely stale).
- `.github/workflows/validate-sweep.yml` — the VALIDATE sweep, run by hand (no schedule —
  roadmap D19). Opens a PR, never pushes to `main`.

## Deployment

Both the root site and `quiz/` have their own `vercel.json` (root handles `/api/*` CORS
headers for the serverless functions — `chat.js` and the flag-gated `research*.js`; `quiz/`
rewrites all routes to `index.html` for the SPA). Deploys to Vercel; Supabase edge functions
deploy via the GitHub Action above. Functions that must share the app's origin live in
`quiz/api/` (`exam-pdf.js`, `amazon-price.js`, `mcp.js` — the AI connector, which reads
the knowledge-base export from its own deployment); `quiz/api/_mcp/` and `quiz/api/_tools/` are
`_`-prefixed so Vercel doesn't route them.

## Workflows and Data Sources (what was Cowork)

Until 2026-11-14 this was **Cowork**, a second mode behind a pill beside the wordmark. It is now
part of Apply: **Workflows** (`/workflows`) and **Tools** (`/tools`) are two of its cards, and **Data
Sources** (`/data-sources`) is the row at the foot of Tools. Workflows is in **Preview**, gated by `COWORK_ENABLED`
and open only to the approved accounts in `PREVIEW_APPROVED_EMAILS` (`lib/workflowsAccess.ts`);
anyone else has no Workflows card on Apply, and `/workflows` redirects them to
Today. Tools and Data Sources are open only to `TOOLS_APPROVED_EMAILS` (`lib/toolsAccess.ts`, 2026-12-19): anyone else has no Tools card or search results, and `/tools…` and `/data-sources…` redirect to Apply. The word *Cowork* is on no screen;
the code keeps its `cowork*` names.

**Decided 2026-11-29, not built** (roadmap §3.4: A14, A15, X12): Workflows is the product for
practising actuaries, and Study Mode's job is to build the audience. Every reader will see
Workflows as *In Development* with a sign-up for updates; Apply's cards become Workflows, Tools
and Data Sources, with Projects kept on Apply (revised the same day; Practice opens on Quiz and
Flashcards, which is built). The
plans will be named Study, Workflows and Workflows for Teams. Until each is built, what is
written here and in `docs/cowork.md` is what the code does.

```
Publishers ──► Library ──► Workflow ──► Connect ──► Run ──► Run in Claude
```

A reader follows the **entities** that publish (OSFI, FSRA, the CIA, Intact, Canadian
Underwriter…), takes documents into a library, and adds them to a **workflow**
(`docs/workflows.md`) as **source** steps beside the data, calculations and concepts they feed.
Workflows opens on the reader's **library** of workflows, each a card naming its steps, with
New and the templates first. A document that publishes a table (`SourceResource.table` — FSRA's
private passenger auto **loss trend benchmarks** first) brings it as the step's data, mapped
onto a calculation's inputs the way an uploaded CSV's columns are, so a coverage's trend links
straight into Trend Factor.

Data Sources (`pages/DataSources/`) is **one catalogue** (since 2026-11-15; it was three
sections — Assumptions, Sources, Documents — each a page of its own shape). Everything a model
can take from a published document is a row of one shape, derived by `lib/dataCatalogue.ts` from
the bank and the source catalogue: a **value** (a bank figure; a figure per accident year is one
row), a **table** (a document a tool reads, `SourceResource.tool`, or whose own table a workflow
takes, `.table`) or a **document** (the rest). The page leads with **what the model needs**
(`DATA_NEEDS`: trend and inflation, loss development, expenses and profit, mortality, interest
rates, capital, company results), then **Who published it?** — the publishers as logo tiles
with their counts, each opening its page (`publisherShelf`) — then one row of filters — the Type switch, Region, Publisher,
**Ready to use**, My Library — and **the frame never changes**: a filter changes the rows and
nothing else, and all of it rides the query (`?need=…&type=…&region=…&ready=1&set=…&item=…`).
A row opens **beside the list** (`components/datasources/CatalogueDetail.tsx`; a sheet below
`lg`): the value and what it means, **Use in <tool>**, a table's **Open in <tool>**, a
document's **Read the document**, then where it comes from and its Fact Check. A blank reads
*Not entered* and sorts last. **A publisher's page is the catalogue narrowed to it**
(`/data-sources/<id>`), with the publisher's *own* logo (`SourceEntity.logo`, transcribed from
their site, monogram tile as the fallback), description and Follow above the same frame. A table
is a tool's page (`ToolPage` from `pages/Tools.tsx`) at `/data-sources/<slug>` (`toolPath`).
Every old address redirects (`legacySectionPath` in `lib/dataSources.ts` for
`/data-sources/assumptions`, `/sources`, `/documents`, `/publishers` and `/tables`;
`CoworkRedirect` in `App.tsx`; `/tools/<table>` and `/tools/assumptions` at the top of
`pages/Tools.tsx`).

Three things to know before changing any of it — all three are load-bearing, and
`docs/cowork.md` is the full account:

1. **Nothing is invented.** A source's table carries the publisher's columns and row labels,
   and its **figures stay blank** until they have been read off the publisher — the reader
   fills them in on the workflow step, and a blank carries nothing down a link
   (`coworkContent.test.ts` holds every table to a real, linked document). An assumption a
   document supplies the *row* but not the number for stays visibly blank with its locator. Same rule as the vault's pass rates and
   examiner's reports: transcribed, never constructed.
2. **There is no second reader.** A Cowork resource opens in `ConceptPopup`, the same split
   pane the study guide reads a concept in. Resources that are vault pages carry a `wikiRef`;
   Cowork's own documents are registered as **virtual vault files** at vault-shaped paths
   (`lib/coworkContent.ts`) so they render through the same `WikiArticle`. Anything that
   seems to need a bespoke viewer should become a page at a vault-shaped path instead.
3. **A `Sample` entry names no particular document.** The catalogue is seed data; entries
   marked `sample: true` stand for a *class* of document a publisher issues and carry no date
   and no link, because inventing a plausible one would put a citation in a workflow that
   nothing supports. Tests enforce this both ways (`lib/coworkContent.test.ts`), including
   that every `wikiRef` still resolves to a file that is actually in the vault.

The library store (`hooks/useCoworkLibrary.ts`) is localStorage only and holds **ids only** —
the catalogue is passed in, so it stays in the Data Sources and Workflows chunks (and the
navigation counts nothing: the workflow store reads the tools engine, and the navigation is in the
first-paint bundle). Populating the corpus more deeply is the next phase.

## Working conventions observed in this repo

- Commit/PR style: short, imperative, present-tense summaries (e.g. "Fix mobile Quiz tab
  spotlight position", "Add Organization schema with logo for search results"). Most PRs
  are small and focused on one user-facing change.
- This is largely a solo-developer + AI project (see README "About the Wiki"). A large
  fraction of recent history is Claude-authored branches/PRs (`claude/<slug>-<id>`).
- TypeScript is `strict` with `noUnusedLocals`/`noUnusedParameters` — clean up unused
  imports/vars or `npm run build` will fail.
- Prefer editing/extending existing `lib/` modules and hooks over introducing new
  abstractions; the codebase favors small, pure, well-tested utility functions.
- **Every word a reader sees follows `docs/writing-style.md`**: app screens, emails, edge-function
  errors, the AI connector's descriptions, Fact Check findings, and the vault's own prose. Read its
  examples first. In the app, say the one thing the reader needs the way you'd say it aloud, then
  check it's true; leave conditions out rather than fitting them in. For any UI string, use the
  `app-copy` skill; its decisions log outranks everything. `quiz/src/lib/copyGuard.test.ts` fails a build on the
  mechanical tells and holds UI em-dash hinges to a ceiling that only goes down.
- AI is used for content organization, code, and review — but the README is explicit that
  no wiki content is published 100% AI-written without human review. Keep that in mind if
  asked to generate concept/exam content.

## The AI connector (Claude and ChatGPT)

A reader adds `https://quiz.actuarialnotes.com/api/mcp` as a custom connector in Claude
(*Customize → Connectors*) or ChatGPT (developer mode) — no sign-in, read-only — and the assistant
can search the vault, read syllabi and concept pages, draw practice questions without their
answers and mark the student's answer against the official solution. Settings → **AI assistants**
shows the address and the skill download. `docs/ai-connector.md` is the full account; three things
to know before changing it:

1. **It speaks two MCP eras on one endpoint.** Revision 2026-07-28 dropped the `initialize`
   handshake for per-request `_meta` plus `Mcp-Method`/`Mcp-Name` headers; older clients still
   handshake. `quiz/api/_mcp/protocol.js` reads the era off each request and answers each with the
   errors its era expects — keep `mcpProtocol.test.ts` green, and re-run the official SDK clients
   (`docs/ai-connector.md` → Testing) after touching it.
2. **The contract is the product.** Everything comes through the app's parsers, every result carries
   its fact-check verdict, withheld questions stay withheld, and practice never shows the answer
   first. `search`/`fetch` keep ChatGPT's exact result shapes; tool names are public API.
3. **The export and the endpoint are versioned together.** Change the export's shape → bump
   `KNOWLEDGE_BASE_VERSION` and `SUPPORTED_KB_VERSION` in the same change.
4. **Use is measured without people.** Every request is one `{"mcp_usage": …}` log line
   (`quiz/api/_mcp/usage.js`: method, tool, client, outcome, an allowlist of arguments — never an
   answer, a calculator's input or an IP), and the links it hands into the app carry
   `utm_source=mcp`. A new tool argument stays out of the log until it is added to that allowlist.

## The Tutor

The reader's own Gem Shop character — the animal and colourway on their account, drawn by the same
`AvatarDisplay` the shop draws (`lib/tutor/character.ts`; the fox until they pick one) — in the
bottom-right corner of every page (`components/tutor/`), for the accounts its
rollout stage admits — **Preview**: `TUTOR_APPROVED_EMAILS` in `lib/tutor/access.ts`, one
account; **Beta** (one line, `TUTOR_STAGE = 'beta'`) adds every Pro subscriber. To anyone else
it doesn't exist and its lazy chunk is never fetched. **Tapped, it says one thing**: one sentence
about what is on screen and at most one button (`tutorSays` in `lib/tutor/says.ts`), the button
opening one past-paper part or a page to read. It has no tabs, no sessions and no plan of its own
(Today owns the day's session). It covers **Exam 5** and is **purely algorithmic**: no model, no generated text — every word of feedback is
the vault's (concept page, sample answer, examiners' report) or a templated sentence about the
candidate's own record (`lib/tutor/says.ts`, `lib/tutor/copy.ts`). `docs/tutor.md` is the full account; four things
to know before changing it:

1. **The engine is `lib/tutor/`, all pure and tested.** `items.ts` (a question's lettered parts
   as items, each part's concepts and kind), `examinerNotes.ts` (the report's lost-credit
   sentences, verbatim), `memory.ts` (FSRS-4.5 + the exam-horizon cap), `log.ts` (the
   append-only event log and its fold — relearning, flags, calibration), `scheduler.ts` (the
   next step: relearn → due → new, page first), `journey.ts` (phases, the exam date),
   `diagnosis.ts` (what is confusing), `moments.ts` (the one time it speaks unasked, after a page is
   read), `context.ts` (what is on screen), `says.ts` (the one line and its button), `bank.ts` (answers into the rest of the app). `tutorVault.test.ts` runs it over the
   real Exam 5 bank.
2. **It keeps a scheduler, never a score.** Levels are the mastery ladder's and readiness is
   `computeExamReadiness`'s; the Tutor prints neither of its own and pays no reward of its own.
   Its answers are banked through `recordReviewAnswers`, one part as a one-part question under
   its question's id with only its own concepts, so they count everywhere a quiz answer does.
3. **Its record is an event log** in localStorage (`actuarial_tutor_v1:<user id>`); everything
   it knows is `foldLog(events, ladderSeeds, now)`. Don't store derived state.
4. **The quiet rules are the feature.** It isn't drawn during a quiz or a battle; no bubble over
   the PDF reader, a focused field or focus mode; bubbles 3 minutes apart; two declines and it
   stops for the day (`moments.ts`). Don't add a second line, a list or a tab to what it says.

