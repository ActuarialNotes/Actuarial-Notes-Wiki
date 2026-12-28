---
paths:
  - "quiz/src/lib/{parser,parsedQuestions,sharedQuestions,question,noSolution}*"
  - "quiz/src/components/Question*"
  - "quiz/src/hooks/{useQuestion,useAllQuestions}*"
  - "scripts/shared_questions.json"
---

# Questions as data: parsing, filters, provenance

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
