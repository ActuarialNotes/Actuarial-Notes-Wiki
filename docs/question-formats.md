# Question formats: what the exams set, and the plan to match them

Roadmap **L37** (proposed and approved 2026-12-12). This document reviews the question formats
the SOA and the CAS set today, sets them against what the quiz app can serve, and plans the
formats still missing. Phases 0 to 3 are built; until a later phase lands,
`.claude/skills/question-writer/references/formats.md` describes what the app does.

A clickable demo of the four formats, each with its question file, was published for review
before Phases 1 to 5 are built (an artifact, not in the repo; Claude can republish it).

## 1. What the exams set

Read 2026-12-12 from the bodies' own documents (§7 lists them with their hashes).

### 1.1 The CAS: seven item types since the move to Pearson VUE

The *Syllabus of Basic Education 2026* defines seven item types:

| Item type | The CAS's definition | How it is answered |
|---|---|---|
| Multiple Choice | "Multiple answer choices are presented after a problem with only one correct answer." The FAQ adds: "There may not always be 5 answer choices." | Click one |
| Multiple Selection | "Multiple answer choices are presented after a problem with more than one correct answer." | Click several |
| Point and Click | "An image is presented after a problem where the candidate must identify the correct area of the image by clicking on the correct location in the image." | Click a place on an image |
| Fill in the Blank | "One or more blank sections are presented after the problem or within a statement where the candidate must input the correct response(s)." | Type a value in each blank |
| Matching | "Content columns presented after a problem where the candidate must correctly match content from one column to another." The outlines effective April/May 2027 call it **Enhanced Matching** and do not say what changed; the CAS's practice items show it (§1.4). | Pair each item in one column with one in the other |
| Constructed Response | "Items without any Answer Option… These open-ended questions require candidates to construct and develop their own answer." | Type an answer |
| Spreadsheet | "displayed to the candidate in a spreadsheet format and candidates can make use of most spreadsheet functions." | Work in Pearson VUE's grid |

The CAS's *New Item Types FAQ* (March 2024) gives three rules that decide how the app must mark them:

- Multiple Selection: "2 or 3 of the answer choices will be correct", and "all Multiple Selection
  questions are scored as an 'all or nothing' system. Candidates must select all of the correct
  answers and none of the incorrect answers to receive full points."
- Fill in the Blank, for a percentage: "________% (round to the nearest 1 decimal place)". "The
  candidate should type in a value like '3.6'." The blank is followed by the % sign, and the
  rounding is in the question.
- The new types started with the October/November 2023 exams (the CAS's announcement).

The MAS post-exam summaries (Summer 2025) say: "this exam is automatically graded with no partial
credit." No source says how a matching, fill-in-the-blank or point-and-click item is scored on
Exams 5 to 9, beside the hand-graded constructed responses.

Which exams list which types, from each exam's current content outline:

| Exam | Types listed |
|---|---|
| MAS-I, MAS-II | Multiple Choice, Multiple Selection, Point and Click, Fill in the Blank, Matching |
| Exam 5, 7, 9 (outlines effective April/May 2027) | the five above with **Enhanced** Matching, then Constructed Response and Spreadsheet |
| Exam 6C, 6U, 8 (Fall 2026 outlines) | the same seven, Matching unqualified |
| PCPA's exam (40 questions, 2.5 hours, beside the project) | "Multiple choice, Multiple select, Fill-in-the-blank, Enhanced matching" |
| The DISCs (The Institutes) | "75 application-based multiple-choice questions" (the SOBE) |

An outline says what *may* appear, not the mix on a given form.

### 1.2 The SOA: no new item types

The SOA's 2026 syllabi and its *Guide to SOA Exams* (June 2026) name three ways of answering, none
of them new:

| Format | Exams | How it is answered and scored |
|---|---|---|
| Multiple choice | P (30), FM (30), FAM (34), SRM (35) | "Each multiple-choice problem includes five answer choices… only one of which is correct." "There is no 'guessing correction.'" Unscored pilot questions are mixed in |
| Written answer | ALTAM and ASTAM: six questions, 60 points; five "answered in pen in exam answer booklets", "One of the questions will be answered in the Excel Workbook". The FSA exams: Word and Excel at Prometric, 50 points since November 2025 | Partial credit against rubrics that are not released |
| Written tasks and reports | PA: "Written responses will be submitted electronically via Microsoft Word" (no R since April 2023). ATPA and the e-learning modules: a report done at home | Rubric-graded, or "meets or does not meet minimum requirements" (FAP) |

The SOA's Guide adds, for the multiple-choice exams: "Additional tools such as Excel may be made
available in the future." That is the only sign of a change, and it names no date.

The CIA's ACIA modules are assessed by "tests, quizzes and assignments", and its Capstone and FCIA
exams are open book, online, with Excel and RStudio. No source we read describes their item
formats. The CIA's requirements are all in development here, so they are left out of this plan.

### 1.3 Neither body lists ordering or true/false as a type

No SOA or CAS source lists an ordering (put these in sequence) or a true/false item as an item
type. The CAS does set an ordering question, though, **as Enhanced Matching**: the Exam 5 prep
booklet's Item 9 asks for five estimates of ultimate claims "from low (1) to high (5)", and the
ranks are the tokens dragged beside the estimates (§1.4). True/false is a vault format only; the
question-writer skill writes it as a two-option multiple choice.

### 1.4 Enhanced Matching as Pearson VUE draws it

Read 2026-12-13 from the CAS's practice-item workbooks (§7), whose answer sheets name the item
type, and the pictures of Pearson VUE's screens they carry:

- Three columns: one holds the **tokens**, one the drop places ("Drag option from the left
  here."), one the fixed rows. On Exam 9's Item 5 the tokens are five descriptions and the rows
  the terms A to E (Industry Loss Warranty, Catastrophic Equity Put…); on Exam 5's Item 9 the
  rows are the five methods, A to E, and the tokens the ranks 1 (lowest) to 5 (highest).
- **A token is used once.** The stems say "Each option in the left column may be used once", and
  Pearson VUE's item editor shows a *Single Use Tokens* switch. Every enhanced matching item read
  has as many tokens as rows.
- **All or nothing**: "Candidates receive full credit if all items are matched" (Exam 7, Item 3,
  1 point); "all correct or no credit" (Exam 9, Item 5, 1.25 points). The same rule as D43.
- Plain Matching, in the 2024 sample solutions (Item 6), keys an item to an option with more
  options than items ("C1 – Interval 2 / P1 – Interval 1"), so a plain matching option may be
  left unused.
- Sorting items into a few categories, each used many times, is not matching on the CAS's
  papers: Exam 9's Item 6a ("Identify each of the risks as 1 of the following…") is a
  spreadsheet item, 0.25 a risk.

Pearson VUE's own interactive demo (linked from its CAS page) was not opened: it needs a browser
session the fetch can't run. The workbook pictures are the demo's screens.

## 2. What the app serves today

`quiz/src/lib/parser.ts` knows three `type`s: `multiple-choice`, `free-entry` and `multi-part`
(whose parts are multiple choice, free entry, or written with no key). Every exam format is
carried by one of them:

| Exam format | In the app | Gap |
|---|---|---|
| Multiple choice (any number of options; CAS's I/II/III) | `multiple-choice` | None |
| Multiple Selection | **Not served.** The nearest is CAS's old I/II/III key, one choice from five fixed combinations | A question type: tick 2 or 3, all or nothing |
| Fill in the Blank, one blank | `free-entry` | `normalizeAnswerText` strips `$ € £ ,` but not `%`, so "3.6%" against a key of "3.6" is marked wrong. The rounding the stem asks for is the author's to match by hand |
| Fill in the Blank, several blanks or a blank inside a sentence | **Not served.** Written as a `multi-part` with one free-entry part per blank | Blanks drawn where they sit in the text, marked together |
| Matching | **Faked**: a `multi-part` whose every part repeats the same option list (12 of the vault's own questions: MAS-I 5, ATPA 4, Exam 5, 6C and PA 1 each) | Two columns, one control; marked all or nothing |
| Point and Click | **Not served** | A question type over an image or a table |
| Constructed Response | `multi-part` written parts, self-graded against the sample answer, with the checklist (L14) | None |
| Spreadsheet | The **Open in spreadsheet** pane (`docs/question-spreadsheet.md`, Pro) on the CAS's upper exams and ALTAM/ASTAM | None |
| SOA written answer in Word | Written parts | None |
| Report done at home (ATPA, PCPA's project) | The Projects tab's simulator for PCPA | Outside this plan |

So the SOA needs nothing new. The CAS needs four formats, and they are on every CAS exam the bank
serves: MAS-I, MAS-II, 5, 6C, 6U, 7, 8, 9, and PCPA's exam.

There is no released paper to convert them from. The bank's CAS papers end in 2019, four years
before the new types. The CAS's only published examples are its sample items (April 2024: MAS-I,
MAS-II, 5, 7 and 9; samples for 6C, 6I, 6U and 8 were promised later). Everything else in these
formats must be written by the vault (the question-writer skill), under an `-an-` id.

## 3. The formats, designed

The rules these follow:

- **A question file stays readable in Obsidian.** Every new shape is markdown a person can read
  without the app: lists, a table, an image, a fenced block at most.
- **A format is a `type`, usable whole or as a part.** CAS questions mix types inside one
  question (a Fill in the Blank part after a Constructed Response part), so each new type is
  allowed in `Part.type` as well as `Question.type`.
- **`answer` stays one string, and what the reader chose stays one string.** `question_responses`
  stores both as `text`, the AI connector returns both as strings, and Fact Check hashes the file.
  Each type below fixes its encoding.
- **Marked as the CAS marks it.** All or nothing, the FAQ's rule for Multiple Selection and the
  MAS summaries' rule for everything. The feedback still shows which pieces were right (decision
  D43).
- **Nothing a paper prints is changed.** A past paper's question keeps the format it was set in.
  Only the vault's own questions are written in, or moved to, the new formats.

### 3.1 Multiple Selection: `type: multiple-select`

```markdown
type: multiple-select
answer: "BD"
---
Which of the following are reasons to use an offset rather than a weight for exposure in a Poisson GLM? Select all that apply.

- A) …
- B) …
- C) …
- D) …
- E) …
```

- `answer`: the right letters, in order, no separators. Chosen is the same: the ticked letters
  sorted (`"BD"`).
- Marking: `chosen === answer`. `questionCredit` gives 1 or 0.
- The lint (`question_lint.py`, `validate_content.py`) requires two or three right letters (the
  FAQ) and at least four options, and fails an `answer` naming a letter that isn't an option.
- On screen: the option rows as checkboxes, not radio buttons; "Select all that apply" (or the
  stem's own count) stays in the stem. Keys A–E toggle; Check locks in. The feedback marks each
  row: ticked and right, ticked and wrong, missed.
- Battle stays multiple choice only (`isBattleQuestion`).

### 3.2 Fill in the Blank, several blanks: `type: fill-in`

```markdown
type: fill-in
answer: "3.6|1,250"
---
The selected annual trend is {{1}}% (round to the nearest 1 decimal place), which gives a trended
pure premium of ${{2}} (round to the nearest dollar).
```

- A blank is `{{n}}` where it sits in the stem: inside a sentence, after it, or in a table cell.
  In Obsidian it reads as `{{1}}`, which is clear enough.
- `answer`: the blanks' keys in order, separated by `|`. Chosen is a JSON array of what was typed,
  like a multi-part's JSON object.
- Marking: each blank by `normalizeAnswerText`, which gains one change for every free entry:
  a trailing `%` is stripped, so "3.6%" and "3.6" match (decision D45 is whether "0.036" should
  too; default no, since the CAS tells the candidate what to type). The question is right only if
  every blank is.
- A one-blank question stays `free-entry`. `fill-in` is for two or more, and for a blank inside a
  sentence.
- The suggested-grade check (`numericCheck.ts`) is not involved: these are keyed.

### 3.3 Matching: `type: matching`

```markdown
type: matching
answer: "1C 2A 3C 4B"
---
Match each finding to the diagnostic plot that would reveal it. An option may be used more than once or not at all.

## Items
1. The deviance residuals have a heavier right tail than the model assumes.
2. A new predictor would explain variation the residuals still hold.
3. …
4. …

## Matches
- A) QQ plot of residuals
- B) Added variable plot
- C) Marginal model plot
- D) Box plot of the response
```

- Two lists under `## Items` (numbered) and `## Matches` (lettered, read as the options).
- `answer`: each item's number and its letter, space-separated. Chosen is the same string, an
  unanswered item left out.
- Marking: all items right, or nothing (D43). Whether a match may be reused is said in the stem
  and checked by the lint against the key.
- On screen: one row per item with the matches as a picker on the row; on a wide screen the
  matches also stand as a column a row can be dragged to. One control for both sizes, so there
  is nothing to learn twice.
- **Enhanced Matching** is matching with single-use tokens (§1.4). A question whose key uses
  each letter once is drawn that way: picking a letter another item holds moves it (D46).
- The 12 faked matching questions are moved to the new type where the exam lists matching
  (MAS-I's 5, Exam 5's, 6C's), each a copy under its old id, so its fact check goes `stale` and is
  re-checked (P4). ATPA's 4 and PA's 1 stay as they are: the SOA sets no matching (D44).

### 3.4 Point and Click: `type: point-click`

Two kinds of target, both drawn from what the vault already has:

**On a table** (most actuarial uses: the cell of a triangle that breaks a pattern, the
age-to-age factor a method would exclude, the row of an output table that is significant):

```markdown
type: point-click
answer: "r4c3"
---
Click the age-to-age factor that the selected average should exclude.

| AY | 12–24 | 24–36 | 36–48 |
|---|---|---|---|
| 2019 | 1.52 | 1.18 | 1.05 |
| …
```

The first table in the stem is the target; every body cell is a place, named `r<row>c<column>`
counting body rows and all columns from 1. `answer` may name several places, `|`-separated, when
more than one is right.

**On an image** (a residual plot's outlier, the elbow of a scree plot, the knot of a CDF):

````markdown
```point-click
image: Media/Figures/Scree Plot - elbow.svg
A: rect 42 18 52 30
B: rect 60 40 70 52
C: circle 25 70 6
```
answer: "A"
````

Places are named regions in percent of the image (rectangles and circles), and `answer` is a
region's name. A click outside every region is an answer, and wrong. The concept figures are
generated (`scripts/generate_concept_figures.py`), so a figure's builder can write its regions
into a sidecar instead of anyone measuring them by hand.

- Chosen is the place clicked (`r4c3`, or the region's name).
- Every place is also a focusable button, so the item can be answered with the keyboard and a
  screen reader (`docs/style-guide.md`'s a11y rules). Pearson VUE's own behaviour here is not
  documented.
- On a phone a place must be at least 44 px; a table wider than the screen scrolls inside its own
  frame, as tables do now.

## 4. Everything a new type touches

Each phase changes these together. A type is not done until each row is done or ruled out.

| Area | Files |
|---|---|
| Types, marking, credit | `lib/parser.ts` (`QuestionType`, `Part.type`, `isAnswerCorrect`, `questionCredit`, `normalizeAnswerText`) |
| Reading the file | `lib/questionParser.ts`, and the bank's parse test (`lib/questionBank.test.ts`) |
| Drawing and answering | `components/QuestionCard.tsx` (and its `PartCard`), `pages/Quiz.tsx` (keys, Check) |
| Feedback and results | `components/QuestionAnswerReveal.tsx`, `lib/sessionResults.ts`, `pages/Review.tsx` (past mode too), `lib/answerState.ts` |
| Lists and previews | `lib/questionPreview.ts` (drop `{{n}}`, the `point-click` block), `lib/questionFilters.ts` (`QUESTION_TYPE_LABELS`, the Type filter) |
| Practice exam | `lib/practiceExam.ts` (`PRACTICE_EXAM_TYPES` per exam, from §1.1) and `data/examSittingDetails.ts` (Enhanced Matching for 5, 7, 9; PCPA's list) |
| Elsewhere in the app | `lib/similarQuestion.ts`, `lib/tutor/items.ts`, `pages/wiki/WikiQuestion.tsx`, the question's static SEO page (`lib/seoQuestions.ts`: the question, never the answer) |
| AI connector | `quiz/api/_mcp/server.js` (`get_practice_questions` shows the format, `check_answer` marks it), `lib/knowledgeBase.ts`; bump `KNOWLEDGE_BASE_VERSION` / `SUPPORTED_KB_VERSION` |
| Vault tooling | `scripts/question_lint.py`, `scripts/validate_content.py`, `scripts/audit_questions.py` (formats in a batch's spread) |
| Writing | `.claude/skills/question-writer/references/formats.md` and `SKILL.md`; the converters' skills once CAS samples are converted |
| Simulated learner | `simulations/learner_sim/vault_parse.py`, `grader.py` |
| Sound | the pencil `tick` for a ticked row (`docs/sound-design.md`); nothing for a wrong answer |
| Tests and flows | unit tests per module, and one e2e flow per type in `e2e/quiz-format.spec.ts` |

## 5. Phases

Ordered by how many exams a format is on, and by cost.

**Phase 0: the record, and the percent sign.** ✅ Built 2026-12-12.
- Strip a trailing `%` in `normalizeAnswerText` (every free entry gains it).
- Update `data/examSittingDetails.ts`: Enhanced Matching on Exams 5, 7 and 9 for the April/May
  2027 sitting, and PCPA's exam's four types.
- Add this document to the roadmap's plan index.

**Phase 1: Multiple Selection.** On every CAS exam the bank serves, PCPA's included. The cheapest
new type (the options are the ones multiple choice already draws). Then write 3 per syllabus
section for MAS-I and MAS-II with the question-writer skill, so every practice exam can draw one.
✅ Built 2026-12-12:
- `type: multiple-select`, its key the letters (`"A, C, E"`, stored as `ACE` by `selectionKey`
  in `lib/parser.ts`); a part whose `### Answer` is letters alone (`B, D`) is one too. Marked all
  or nothing (`keyedAnswerIsRight`), in a quiz, on a question's page and in the connector
  (`check_answer` reads "A, C" or "AC"; the prompt says to select every option that applies).
- The options are checkboxes (`AnswerOption`'s `multiple`, keys 1 to 5 tick and untick); after
  Check, an option that should have been ticked is outlined green and labelled Missed.
- A Practice Exam on any CAS exam may draw one (`lib/practiceExam.ts`). The Tutor skips them: its
  practice card takes one letter (`lib/tutor/items.ts`).
- `validate_content.py` fails a key naming fewer than 2 or more than 3 options, or a letter that
  isn't an option, and a question with fewer than 4 options; the learner simulation and the
  question-writer skill (its template and audit) know the type. The knowledge base is version 3.
- 14 questions written, **2 per syllabus section** rather than 3 (`masi-an-173`–`178`,
  `masii-an-026`–`033`), unverified, awaiting review. The third per section is left for the
  next batch.

**Phase 2: Fill in the Blank with several blanks.** The SOBE's definition allows "one or more
blank sections" inside a statement. Until now the vault could only write that as a stack of
free-entry parts.
✅ Built 2026-12-12:
- `type: fill-in`. A blank is `{{n}}` in the stem, numbered 1 to n, each once; the key is each
  blank's answer in order, separated by `|` (`"3.5|1.1471|2,294,200"`). A part with blanks in its
  prompt and `|`-separated keys in its `### Answer` is one too. A blank inside math or code is
  not a blank. Each blank is compared like a free entry (`normalizeAnswerText`: currency,
  commas and a trailing % ignored, numbers to 4 decimals), and the set is marked all or nothing.
  The reader's answer is stored as a JSON array, one string a blank (`writeBlanks` / `readBlanks`
  in `lib/parser.ts`; the stem's blanks are `lib/fillBlanks.ts`).
- A box stands where each blank is in the stem (`components/quiz/FillInStem.tsx`, through
  `MarkdownText`'s `blank` and the `rehypeBlanks` plugin); Enter moves to the next. After Check
  the feedback lists each blank as an answer row, a wrong one beside its key. A preview, a search
  row and the question's static page draw a blank as a line (`stemWithLines`).
- In the connector, `check_answer` takes the blanks as a list, a JSON array, or text separated by
  `|`, `;` or new lines, or numbered (`1) … 2) …`); it never splits on a comma, which a number may
  hold. The knowledge base is version 4.
- A Practice Exam on any CAS exam may draw one; the Tutor skips them. `validate_content.py` fails
  a question with fewer than 2 blanks, blanks not numbered 1 to n, a key count that doesn't match
  or a blank inside math; the learner simulation and the question-writer skill know the type.
- 6 questions written (`masi-an-179`–`180`, `masii-an-034`–`035`, `cas5-an-008`–`009`),
  unverified, awaiting review.

**Phase 3: Matching.** The new type, the move of the 7 faked CAS questions (§3.3), then new
questions for MAS-II first (matching has been on it since 2023).
✅ Built 2026-12-13:
- `type: matching`: numbered items under `## Items`, lettered matches under `## Matches`, the
  key each item's number and letter (`"1C 2A 3C"`, stored in item order by `matchKey` in
  `lib/parser.ts`; what the reader picked is the same string, an unmatched item left out). A
  part whose prompt ends in numbered items and whose `### Answer` pairs numbers with letters
  (`1A 2B`) is one too. Marked all or nothing, in a quiz, on a question's page and in the
  connector (`check_answer` reads `1C 2A`, `1-C, 2-A`, an object, or one letter an item).
- On screen (`components/quiz/MatchingItems.tsx`) the matches are listed once, and each item has
  the letters as a row of buttons, a second tap clearing the pick: one control at every width.
  The drag to a column the design proposed was left out, since the row of letters works the
  same with a mouse and a finger. After Check a wrong pick is struck through in red beside the
  right letter, and the feedback lists each item as an answer row. Read-only surfaces print the
  items under the stem (`readingStem` in `lib/fillBlanks.ts`).
- A Practice Exam on any CAS exam may draw one; the Tutor skips them. The knowledge base is
  version 5 (questions and parts carry `items`). `validate_content.py` fails a matching without
  `## Items` then `## Matches`, items not numbered 1 to n (n ≥ 2), a key that doesn't match each
  item once to one of the matches, and a key using a match twice when the stem doesn't say a
  match may be used more than once. The learner simulation and the question-writer skill (its
  template, and an audit for an explanation missing an item and a key in letter order) know it.
- **11 questions moved** rather than 7: every vault question on a CAS bank written as a
  `multi-part` whose parts repeat one option list (MAS-I `masi-an-001`, `038`, `072`, `093`,
  `124`, `129`, `138`, `157`, `167`; `cas5-an-005`; `cas6c-an-021`). The first count of §2 missed
  the four whose stems say "for each … choose" or "say which" rather than "match". Each part's
  explanation became an `**Item n: X.**` paragraph, and a reference to a part ("Part c") became
  one to its item. Their points are unchanged, now earned all or nothing. Their fact checks are
  `stale`, as D44 expected. ATPA's 4 and PA's 2 stay `multi-part`.
- Checked against the CAS's practice items on 2026-12-13 (§1.4): the scoring and the key's
  shape agree. One change followed: when a key uses each letter once, a letter is a single-use
  token (`withMatch(…, singleUse)`, `matchesOneToOne` in `lib/parser.ts`), so picking a letter
  another item holds moves it there and a held letter is drawn dashed, as dragging a token does
  in Pearson VUE. Pearson VUE drags the token into a slot beside the row; the row of letters
  stays, since it does the same with a finger and is read the same by a screen reader.
- Not done in this phase: new matching questions for MAS-II, and ordering questions for Exam 5
  set as matching, ranks as the matches (D45 revisited).

**Phase 4: Point and Click on a table.** The target is a markdown table, so the bank's exhibits
can carry it with no new art.

**Phase 5: Point and Click on an image.** Regions, the figure builders writing them, and new
questions over the figures.

**Phase 6: the CAS's own samples.** Convert the CAS's 2024 sample items for the new types through
the `cas-exam-converter` pipeline (manifest entries in `scripts/question_sources.json` first, by
`question_sources.py`), so a candidate practises on the examiners' own examples.

**Not planned:** an ordering type. The CAS sets ordering as Enhanced Matching (§1.3, §1.4), so a
new ordering question for a CAS bank is written as matching, ranks as the matches; the existing
typed-letter ones stay, and anything for the
SOA's multiple-choice exams until the SOA announces a change. A check of the SOA's syllabi for
item types goes into each sitting's syllabus refresh (`docs/syllabus-pipeline.md`).

## 6. Decisions for the maintainer

Settled by the maintainer on 2026-12-12: every default below was accepted.

| ID | Decision | Settled |
|---|---|---|
| D43 | How the app scores the new types: all or nothing (the FAQ's rule for Multiple Selection, the MAS summaries' for every item), or partial credit by piece on Exams 5 to 9, where no source says | All or nothing in the score; each piece marked right or wrong in the feedback |
| D44 | Move the vault's faked matching questions to the new type, which stales their fact check | Yes for the CAS banks that list matching (7 questions); no for ATPA and PA |
| D45 | Accept a percentage typed as a decimal ("0.036" for "3.6%")? And keep writing ordering questions for SOA and CAS banks? | No, and no (existing ones stay). Amended 2026-12-13: on a CAS bank a ranking is written as matching, which is how the CAS sets one (§1.4) |
| D46 | Build Enhanced Matching as plain matching until the CAS's samples show the difference | Yes. Read 2026-12-13 (§1.4): the difference is single-use tokens, now built |

## 7. Sources

Read 2026-12-12.

- CAS, *Syllabus of Basic Education 2026* (`2025_SOBE.pdf`), "Exam Item Types":
  https://www.casact.org/sites/default/files/2025-01/2025_SOBE.pdf
  (sha256 `4167fa8f7d33cbbe47679db66a6ddde72195b2df8efbf5bd648f41918eb99fd4`)
- CAS, *New Item Types FAQ* (March 2024):
  https://www.casact.org/sites/default/files/2024-03/CAS_Exam_New_Item_Types_FAQ_03_2024.pdf
  (sha256 `d0bdc9bb862372314d70f372d85c53f46a7ea6676d25af7ea765acc13962c085`)
- CAS, *Post-Exam Summaries, Summer 2025*:
  https://www.casact.org/sites/default/files/2025-10/Post-Exam-Summaries_2025_Summer.pdf
  (sha256 `ce794e4e560b473d70fe5e7a1d5f2f086dfe87cbd344eec31dd1604e1a4cf855`)
- CAS, announcement of the new item types (October/November 2023):
  https://www.casact.org/article/cas-introduce-new-item-types-credentialing-examinations
- CAS, sample items for the new types (2024-04-17):
  https://casact.org/article/cas-updates-new-sample-item-types-sample-solutions
- CAS content outlines: Exam 5 https://www.casact.org/sites/default/files/2026-12/Exam-5-COE_v.1.pdf
  (sha256 `34fb0e44daf09b5f108d79aaa539955278fd0cc0a259f1ff476d1343bf022ae4`), Exams 7 and 9 at the
  same path; MAS-I https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf;
  MAS-II https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
  (sha256 `be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095`); 6C
  https://www.casact.org/sites/default/files/2026-03/Exam_6C_CO_2026_Fall.pdf, 6U and 8 at the
  same path; PCPA https://www.casact.org/sites/default/files/2024-05/Exam_PCPA_2025_F_Content_Outlines.pdf
- SOA syllabi: P https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-p-syllabus.pdf,
  FM https://www.soa.org/globalassets/assets/files/edu/2026/syllabi/2026-10-exam-fm-syllabus.pdf,
  FAM https://www.soa.org/globalassets/assets/files/edu/2026/spring/syllabi/2026-02-fam-syllabus.pdf,
  SRM https://www.soa.org/globalassets/assets/files/edu/2026/syllabi/2026-01-exam-srm-syllabus.pdf,
  ALTAM https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-10-altam-syllabus.pdf,
  ASTAM https://www.soa.org/globalassets/assets/files/edu/2026/astam/2026-fall-exam-astam-syllabus.pdf,
  PA https://www.soa.org/globalassets/assets/files/edu/2026/spring/syllabi/2026-04-exam-pa-syllabus.pdf
- SOA, *Guide to SOA Exams* (June 2026): https://www.soa.org/globalassets/assets/files/edu/edu-guide-to-written-exam.pdf
- SOA, *The Prometric Center Experience for SOA Written-Answer Exams* (updated August 17, 2026):
  https://www.soa.org/globalassets/assets/files/edu/prometric-exp-written-exams.pdf
- SOA, ATPA components: https://www.soa.org/education/exam-req/edu-exam-atpa/components/; FAP FAQs:
  https://www.soa.org/education/exam-req/edu-module-fap-detail/fap-faqs/
- CIA, ACIA modules and Capstone: https://www.cia-ica.ca/becoming-a-member/becoming-an-associate/acia-modules-and-capstone-exam/

Read 2026-12-13, for §1.4:

- CAS practice-item workbooks, the item type on each answer sheet:
  Exam 5 https://www.casact.org/sites/default/files/2025-09/Exam_5_Prep_Booklet_2025.xlsx
  (sha256 `969057c808ad614cef7d6f1efa97f8949cdc7b1cd027daa008cd2eb981b634da`),
  6C https://www.casact.org/sites/default/files/2026-03/Exam6c_PracticeItems_SP26.xlsx,
  7 https://www.casact.org/sites/default/files/2026-05/Exam7_PracticeItems_SP26.xlsx
  (sha256 `58619b087358ad8fd692d9ee5249c8d673f4a0e81b68ae009eb7f611d0d7cdc1`),
  8 https://www.casact.org/sites/default/files/2026-08/Exam8_PracticeItems_2026.xlsx,
  9 https://www.casact.org/sites/default/files/2026-08/Exam9_PracticeItems_2026.xlsx
  (sha256 `9cf61c6c2597a9a1a6d2d548d83f78a1a56e73778226176ab30308aa85f615fb`)
- CAS, *New Item Types FAQ* (March 2024): https://www.casact.org/sites/default/files/2024-03/CAS_Exam_New_Item_Types_FAQ_03_2024.pdf;
  MAS practice exam FAQ: https://www.casact.org/sites/default/files/2023-10/MAS-practice_exam_FAQ.pdf
- Coaching Actuaries, "New CAS item type questions are here" (a seller's summary, October 2023):
  https://www.coachingactuaries.com/blog/announcements/new-cas-item-type-questions-are-here

Not read: Pearson VUE's interactive item-type demo (https://www.pearsonvue.com/us/en/cas.html
links it), the Exam 6I and 6T outlines, the CAS's
*Know Before You Go*, and the FSA exams' individual syllabi. Before Phase 4 (how a place is
marked), look for a point-and-click item in the practice workbooks: none of the five read has one.
