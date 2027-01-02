---
paths:
  - ".verify/**"
  - "scripts/{verify_*,sync_reports,generate_validation_status}.py"
  - ".claude/agents/validate.md"
  - "quiz/src/components/{FactCheck,Answerability,ReportIssue}*"
  - "quiz/src/components/wiki/FactCheckLayer.tsx"
  - "quiz/src/lib/{verification,factCheck,reportIssue,reportReplies,answerability}*"
  - "quiz/src/pages/{ReportInbox,YourReports}.tsx"
  - "supabase/functions/report-reply/**"
  - "quiz/src/hooks/useFactCheckMarks.ts"
  - "quiz/src/stores/factCheckMarks.ts"
---

# VERIFY: the fact check, its scripts and its screens

- `docs/verification.md` — **VERIFY**, the fact-check layer (**Fact Check** is what it is
  called on screen; the vault-side schema and toolchain keep the `verify`/`verification`
  spelling): the `verification:`
  frontmatter block every content file carries, the append-only `.verify/` sidecar logs, and
  what `scripts/verify_check.py` fails a PR for. The five principles are the part to read —
  in particular P1 (an AI cannot verify by reasoning alone; a page reaches `verified` only
  against a *citable external source*, and `verify_record.py` refuses otherwise) and P4
  (verification is bound to the file's bytes, so any edit downgrades it to `stale`). Read
  before touching a `verification:` block, a log, or anything under `scripts/verify_*`.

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
  On a concept page and in the reader, the more menu's Fact Check row opens the record and turns
  on **Fact Check on the page** with it: the article's text marked green (checked and unchanged since), yellow
  (written after the check, or never checked) and red (a sentence an open finding is about),
  the strip's ⓘ opening the record again (`lib/factCheckMarks.ts`, `hooks/useFactCheckMarks.ts`,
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
