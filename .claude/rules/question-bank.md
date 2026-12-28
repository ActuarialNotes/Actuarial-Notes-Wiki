---
paths:
  - "questions/**"
  - "scripts/{pdf_extract,question_*,mdmath,report_gaps,cas_xlsx*,cia_extract,cia_solve,fsa_*}*"
  - "scripts/{cia_notes,cia_solutions,cia_translations}/**"
  - "quiz/src/data/questionImageTones.json"
  - "scripts/validate_content.py"
---

# Writing and converting questions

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

- `.claude/skills/question-writer/` — how the vault writes its **own** practice questions
  (the converters below only ever transcribe): every question aligned to an exam objective,
  written to one level of **Bloom's taxonomy** (recorded as `bloom:` in its frontmatter — the
  parser ignores it; it is for auditing the mix), built on a misconception "fork", and
  explained option by option. `references/formats.md` maps every format — I/II/III, matching,
  ordering, numeric and written answers — onto the parser's three `type`s, and
  `scripts/audit_questions.py` reports a batch's level/format spread and the authoring tells.

- `.claude/skills/concept-comprehension-questions/` — the **comprehension questions**: three
  short, easy multiple-choice questions per concept that check the reader understood the concept's
  own page (what it is, how it works, what it is not), settled by the page alone and never
  exam-style. They are in the bank under `-an-` ids with `kind: comprehension` in the frontmatter
  (`Question.comprehension`), in quiz draws like any question and left out of a Practice Exam
  (`drawPracticeExam`). `scripts/plan_comprehension.py` there lists an exam's concepts, what each
  already has and the ids for the rest. Exam FM's were written 2026-12-28.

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

- `pdf_extract.py` / `question_classify.py` / `question_write.py` / `question_lint.py`
  (+ `mdmath.py`) — the **PDF → question bank** pipeline; see
  `docs/pdf-question-pipeline.md`. `pdf_extract.py` and `resource_extract.py` are the only
  scripts in the repo with a non-stdlib dependency (PyMuPDF, imported lazily so the rest
  stays importable without it). `mdmath.py` is the math-aware text normaliser the pipeline and the linter share —
  it mirrors what `quiz/src/lib/vaultMath.ts` fixes at render time and covers what the
  renderer cannot (a literal `\n` escape, an `align*` row packing formula and result,
  OCR characters). Tests: `scripts/test_pdf_pipeline.py`.

- `question_image_tones.py` — which question scans invert in dark mode (greyscale on white
  paper) and which go on a white plate, read off the pixels into
  `quiz/src/data/questionImageTones.json` (`lib/questionImageTone.ts`). Re-run after adding a
  scan; `--check` reports a stale file. Needs Pillow.
