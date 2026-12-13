# PDF → question bank: the conversion pipeline

How an examiner's report, a released exam or an SOA sample-question booklet
becomes `questions/<bank>/*.md` files. Read this before changing
`scripts/pdf_extract.py`, `scripts/question_classify.py`,
`scripts/question_write.py`, `scripts/question_lint.py` or `scripts/mdmath.py`,
and before touching the `soa-exam-converter` / `cas-exam-converter` skills —
the skills are the operating instructions for these four stages, not a separate
method.

## The problem this solves

The first version of the converter was one instruction: *read the PDF and write
the files.* It produced good results, and it was extremely expensive, because
almost everything it spent tokens on was not a judgment:

- The question prompt, its exhibits and its five options crossed the context
  window **twice** — once as extracted text or a rendered page image, once as
  typed output.
- So did the publisher's worked solution.
- The 400-line skill, with its conventions and per-file checklist, was reloaded
  into every subagent that took a batch.
- And because the work ran as one tool call per question, the whole batch's
  context was re-sent on every turn of the loop.

None of the first three needs a model at all. A PDF's text layer *is* the
prompt; the answer key *is* in the solutions booklet; the point values *are*
printed next to each part. The expensive step was retyping them.

## The shape of the fix

Four stages. The first, third and fourth cost nothing; the second costs almost
nothing; a model is asked only for what is genuinely a judgment.

```
          ┌─ pdf_extract.py ──────────────────────────────┐   0 tokens
PDF(s) ──▶│ page text · exhibits → GFM tables · options   │
          │ answer key · point values · parts · solutions │
          └───────────────┬───────────────────────────────┘
                          ▼  records.jsonl + report.md
          ┌─ question_classify.py ────────────────────────┐   0 tokens
          │ learning_objective ← the bank's neighbours    │
          │ difficulty         ← the publisher's solution │
          │ topic · wiki_link  ← proposed, 5 candidates   │
          └───────────────┬───────────────────────────────┘
                          ▼  judgments.jsonl + review.md
          ┌─ the model, on the residue only ──────────────┐   the whole spend
          │ · one review.md line per topic decision       │
          │ · explanations the publisher wrote too terse  │
          │ · prompts on scanned pages with no text layer │
          └───────────────┬───────────────────────────────┘
                          ▼  explanations/<id>.md, prompts/<id>.md
          ┌─ question_write.py ───────────────────────────┐   0 tokens
          │ frontmatter in canonical order · body · parts │
          └───────────────┬───────────────────────────────┘
                          ▼  questions/<bank>/<id>.md
          ┌─ question_lint.py + validate_content.py ──────┐   0 tokens
          │ the per-file checklist, as code               │
          └───────────────────────────────────────────────┘
```

### What a scanned booklet costs

A CAS booklet is a scan with no text layer, so its prompts and exhibits cannot
be read the way the report can. Three routes, in order of preference:

1. **A text layer.** Nothing to do. Post-2020 papers increasingly have one.
2. **Local OCR (`--ocr`, needs `tesseract` on PATH).** Free, and good at prose:
   on Fall 2016 it recovered 22 of 26 prompts and every lettered sub-prompt.
   It reads at `OCR_DPI`, which is deliberately **not** the rendering budget:
   a render is paid for in vision tokens and OCR is paid for in CPU, so it runs
   at 300 dpi while pages render at 110. At the render budget the same Spring
   2016 pages come back as "Eamed", "Abenefit" and "ofone", with a column of
   the exhibit missing; at 300 the prose is clean.
   It is *not* good at tables — it dropped a column of policy counts from
   Q1's exhibit and misread "earned" as "eared" — so a record read this way is
   marked `ocr`, and one whose prompt contains an exhibit has its pages
   rendered anyway and says so in `report.md`. **Never ship an OCR'd exhibit
   without checking every figure against the image.**
3. **Vision on the rendered page.** The fallback, and the only route for a
   question OCR could not place at all.

Because a scanned booklet loses the `1.` that starts each question, there is
nothing for `segment` to key on. `align_booklet` recovers the boundaries from
the point values instead: the booklet prints `(1.25 points)` and `(0.5 point)`,
the report prints the same numbers as `TOTAL POINT VALUE` and `Part a: 0.5
point`, so the two sequences can be walked together. A question matches only
when its whole signature appears in order and its parts sum to its total; one
that does not is skipped and the next resumes from the same place. A matched
span ends at its own last marker, so an unmatched question can never have its
text absorbed into a neighbour — the property that makes a partial alignment
safe. On Fall 2016 that placed 22 of 26 prompts, stepping over the markers of
QUESTION 8, which the report omits entirely.

A scan can also land **between** the two cases, and Spring 2016 does: OCR good
enough to recover the `10.` of the later questions still loses the `1.` of the
earlier ones, whose numbers sit in a margin the engine reorders. So the two
readings are merged rather than chosen between — the booklet's own numbering
first, since it is the question's own label, and alignment only for the numbers
numbering missed. An aligned span may not begin inside a span numbering already
owns, and where it merely runs past one (its end is the *next* point marker,
which sits just after the next question's label) its tail is trimmed back to
that label rather than the span being thrown away.

### What `report.md` says about all this

Two lines under **Booklet coverage** state the things nothing downstream can
question: where the combined PDF was cut, and how many prompts each route
placed. They exist because a split in the wrong place still yields a full set
of questions, point values, sample answers and commentary — everything except
the question text — so the run *looks* healthy. When the booklet half produced
no prompt at all, the report says so in a banner instead of leaving it to be
inferred from 25 identical warnings.

### Multiple-choice sittings: the CAS MAS papers

The MAS-I and MAS-II papers are a third shape, and every one of them is a
scan: one PDF of numbered instructions, a booklet set one question to a page,
and a final answer key on the last page — no worked solutions at all. Five
things differ from the two routes above, and each is handled in the script
rather than by hand:

- **The cut.** `--pdf` on a MAS exam goes through `_split_mc_paper`: the
  booklet runs from the page after `END OF INSTRUCTIONS` to the first key
  page. Without the first cut, the instructions' own `1.`–`10.` are taken for
  questions 1–10. A key page is recognised by its heading *or* by carrying ten
  or more `question → letter` rows, because Fall 2019 MAS-II heads its key
  just `FINAL` over two `Answer` columns.
- **Segmentation by page.** OCR garbles exactly the part that numbers a
  question — `1.` comes back as `ly`, `2.` as `23`, `32.` as `3)` — so
  `segment` finds almost nothing. `page_bounds` treats each page as a
  question, joined to the next wherever the page prints `Question #20
  continued on the next page`, and is only trusted when it yields exactly as
  many questions as the key has answers. On all four 2018–2019 papers that
  placed every prompt (`page order` in **Booklet coverage**), and it agrees
  with the 40 Fall 2019 MAS-II answers the bank already held.
- **The key.** It is a text-layer table read a cell to a line (`1` / `B`),
  which reflow would otherwise glue into `B 2`, so it is read off the pages'
  raw text too. A row that credits more than one letter (`28  B & E`) is kept
  whole in the record's `accepted`; the file answers the first unless a
  review decides otherwise, and its explanation says the key took both.
- **Points and ids.** The value is read from the instructions (`each worth 2
  points`), never assumed. `--year`/`--session` give the sitting ids the bank
  already uses — `masi-2019s-q1`, written to `masi-2019s-001.md` through the
  record's `file` stem.
- **Where a question is filed.** The CAS moved Time Series and part of
  Statistical Learning — KNN, trees and ensembles, unsupervised PCA and
  clustering (ISLR §2.2, Ch 8, 10, 12) — from MAS-I to MAS-II, while ISLR Ch
  5–7 (resampling, regularization, PCR/PLS, splines, GAMs) stayed on MAS-I
  under the 2026 outline. So `question_classify` votes a MAS-I
  question's objective over both banks' neighbours (`FILED_ELSEWHERE`), and an
  objective only MAS-II uses proposes filing it there. The writer then sets
  `exam: "Exam MAS-II"` and `originally_exam: "Exam MAS-I"` — the paper it was
  sat on, which is what `lib/questionSource.ts` cites. The move is always a
  review item, and the classifier only ever proposes MAS-I → MAS-II; any other
  move is a judgment's `bank` set by hand (Exam 7's ERM questions → Exam 9 —
  see Stage 3).

What is left for a model is therefore the whole of a MAS question's value
rather than a residue: every prompt re-read from its page image (the OCR loses
whole lines — `E[T_2] = 2` vanished from Spring 2019 Q2 — and every formula),
every figure cropped, and every explanation *written*, since the CAS never
published one. Those land in `--prompts` (a multiple-choice transcription
carries its own `- A) …` options, which replace the OCR'd ones) and
`--explanations`, and the topic, objective, bank and difficulty — the last has
no publisher solution to take a proxy from — are settled with
`question_classify.py --settle`, which refuses any page `Concepts/` does not
have.

The MAS-II papers' first two questions read a *case study* handed out with
the paper and not in its PDF. The CAS publishes each one separately
(`mas-ii-case-study-f2018.pdf`, `-f2019.pdf`); the question file reproduces the
output its statements need, as Spring 2019 Q1–2 do.

### Stage 1 — `pdf_extract.py`

Reads the PDFs and writes `records.jsonl`, one JSON object per question (the
schema is in the module docstring). What it does that is worth knowing:

- **Segmentation auto-detects its pattern.** Several candidate shapes for a
  question start (`1.`, `Question 1`, `QUESTION 1`, `**1.**`) are each scored
  by how much the numbers they find look like a question sequence, and the best
  wins. A new publisher layout does not need a code change, and a `2.` inside
  an exhibit does not start a question, because out-of-sequence hits are
  dropped.
- **Exhibits come out as markdown tables.** Ruled tables via PyMuPDF's table
  finder; unruled ones — which is most exam exhibits — by splitting
  space-aligned runs of lines (`columnar_table`). Both go through
  `plausible_table`, which rejects what is actually prose or an option list: a
  candidate needs several short-celled rows, more than one column, and a column
  that is numbers all the way down. Column-shuffled exhibits were the single
  most error-prone part of hand transcription.
- **Running furniture is removed.** Lines repeated across most pages, compared
  with their digits blanked so page numbers group together. A repeated *shape*
  only counts as furniture if it carries real words or reads as a page number —
  otherwise `(C) 41` and `(C) 24` on consecutive pages would take the options
  out of the questions.
- **Reflow is conservative.** A PDF block's newlines are soft wraps, but a line
  is only joined to the one above when that line actually runs on: not after
  sentence-final punctuation, and never across a list item or a structural
  marker (`Part a:`, `Sample 1`, `SAMPLE ANSWERS`) — those markers are what the
  rest of the parse keys on. Being conservative is free on screen, since a
  single newline inside a markdown paragraph renders as a space.
- **Characters are normalised on the way through** by `mdmath.normalize_markdown`,
  which is math-aware: `×` becomes `\times` inside `$…$` and stays a literal in
  prose, `½` becomes `\frac{1}{2}` or `1/2` for the same reason.
- **Vision is the last resort.** A page with no text layer is rendered to
  greyscale PNG, cropped to the inked area (a cheap 36-dpi probe finds the
  box), at 110 dpi rather than 150 — together about a **2.4×** saving per page
  over a full-page 150-dpi colour render. With `--ocr` and a local `tesseract`
  on PATH, those pages are read locally instead and cost nothing; the record is
  marked `ocr` and the report asks for a spot-check, because OCR is fallible in
  a way a text layer is not.

#### The FSA courses' curated sets

`--exam gi-101` (any course in `SOA_CURATED`) reads the SOA's "Curated Past Exam
Items" instead of a sitting. The layout: a `GI 101 – LEARNING OBJECTIVE n`
heading over every item filed under it; each item a heading line (`GIRR Fall
2020 Question 15 (LOs 1d, …)`) then *Learning Outcomes*, *Source References*
and *Question*; a question opening with its number and total points; parts as
`(a)` over `(0.5 points)`, each ending at an `ANSWER:` line or the line saying
the workbook takes it. The solutions PDF restates each part's prompt and puts a
*Commentary on Question* above the solution or inside a part. What it does:

- **One file per question.** A question filed under several objectives is
  printed once under each, and the printings can differ (Spring 2022 Q2's list
  runs (iii), (iv) once where the others print (i), (ii)). The file is built
  from the printing most of them agree on, and the record keeps every objective
  (`curated_objectives`) and learning outcome for the classifier.
- **Setup goes with the part it introduces.** Text after a part's answer line
  ("You are subsequently given…") is printed before the next part's letter and
  leads that part's prompt; the blank `(i)` `(ii)` lines left to write in are
  dropped.
- **The restatement is dropped** from each answer by matching its words in
  order from the start of the prompt, with letters run together so a word the
  text layer broke at a hyphen still matches.
- **The solutions are read twice**, with and without the table finder, and the
  table reading is kept only where it loses no word of the plain one: the table
  finder can swallow a part's `(b)` and its answer.

`report.md` says how many questions were segmented, how many have an answer
letter and a solution, which need vision, which came from OCR, and every
warning — plus the token estimate below. **Read it before going further**: it is
the cheapest possible statement of what is left to do.

### Which explanations to rewrite

A publisher's sample answer ships as the explanation whenever it reads as one,
and rewriting the rest is the largest model cost left in a conversion — so
*finding* them by reading every sample costs about as much as the rewriting
does. `unreadable_sample` names them instead, from the shapes that always read
badly because a PDF lost their structure: a column of bare numbers where a
triangle was, a markdown row holding a whole column per cell, space-aligned
columns that never became a table, several calculation steps run onto one line,
and letters from a font the PDF could not map. They are listed in `report.md`
under **Explanations worth rewriting**; measured against a hand review of
Spring 2016 the list named 10 of the 12 that needed work and nothing that did
not. It is advisory in both directions — nothing is rewritten automatically,
and a sample it does not name is still worth a glance.

### Stage 2 — `question_classify.py`

Two signals, used for what each is measurably good at.

**The bank's nearest neighbours.** The 1,400 questions already in the bank are
1,400 classifications a person made, which makes them the best predictor
available. TF-IDF over the question body, cosine similarity, a
similarity-weighted vote among the five closest. That vote decides
`learning_objective`, and — fused with the other signal — proposes the topic.

**Phrase matching against `Concepts/`.** The concept pages whose names the
question's own text uses, scored by specificity so "Conditional Probability"
beats the "Probability" inside it, and plural-tolerant so "written exposures"
finds `Written Exposure`. This also builds `wiki_link`.

The two rankings are combined by reciprocal-rank fusion (`rank_candidates`) —
no tuned weight, and measurably better than concatenating them. A voted
objective is reconciled with what the bank already writes: the Exam 5 syllabus
says `B. Estimating Claim Liabilities (Reserving)` and every question in the
bank says `Reserving`, and grouping with the existing questions matters more
than matching the PDF.

`difficulty` is a proxy from the publisher's own solution — how many steps and
display equations they needed; for a CAS question, its point value and part
count.

`topic` is written to the leading candidate so `judgments.jsonl` is usable, but
`needs_review` stays set unless both signals agree. See **What the review is
buying** below for why that is the right call and what it costs.

### Stage 3 — `question_write.py`

Assembles the file: frontmatter in the bank's canonical key order, the prompt,
the options as `- A) …`, `## Part a (… points)` sections for CAS, and the
explanation. Two per-question overrides, each a directory of `<id>.md`:
`--explanations` (a rewritten walkthrough) and `--prompts` (a transcribed
scanned page). `--only 1-25`, `--dry-run` and `--force` bound a run.

**Keep both directories outside `--out`.** Everything in the build directory is
regenerable — re-running stage 1 rewrites it, and clearing it is the usual way
to re-extract — while a transcription and a rewritten solution are the one part
of the run that cost real attention and cannot be recovered from the PDF. Put
them beside it (`<build>/../prompts`, `<build>/../expl`), not inside.

It refuses to write a file that would land incomplete — no prompt, no topic, or
nothing under its explanation heading — and names it instead. A missing
`verification:` block is **correct**: that is derived state owned by
`verify_check.py --sync` (see `docs/verification.md`), which backfills it.

A CAS question with no lettered parts is still `type: multi-part`, and the app
reads such a file as one implicit part built from `###` sections
(`parseQuestion` in `quiz/src/lib/questionParser.ts`) — so the writer puts its answer
under `### Explanation` and the report's commentary under `### Examiner Report`.
Written under `## Explanation`, as it once was, the app found no section at all
and dropped the question: forty Exam 5 questions sat in the vault and never
reached a quiz. `quiz/src/lib/questionBank.test.ts` now parses every file in the
bank and fails on one that comes back empty.

A CAS report often opens a question's commentary with a paragraph on the
question as a whole ("Candidates were expected to…") before `Part a`. Stage 1
keeps it as the record's `examiner_report`; the bank's format has no slot for
it, so the writer seats it on a part (`with_overall_report`): at the head of the
first part's `### Examiner Report`, where the report prints it, or under the last
part when no part has commentary of its own. Until C13 (October 2026) it was
written only in the second case, so most multi-part questions converted before
then shipped without it. `scripts/report_gaps.py list` re-reads every CAS paper's
report and scores each question file on whether it carries the paragraph
(`present`, `paraphrased` — a bank written before this pipeline reworded it —
or `missing`); `apply` writes the missing ones back verbatim, leaving verified
files for their paper's packet to restore as a delta.

Two judgments move a question off its paper's own bank, both set in
`judgments.jsonl` rather than in the record:

- **`"bank": "exam-9"`** — the syllabus has since handed the material to another
  exam. The file is written into that bank and gets `originally_exam:` naming
  the paper it was sat on, which keeps it off the new exam's past-paper shelf
  (`isFromAnotherExamsPaper`). The ERM questions on the 2012–2019 Exam 7 papers
  went to Exam 9 this way, and so did the reinsurance and catastrophe questions
  on the 2012–2019 Exam 8 papers, as the 2018 MAS-I time-series questions went
  to MAS-II.
- **`"off_syllabus": true`** — no current exam covers it at all (Exam 7's old
  insurance-company-valuation section; Exam 8's NCCI hazard-group mapping and
  Mahler's workers compensation excess-ratio estimation; most of the 2013–2019
  Exam 9 papers, whose BKM portfolio theory, bond management, Hull, Butsic,
  Goldfarb, Bodoff and rate-of-return readings today's Exam 9 dropped — decided
  by the reading a question tests, by points where it mixes them). Like `bank`, it is a field `--settle` applies from a
  decisions file. The question stays in its paper's bank
  under its old objective, for the record: `syllabus_lint.py` does not hold it to
  the exam page, and `filterQuestions` leaves it out of quiz draws while a
  sitting, an id or a search still finds it.

### Stage 4 — `question_lint.py`

The per-file checklist the skills used to spell out, as code: literal `\n`
escapes, un-normalised characters, `align*` rows that pack a formula and its
result onto one line, part points that do not sum to `points`, options that
skip a letter, an explanation heading with nothing under it. `--fix` applies
what `mdmath` can repair safely.

Schema checks — required keys, valid difficulty, the answer letter matching an
option, orphan `wiki_link`s — stay in `scripts/validate_content.py`. Run both.

`question_linebreaks.py` is the check the Exam 6U fact checks asked for. On
Fall 2019 and Fall 2018 they found no wrong figure in what the converter wrote;
almost every fault left was the report's text layer broken at its line ends,
or a hand rebuild adding words of its own. Given the paper's `records.jsonl`,
it lists, for a person to read against the report page: a word joined across
a lost hyphen (`direct-toconsumer`, found against the vault's own vocabulary),
two lines of working on one, two short report lines merged, a blank line
where the report's text runs on (which ends a list early), and any word in an
explanation or examiner's report that the report does not print. It changes
nothing.

Two fixes went into the extractor from the same checks. `SAMPLE_LEAD_RE` no
longer takes "Sample" off a heading that starts with it (`Sample Responses for
part i`). A report that leaves its `EXAMINER'S REPORT` heading row blank is
split where its parts start over from `a` (`_unlabelled_report_start`), not
filed whole as the last part's sample. And a part whose samples open on
"Bolded sample answers indicate unique subject responses…" is read again from
the page's fonts and indents (`emphasise_unique_responses`): the text layer
keeps the words and loses which are unique responses (bold) and which are
variations of one (italic), which is what "any two" counts.

The Spring 2017, 2018 and 2019 checks found the next layer, and each fault is
now either fixed in the converter or listed by a check (the tests in
`TestExam6USpringChecks`, `TestWriterKeepsTheReport` and
`test_question_linebreaks.py` are the real before/after pairs):

- **Every sample ships.** The writer kept two samples a part; it now writes
  every one the report prints, each under `Alternatively:`. A part rebuilt in
  `--explanations` keeps the samples it does not stand for (one, plus one per
  `Alternatively:` in the override), so a rebuild of Sample 1 no longer drops
  the only sample with another result (Spring 2019 Q13c).
- **Lines of working.** The app renders markdown without remark-breaks, so the
  writer gives each finished line of working (one with an `=`, its brackets
  closed) a paragraph of its own (`tidy_working`), and puts a line that opens
  on `+ `, `= ` or `– 100` back on the line it continues rather than letting
  markdown read it as a list item. Lines move; nothing in them changes.
- **Deliberate line breaks.** Reflow no longer joins a short line to a next
  line that opens on a capital, a digit or `$` when that line's first word
  would have fitted (`hard_break`, measured against the page's text width):
  `Reinsurer A` over `Provision = …`, `No more EP` over `Inv. Inc. = …`. The
  test is conservative; `question_linebreaks.py --pages` lists the rest.
  A compound broken at its own hyphen before a capital joins with no space
  (`Gramm-Leach-Bliley`).
- **Point values** are read with a spaced decimal: `TOTAL POINT VALUE: 4. 5`
  (Spring 2019 Q10) is 4.5, not 4. The three Spring 2018 headings
  (`QUESTION: SPRING 2018 EXAM 6U, QUESTION n`, the same without the colon,
  and `…EXAM 6US…`) were already read.
- **A table cut at a page break** whose second half's header row is the first
  half's last row finishing (cells opening lower-case: `|  | disclosure needed
  | needed in SCOPE |`, Spring 2019 Q21) is joined back mechanically
  (`mdmath.join_split_tables`); `question_lint.py` reports it, and a loose
  line between two tables that repeats one of their cells, in any file.
- **Garbled equations** are reported by `question_lint.py` and listed under
  *Explanations worth rewriting* in `report.md`, for every sample and the
  examiner's report: doubled italic glyphs (`∑VVVVVV(XXii)`), exponents set
  level with their base (`R12 + R22`, `(…)1/2`, `22 + 52 + 102` in a sum of
  squares) and any `√` in prose. Each is rebuilt from the page image, never
  from the text.

`question_linebreaks.py` gained four checks: a blank line in the middle of an
item or sentence (`page break`: the line above stops on a word, the line below
opens lower-case, on a digit or on `(`), a hyphen left with a space after it
(`hyphen gap`), a short label run into the line it heads (`run-in label`), and,
with `--pages <cache>/<key>/pages`, a report line that ends short of the text
width with room for the next word but runs on in the file (`run-on line`). The
last reads the report's own page text, since `records.jsonl` is already
reflowed.

## The token budget

Measured, not asserted. The figures below come from `token_estimate` in
`pdf_extract.py` run over the real bank's own sizes — median Exam P question
418 characters of prompt and 575 of explanation; median Exam 5 question 878 and
2,312 — so they can be reproduced, and every conversion prints its own numbers
in `report.md`.

**250-question SOA sample set, text-layer PDFs:**

| | input | output | total |
|---|---|---|---|
| transcribe by hand (content floor) | 72,000 | 72,000 | 144,000 |
| this pipeline, topic review included | 11,250 | 3,000 | **14,250** — 10.1× |
| …with a tenth of the explanations rewritten | 14,825 | 8,975 | **23,800** — 6.1× |

The baseline is a *floor*: each character once in, once out, and nothing else.
The old flow also reloaded the 400-line skill into every batch subagent
(≈ 5.5k tokens × 9 batches ≈ 50k) and ran one tool call per question, so the
batch's whole context was re-sent on every turn. Counting the skill reload
alone takes the comparison past 13×; counting the per-turn re-send takes it
several times further.

**CAS Exam 5, Fall 2016** — measured on the real paper (96 pages: a 31-page
scanned booklet, a 65-page text-layer report), which is what the CAS
`admissions_studytools_exam5_*` PDFs look like generally:

| | input | output |
|---|---|---|
| transcribe by hand (content floor) | 61,032 | 13,766 |
| pipeline with `--ocr`, exhibit pages rendered for checking | 21,672 | 1,192 |

About **3.3×**, and the shape of it matters more than the ratio. The report side
is free and complete: 26 questions, every point value, every per-part sample
answer and commentary. The booklet side is a scan, and that is where the
remaining cost sits — see **What a scanned booklet costs** below.

### What the review is buying

Measured leave-one-out over the current bank, so it can be re-run:

| bank | topic: leading candidate | topic: in the 5 candidates | objective correct | needs review |
|---|---|---|---|---|
| exam-p | 40% | 74% | 78% | 89% |
| exam-fm | 55% | 89% | 88% | 94% |
| exam-5 | 31% | 73% | 96% | 91% |
| exam-mas-i | 51% | 87% | 87% | 85% |
| exam-mas-ii | 46% | 86% | 83% | 90% |

Two things follow. The **objective** is accurate enough to assign, so it is.
The **topic** is not — not because the matcher is weak but because the authored
topic is frequently a broader page than the question's own words name, which is
a judgment about where the question belongs in the syllabus. So the pipeline
does not pretend to make it: it narrows the choice to five candidates and asks,
at ~45 tokens a question instead of ~600.

`--accept-unreviewed` writes the leading candidate and skips the asking. That
is a ~60× run with a topic wrong roughly half the time — worth it only if the
plan is a review pass afterwards (for `exam-p` / `exam-fm`,
`scripts/standardize_questions.py` will at least canonicalise whatever it is
given, and `scripts/ontology_report.md` lists what it could not map).

Where the remaining spend goes, and what moves it:

- **`needs_review` rate.** Every question the classifier resolves is free. The
  rate falls as `Concepts/` and `scripts/ontology_map.py` fill in — so adding a
  missing concept page makes every future conversion cheaper.
- **Explanation rewrites.** SOA solutions are usually clean enough to ship as
  the explanation after normalisation. CAS sample answers often are not. Only
  rewrite the ones that read badly; do not rewrite for style.
- **Scanned pages.** The irreducible cost, unless `--ocr` is available.

The estimate is always in `report.md`, computed by `token_estimate` — there is
no separate `--stats` flag — so the claim is checkable on each real exam rather
than taken on faith.

## Running it

```bash
pip install pymupdf   # once; the only non-stdlib dependency, and only for stage 1

# SOA: separate question and solution booklets
python3 scripts/pdf_extract.py --exam p \
    --questions sample-questions.pdf --solutions sample-solutions.pdf \
    --out /tmp/exam-p

# CAS: one combined booklet + examiner's report (add --ocr for a scanned booklet)
python3 scripts/pdf_extract.py --exam 5 --year 2019 --session Spring \
    --pdf exam5-spring-2019.pdf --out /tmp/exam-5

cat /tmp/exam-p/report.md

python3 scripts/question_classify.py --records /tmp/exam-p/records.jsonl \
    --out /tmp/exam-p/judgments.jsonl          # then settle the review list

python3 scripts/question_write.py --records /tmp/exam-p/records.jsonl \
    --judgments /tmp/exam-p/judgments.jsonl --only 1-5 --dry-run   # pilot first

# CAS MAS: one scanned PDF (instructions + booklet + key); --ocr is not optional
python3 scripts/pdf_extract.py --exam mas-i --year 2019 --session Spring \
    --pdf spmasi-19.pdf --out /tmp/masi --ocr --render-all
python3 scripts/question_classify.py --records /tmp/masi/records.jsonl \
    --out /tmp/masi/judgments.jsonl
# … transcribe into /tmp/prompts, write /tmp/expl, decide into decisions.jsonl …
python3 scripts/question_classify.py --out /tmp/masi/judgments.jsonl \
    --settle /tmp/decisions.jsonl
python3 scripts/question_write.py --records /tmp/masi/records.jsonl \
    --judgments /tmp/masi/judgments.jsonl --prompts /tmp/prompts --explanations /tmp/expl

python3 scripts/question_lint.py questions/exam-p
python3 scripts/validate_content.py
python3 scripts/verify_check.py --sync
```

Tests: `python3 -m unittest discover -s scripts` (see
`scripts/test_pdf_pipeline.py`, which builds its own fixture PDFs and skips the
PDF-reading cases when PyMuPDF is absent).

## Failure modes and what they look like

| symptom | cause | what to do |
|---|---|---|
| `no questions segmented` | none of the candidate patterns matched | look at the PDF's text (`python3 -c "import pymupdf; print(pymupdf.open('x.pdf')[3].get_text())"`) and add a pattern to `QUESTION_PATTERNS` |
| question count is short by a few | a start line was mis-numbered or out of sequence | the skipped numbers are the gap in `report.md`; write those few by hand with `--only` |
| an exhibit came out as a joined paragraph | the table was neither ruled nor space-aligned | transcribe that one prompt into `--prompts` |
| `no answer letter found` for many | the solutions booklet uses a key shape not in `ANSWER_PATTERNS` | add the pattern; do **not** infer an answer from the worked solution |
| options are missing | the booklet sets them in a way `split_options` does not read | check whether they were eaten as furniture or as a table first |
| a prompt looks subtly wrong and the record says `ocr` | OCR error | that is what the spot-check is for; fix in `--prompts` |
| a question's numbers disagree with its exhibit, record says `ocr` | OCR dropped or misread a table column | re-transcribe that exhibit from `pages/` into `--prompts`; never publish the OCR'd figures |
| the report skips a question number | the publisher omitted it (Fall 2016 has no QUESTION 8) | nothing to do — it is not in the paper's report |
| a field parses as `OTAL POINT VALUE` | the PDF's text layer dropped a leading glyph | already handled: the field labels accept a missing first letter |
| every question has a solution and **no prompt at all** | the booklet half was never read — see the `Booklet coverage` banner in `report.md` | check where the split landed and whether the booklet's text needs `--ocr`; this looks like a healthy run and is not |
| the split lands at page 1 (no booklet half) | the `SAMPLE ANSWERS AND EXAMINER'S REPORT` header did not match | already handled for exotic whitespace (below); otherwise the header shape is new and belongs in `_split_combined` |
| a whole question's parts carry the *commentary* as their answer | `EXAMINER'S REPORT` was not recognised as a heading, so the sample/commentary split never happened | already handled for a typographic apostrophe; a new heading shape goes in `CAPS_HEADING_RE` |
| one question loses every sample after the first | the report boxes its samples, and the box was read as a table, so `Part b:` stopped being line-initial | already handled: `Part a`/`Sample 1` in a cell mark the candidate as structure |
| every question ships commentary and **no sample answer at all** | the report heads its samples with a qualifier — Spring 2015 prints `SAMPLE/ACCEPTED ANSWERS:` — so the sample block was never found | already handled: the heading takes an optional `/QUALIFIER`, and both it and `EXAMINER'S REPORT` swallow their trailing colon |
| the whole report is parsed but question 1 is missing | its heading reads `QUESTION: 1` where the rest read `QUESTION 2` (Fall 2015) | already handled: the heading accepts an optional `:` or `#` before the number |
| a single-part question's explanation is one short heading | the report heads its samples by approach (`2-Step Method:`) and the heading landed in front of the first `Sample Answer 1` marker | already handled: a heading travels with the sample it introduces |
| a single-part question ships only the first of several samples | the publisher's other approaches were parsed but never written | already handled: `alternatives` rides along under `Alternatively:`, as it does for a part |
| the writer refuses a question for `no prompt text` and its parts read fine | the question has no stem — Fall 2015 Q2 and Q15 open straight on `a. (0.75 point)` | already handled: an empty stem is only a gap when the parts are empty too |
| a MAS paper segments questions 1–10 out of the instructions | the booklet was not cut at `END OF INSTRUCTIONS` | already handled by `_split_mc_paper`; a paper with a new instructions footer needs its marker in `INSTRUCTIONS_END_RE` |
| a MAS paper segments almost nothing, or the report says prompts were not placed by page order | the page count did not match the key's, so `page_bounds` refused rather than shift every prompt onto its neighbour's answer | find the page that holds two questions or the question that spans two without printing `continued on the next page`; do not relax the count check |
| every option reads `…, or (D` | an old `strip(" )")` on each option | already handled: options are sliced after their delimiter and only whitespace is stripped |
| part points do not sum to `TOTAL POINT VALUE` | a booklet span over-ran into the next question's page and took its `c. (0.5 point)` with it | already handled: the surplus part is dropped and the warning says so — the report prices the paper |
| the report segments to nothing, and every page reads `SPRING 2018 EXAM 7, QUESTION 1` | the heading names the sitting in front of `QUESTION` (Exam 7 Spring 2018) | already handled: `CAS_QUESTION_RE` takes an optional `SPRING 2018 EXAM 7,` prefix |
| a paper yields two stray questions and `the split put every page in the report half` | the pre-2014 layout: the report is titled `Examiners' Report with Sample Solutions`, its questions open `Question 1 Sample Answer`, samples are `Solution N`, commentary is one `Examiner Comment`, and **no point value is printed** (Exam 7 2012, 2013) | already handled: `parse_legacy_question` reads it when no `QUESTION N` heading is found, the split finds the cover page, and the total is read off the booklet's `(2.75 points)` |
| a scanned booklet places only its two-digit questions | OCR set `1.` alone on its line with `(2.75 points)` below it, which the `N.` pattern cannot see | already handled: the `N. (points)` pattern keys on the point value that must follow |
| a sentence renders as italic math between two amounts | a bare `$25,000 … $10,000` pairs into one inline-math span | already handled for extracted text — a text layer carries no LaTeX, so `_joined` escapes every `$`; a transcription or rewrite must write `\$` itself |
| a once-a-year exam's ids read `cas7-2018s-q1` | `--session` adds the sitting letter | pass `--single-sitting` with `--session Spring`: the session is recorded (the past-paper shelf filters on it) and the id stays `cas7-2018-q1` |
| a report segments to nothing although every page reads `QUESTION 1` / `TOTAL POINT VALUE` | the text layer writes each word gap as TAB, CR, SPACE, NBSP (Exam 8 2012–2014), and `[ \t]` never matches the CR | already handled: `mdmath.normalize_spaces` collapses a CR word gap to one space, in prose and in table cells |
| a pre-2014 report segments to nothing, its questions opening `Question 1:` over `Model Solution 1` | the Exam 8 October 2012 / 2013 variant of the legacy layout: `Question N:` alone on its line, `Model Solution N` samples, parts lettered `a)` / `a.`, or each part its own `Part a` block with its own `Examiner's Comments` | already handled: `LEGACY_QUESTION_RE` / `LEGACY_SAMPLE_RE` take the variant, and `_legacy_part_blocks` reads a block-per-part question |
| Exam 6U Fall 2013 segments to nothing, Fall 2012 to one question | Exam 6U's two oldest reports: Fall 2013 heads a question `1. Sample Answers` and its commentary `1. Examiner's Report`, labelled `a. Most common errors …`; Fall 2012 heads `1) Sample Answer`, its parts `Part a.` lines with no sample markers, its commentary a bare `Examiner's Report` with `Part a.  Candidates …` | already handled: `LEGACY_QUESTION_RE` takes the numbered headings, `LEGACY_COMMENT_RE` a numbered or bare `Examiner's Report`, `parse_legacy_question` reads `Part a.` heads as parts when no sample marker is present, and `LEGACY_COMMENT_PART_RE` an `a.` label before a capital (`TestExam6UOldLayouts`) |
| on Exam 6U Fall 2012 / 2013, a part's samples sit under the part before it, or a question's whole report under one part | a part label line that carries text (`d. Any two of the following:`) is read as text of the part above; lettered report paragraphs opening on a bare `a.` line are not split | not handled: fixed by hand against the report pages on both papers |
| one question of a report is missing and its page was read as a table | the table finder took the whole page, splitting `Question 5:` and `Model Solution 1` across cells mid-word | already handled: `swallows_structure` also matches the legacy headings on a row with its whitespace squeezed out |
| one question is missing and its heading reads `Question 21` in title case (Exam 8 Fall 2015) | `CAS_QUESTION_RE` keyed on upper-case `QUESTION` only | already handled: the title-case spelling counts when `Total Point Value` follows it — a bare `Question 1:` stays the legacy layout's |
| every question of a report has point values and **no sample answer or commentary at all** | the report sets one question to a page, so `SAMPLE ANSWERS` and `EXAMINER'S REPORT` repeat on most pages and were stripped as running furniture (Exam 6C Spring 2014) | already handled: a section heading alone on its line (`REPORT_SECTION_RE`) is never furniture; the running header `SAMPLE ANSWERS AND EXAMINER'S REPORT` still is |
| every explanation opens with a stray `Sample`, `Sample answers` or `Samples (any 2 of the following 3)` | the Exam 6C reports head a part's answer with an unnumbered label, which only `Sample 1` / `Sample Answer 1` used to split on | already handled: `SAMPLE_LABEL_RE` splits on the bare label and `SAMPLE_LEAD_RE` drops one left at a sample's head, keeping a bracketed qualifier |
| a pre-2014 report's answers carry `Exam 6C – Fall 2013` mid-sentence | a running header of fewer than `FURNITURE_MIN_LETTERS` letters was never furniture | already handled: a line repeated *verbatim* on nine pages in ten counts with five letters |
| each question's whole answer, key and commentary land in one solution | the Exam 6C Fall 2013 layout — `Answer key:`, `Actual candidate answer for full marks:`, `Examiner's report:`, parts lettered `a)`, `a.`, `(a)` or `A)` | already handled: `LEGACY_SAMPLE_RE` / `LEGACY_COMMENT_RE` read the headings (the key first), `LEGACY_PART_RE` takes `A)`, and `fold_unprinted_parts` folds a letter the booklet never prints — a list inside part b — back into the part above |
| the report segments to nothing and its text reads `Candidatesshouldnotethat…` | the text layer dropped every word gap (Exam 6C Fall 2014's report) | rasterise the PDF (every page as an image) and run with `--ocr`, so the report is read like the booklet; check every sample and commentary against the rendered pages |
| the paper a sitting's link opens is another sitting's | casact.org's Past Exams page links "Fall 2016 Exam 6-Canada" to the Spring 2016 paper | check the header on the report pages before converting; `data/examPdfLinks.ts` records the link that serves the right paper |
| one question of a modern report is missing and its heading reads `Spring 2017 EXAM 9, QUESTION 20` | the sitting prefix is title case on that one heading (Exam 9 Spring 2017) | already handled: the prefix is matched case-insensitively |
| one question ships with no sample answer at all and its report reads `ANSWERS` over `Part a` | the report heads that question's samples `ANSWERS`, not `SAMPLE ANSWERS` (Exam 9 Spring 2014 Q8) | not handled — a bare `ANSWERS` line is too common to key on; write the explanation from the report pages into `--explanations` |
| a pre-2014 report segments to two stray questions; its solutions are headed `Question 1a)`, `Question 4)` and its commentary sits in one section at the back | Exam 9 Spring 2013: per-part model-solution headings, then every question's examiners' comments together (`QUESTION 1:`, `Question 3`, `Examiner's Report. Exam 9, Question 5`, grading keys …) | not handled by the extractor — the one paper with this layout was converted by reassembling each question in the legacy layout and handing it to `cas_records`; its comments were checked against the pages and fixed through `--reports`, and its point values (printed only in the booklet) set on the records |
| an SOA set segments one question of hundreds, and the options it does read are empty | the booklet sets each number (`351.`) and each option value (`5159`) alone on its line, so every bare number shared the page number's shape and was stripped as furniture (SOA FM, August 2026) | already handled: a bare-number shape with more values than pages is content, the page's own number is dropped by its offset from the PDF page (`page_number_offset`), and `N.` alone on its line — over `Solution: C` in the solutions — is a question start |
| a ruled exhibit reads `Netlossreserve \| 2450 ,` for `Net loss reserve \| 2,450` | the text layer sets word gaps and digit groups by position, and `table.extract()` reads a cell glyph by glyph (Exam 6U Spring 2017, every exhibit) | already handled: `_cells_from_words` rebuilds each cell from the page's words inside it. On Exam 5 Fall 2019 the same change also put back part reports and samples that a boxed report had run into the part before |
| the last question carries the paper's point-value chart (OCR'd) | the booklet's own `END OF EXAMINATION` line was not an end (Exam 6U Spring 2017) | already handled: `cas_records` cuts the booklet there |
| a list's sub-items run onto one line as `… o OR the size … o OR …` | Word sets its second-level bullet as a plain `o` (Exam 6U Spring 2017 reports) | already handled: `SUB_BULLET_RE` makes each a nested `  - ` item |
| a part's total reads `4` and its parts sum to 4.5 | the report prints `TOTAL POINT VALUE: 4. 5` (Exam 6U Spring 2019 Q10) | already handled: `POINT_VALUE` takes a spaced decimal |
| a part ships two samples where the report prints ten | the writer kept the first two | already handled: every sample is written |
| `Reinsurer A Provision = …` on one line | reflow joined a label to the working under it | already handled where the next word would have fitted the short line (`hard_break`); `question_linebreaks.py --pages` lists what the conservative test leaves |
| a table's second half opens on a header row of fragments | a page break cut the table in two | already handled: `join_split_tables` joins it when every header cell opens lower-case; `question_lint.py` reports it in the bank |
| `∑VVVVVV(XXii)`, `R12 + R22`, `(…)1/2`, `√22 + 52` | the text layer of a Word equation | flagged in `report.md` and by `question_lint.py`: rebuild the expression from the page image |
| a question's last part swallows the point chart and the normal table | the final booklet pages (a point-value chart, a normal table) follow the last question with no question marker between them | transcribe the last question into `--prompts`; the chart and table are not part of it |

## The rules this pipeline does not bend

- **Transcribed, never constructed.** An answer letter comes from the solutions
  document or the question has none. A point value is printed or absent. The
  same rule the pass-rate and examiner's-report tables follow
  (`docs/mock-exam-browser.md`).
- **An unresolvable question yields no file**, not a guessed one. Stage 3
  refuses and names it.
- **`verification:` is never hand-written** (`docs/verification.md`): a new file
  is unverified until an auditor checks it against a citable source, and a body
  edit correctly downgrades it to `stale`.
- **New concept pages are flagged to a human**, per `CLAUDE.md` — the
  classifier never invents a `Concepts/` page, it only matches existing ones.
