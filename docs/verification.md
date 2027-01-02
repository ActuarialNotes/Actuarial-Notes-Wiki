# VERIFY — the fact-check layer

**Fact Check** is what this feature is called on screen; VERIFY is the vault-side
toolchain behind it, and keeps its name (the `verification:` frontmatter key, the
`.verify/` logs, `scripts/verify_*.py`, the CI gate) because the schema is bound
to content hashes and to git history. When writing anything a student reads, call
it a fact check.

A wrong number in a stem is worse than a missing question. A student trusts it,
learns it, and carries it into the exam. VERIFY exists so that "has this been
checked?" has an answer that lives in git, survives the session that produced it,
and compounds instead of being re-derived every time someone looks.

Three moving parts:

1. A **`verification:` frontmatter block** on every content file — the current
   state of that page, in the page.
2. An **append-only sidecar log** per page under `.verify/` — the history of what
   was found, by whom, against what, and what happened next.
3. A **CI checker** (`scripts/verify_check.py`) that makes both of those hard to
   lie with.

## The five principles

These constrain everything below; read them before changing any of it.

| | |
|---|---|
| **P1** | An AI cannot verify by reasoning alone. A page reaches `verified` only when its claims were checked against a citable external source. Agent reasoning with no source produces a *finding*, never a verification. |
| **P2** | Source-of-truth hierarchy (below). Higher rank wins, and the conflict gets logged. |
| **P3** | Append-only. Entries are never edited or deleted, only superseded by later entries that reference them. |
| **P4** | Verification is bound to content, not to a filename. Any edit after verification silently downgrades the status to `stale`. No manual override. |
| **P5** | Two independent sources for anything numeric: recompute from scratch *before* looking at the stated answer, then compare against the official solution. |

### P2 — source-of-truth hierarchy

| Rank | Source | Example |
|---|---|---|
| 1 | Official exam material | SOA/CAS sample question + solution PDF, syllabus PDF |
| 2 | Syllabus-listed textbook / paper | `Resources/Books/*`, Werner & Modlin, Brown & Lennox |
| 3 | Other reputable reference | Published errata, university course notes |
| 4 | Internal wiki cross-reference | `Concepts/*.md` — consistency only, **not truth** |
| 5 | Model reasoning / independent recomputation | Can falsify, cannot confirm alone |

Rank 5 is the one to keep straight. A recomputation that disagrees with the page
is decisive evidence that *something* is wrong — that is a finding. A
recomputation that agrees with the page proves nothing on its own, because the
model may simply have made the same mistake the transcriber did.

## The `verification:` block

Lives as the last key of the frontmatter of every file under `questions/`,
`comprehension-questions/`, `Concepts/`, `Resources/`, and every root-level `Exam *.md`.

```yaml
verification:
  status: unverified        # unverified | in_review | verified | disputed | stale
  confidence: null          # high | medium | low — null unless verified
  last_checked: 2026-08-23  # null when never checked
  last_checked_by: agent:validate-v1   # or human:jordan
  content_hash: sha256:9f2c…           # the file, excluding this block
  sources:
    - "CAS Exam 5 Fall 2019, Q17 — official solution PDF, p.4"
  open_findings: 1          # unresolved entries in the log
  open_critical: 1          # how many of those are `critical`
  log: .verify/questions/exam-5/q-2019-fall-17.md
```

`open_critical` is an addition to the original spec's block, for one concrete
reason. The app keeps a question with an unresolved critical finding out of quiz
sessions, and sidecar logs are deliberately **not** bundled at build time — so
severity has to reach the client some other way, and one integer in the block is
cheaper than a second bundled index. Like `open_findings`, it is *derived*:
`verify_check.py --sync` recomputes it from the log, and CI warns when it drifts.
Nothing hand-sets it.

`quiz/src/lib/verification.ts` is the read side; `scripts/verify_lib.py` is the
read/write side. Both hand-parse the block rather than handing it to a YAML
library — the schema is small and fixed, it keeps the CI check dependency-free,
and anything outside the documented shapes *raises* instead of being coerced. A
malformed block has to fail CI, not quietly read as "unverified".

### The statuses

- **`unverified`** — never checked. The backfill state, and the honest default.
- **`in_review`** — a pass is in progress.
- **`verified`** — checked against the cited sources on `last_checked`.
  Requires non-empty `sources`, a `confidence`, and a log entry dated the same
  day. CI enforces all three.
- **`disputed`** — a real conflict between sources, or an unresolved critical
  finding. A human has to settle it.
- **`stale`** — set *only* by tooling, when `content_hash` stops matching.

### What the hash covers (P4)

`content_hash` is a sha256 of the file with its own `verification:` block
removed and whitespace normalised (line endings, trailing spaces, leading and
trailing blank lines). Two consequences worth stating plainly:

- **Writing the block is not an edit.** The backfill, and every later status
  update, leaves the hash it records still correct. There is no fixpoint problem.
- **The hash covers the rest of the frontmatter, not just the body.** The spec
  phrase is "body only, excluding this block", and the *excluding* is the
  operative half: for a question file, `answer:` and `wiki_link:` live in the
  frontmatter and are exactly what a verification pass checks. An edit to them
  must invalidate the pass.

On a mismatch, `verify_check.py --sync` refreshes the hash and downgrades
`verified` and `in_review` to `stale`. `disputed` deliberately survives an edit:
a dispute is an unresolved conflict a human still has to settle, and collapsing
it into `stale` on the next unrelated edit would hide the one status that means
"we know something here is wrong".

## The sidecar logs

One log per content file, mirroring the vault path under `.verify/`:

```
questions/exam-5/q-2019-fall-17.md  →  .verify/questions/exam-5/q-2019-fall-17.md
Concepts/Loss Development Factor.md →  .verify/Concepts/Loss Development Factor.md
```

Sidecars rather than inline sections: student-facing pages stay clean, Obsidian
rendering is unchanged, and a log can grow without bloating what the app bundles
at build time. Logs are **not** bundled — `fetchVerificationLog` pulls one on
demand when a reader opens the log panel. Everything a badge needs is in the
block.

Format is YAML frontmatter plus append-only entries, newest at the bottom:

```markdown
---
target: questions/exam-5/q-2019-fall-17.md
created: 2026-08-19
---

## [F-001] Stem value contradicts official PDF
- entry_type: finding          # finding | correction | comment | question | resolution
- author: agent:validate-v1
- run_id: 2026-08-19T14:02Z/a3f9
- date: 2026-08-19
- severity: critical           # critical | major | minor | nit
- status: open                 # open | resolved | wontfix | superseded
- locus: stem, line 12
- claim: Stem gives earned premium of 4,200,000.
- evidence: CAS Exam 5 Fall 2019 Q17 official PDF p.4 states 4,200,000 for *written*
  premium and 3,850,000 for earned. Recomputing the LR with 3,850,000 reproduces the
  stated answer of 0.62; 4,200,000 gives 0.568, which is not among the options.
- proposed_action: Change earned premium to 3,850,000.
- applied: false

## [F-001/R] Correction applied
- entry_type: resolution
- author: human:jordan
- date: 2026-08-20
- resolves: F-001
- status: resolved
- note: Confirmed against the PDF, fixed in commit 8ac31f2.
```

Rules that matter:

- **Finding ids are stable and never reused** (`F-001`, `F-002`, …), even after
  a finding is closed. `next_finding_id()` reads the high-water mark.
- **Nothing is ever removed.** Closing a finding means appending a `resolution`
  that `resolves:` it. "Is F-001 still open?" is always a question about the
  entries *after* it.
- **Hand-writable, and hand-written entries are first-class.** A human can open
  a log in Obsidian and append a `comment` entry by hand, in exactly the format
  above. That entry reaches the next sweep's context verbatim — it is the whole
  compounding mechanism, and there is a test pinning it
  (`test_a_hand_written_human_comment_is_preserved_verbatim`).
- **Wrapped values.** A long `evidence:` runs onto indented continuation lines
  and is rejoined on parse.
- **A withdrawn file keeps its log.** When a content file has to leave the vault
  (Exam 5's "Spring 2018" files, which were Fall 2018 questions and one on no
  paper), `verify_record.py withdraw <path> --note "…"` appends a `withdrawal`
  entry and then deletes the file. The log stays, as the record of what was wrong
  and why; `verify_check.py` accepts a withdrawn log's missing target, and fails a
  withdrawn target that is still in the vault. A replacement takes a new path, so
  it never inherits the old file's log.

`.verify/_runs/<run_id>.md` holds per-batch run summaries. They are not logs and
are excluded from the log checks.

## CI enforcement

`scripts/verify_check.py` runs on every PR, in two modes with a deliberate split
between what fails a build and what tooling simply repairs.

**Fails the build:**

- a malformed block, or one missing required keys
- `status: verified` with empty `sources`, no `confidence`, or no log entry dated
  `last_checked` — this is P1, mechanically
- a `confidence` on a page that is not verified
- a `.verify/` file that was **modified other than by appending**, or deleted, or
  renamed, diffed against the base ref — this is P3, mechanically
- a log whose `target:` names a file that does not exist

**Repairs and exits 0** (`--sync`; the workflow commits the result):

- `content_hash` mismatch → downgrade a claiming status to `stale`
- `open_findings` recomputed from the log
- a missing block on a newly added content file → backfilled as `unverified`

A content-only PR is never *blocked* by the record: a hash mismatch is a warning
in check mode and a repair in sync mode. What is blocked is a false claim.

Note the asymmetry, which is the point: **`--sync` can only ever lower a status,
never raise one.** No code path anywhere in `scripts/` can move a page to
`verified`. That takes a fact-check pass that cites a source, and CI checks the
citation is there.

```bash
python3 scripts/verify_check.py                     # check everything
python3 scripts/verify_check.py questions/exam-5    # check a subset
python3 scripts/verify_check.py --sync              # repair hashes/counters
python3 scripts/verify_check.py --base origin/main  # + the append-only check
python3 -m unittest discover -s scripts -p 'test_*.py'
```

## What a reader sees

`lib/verification.ts` is the read side; `components/FactCheckBadge.tsx` is the one
badge, and `factCheckBadge()` the one verdict it and every other surface reads
out (*Fact checked · 12 Aug 2026*, *Not fact checked*, *Re-check needed*, *Under
review*, *Disputed*, *Known issue* — plus a one-word `short` for a dense row).

Where the way in sits depends on the surface:

- **Concept and resource pages** — the **Fact Check** item in the page's action
  menu (`components/wiki/ConceptPagePanel.tsx`), a check mark with the current
  verdict as a tinted pill beside it. The standalone `/wiki/concept/…` and
  `/wiki/resource/…` pages, which have no action menu, keep the badge in the
  title row. On a concept, in the reader and on its own page, the row opens
  the record and turns on **Fact Check on the page** (below) behind it. The ⓘ
  there opens the record again, and the row, now **Hide Fact Check**, only
  turns the marks off.

### Fact Check on the page

A verdict covers a whole page, and one edit turns the whole page *Re-check
needed*. With the more menu's **Fact Check** row on, the article's own text is
marked as well (`lib/factCheckMarks.ts`, `hooks/useFactCheckMarks.ts`,
`components/wiki/FactCheckLayer.tsx`; one switch for every page, kept in the
browser, `stores/factCheckMarks.ts`):

- **Green, Checked**: on the page when it was last checked, and still there.
- **Yellow, Not checked**: written after that check; or the whole page when no
  check covers every sentence (`unverified`, `in_review`), or when the checked
  version can't be loaded.
- **Red, Open issue**: a sentence an open finding is about.

For a `stale` page the checked version is the file at the first parent of the
first commit after `last_checked` (the commit list *Edited since the check*
already fetches, then raw.githubusercontent.com). A word of the page now counts
as checked when some run of five words around it, compared without case or
punctuation, is on the checked version too: an inserted word, a changed figure or
a new heading fails that, and a sentence moved from one paragraph to another
passes. A finding is placed on the sentences holding a fragment its `locus`
quotes, else on sentences of six or more words mostly made of its `claim`'s
words; an answerability gap (`locus: answerability record`) is about something
the page lacks and is never placed. A finding nothing matches is not guessed at:
the strip counts it and points to the record. The marks are offsets into
`articleSource` (`lib/articleSource.ts`, what `WikiArticle` parses), wrapped by
a remark plugin, so math, links and callouts keep working. A tap on marked text
says why it has its colour, in the strip at the foot of the page (a row under the
header in the reader), beside an ⓘ that opens the full record and an × that
turns the marks off.
- **Questions** — two ways in, because a question is met at two moments. The
  badge on the explanation panel (`ExplanationPanel`, on the question page and the
  other surfaces outside a quiz; a quiz's own feedback no longer carries it)
  catches the student who has just disagreed with
  a question and is already looking at the discrepancy; the **question info**
  sheet (`components/QuestionInfoDialog.tsx`; in a quiz, **Question info** in the
  question screen's More menu, and the *Info* button on a question list's row)
  carries the same verdict as a row beside the paper the question
  was sat on and the file it is authored in, and is reachable while the question
  is still live. Provenance and "has anyone checked this?" are the same question
  asked twice, so they answer in the same place. The row opens the same
  `FactCheckDialog`, which binds Esc itself — the info sheet hands the key over
  while the record is up, so one Esc closes one thing.
- **Comprehension questions** (`comprehension-questions/`, since 2027-01-02): the badge sits under
  the explanation once a question in the Comprehension Check is answered
  (`components/learn/ComprehensionCheck.tsx`). They are written from a concept's page, so each is
  checked with the sources that page cites, never against the page itself (rank 4). One with an
  open critical finding is left out of the check, and the other questions still mark the page read.
- **Exam pages** — the **Fact Check** item of the exam's action menu, which the
  study guide's title opens (`pages/wiki/WikiExam.tsx` → `ConceptActionMenu`, its
  exam form). An exam page's syllabus is transcribed from the examining body's, so
  its record — what it was checked against, and everything since — is worth a
  reader's tap; no badge sits in the title row, which carries the exam's status.

Either way opens `FactCheckDialog` over `FactCheckPanel` — a bottom sheet on a
phone, a centred `max-w-lg` card above `sm`, per `docs/style-guide.md` §8.1.

A reader arrives with three questions — *can I trust what I just read?*, *is
anything wrong with it?*, and *how do they know?* — and the panel answers them
top to bottom, each a step further in: a verdict that is always on screen, then a
stack of cards that fold, only the one about what is wrong opened by default.

- **The verdict.** The mark beside a headline and one sentence
  (`factCheckOverview`): whether the page was checked, when, against how many
  sources, and whether anything is open — *Fact checked · 2 open issues* over
  "Checked against 2 sources on 17 Oct 2026. None of the open issues is
  critical." Both come from the page's own `verification:` block, so they never
  wait on the log and never contradict it. The mark is chosen by the badge's
  `kind`, not its tone (`FACT_CHECK_ICONS`): a checked page with something open
  is amber but keeps the double check, and only a page edited since its check
  shows the re-check arrows. The **Report an issue** action sits in the footer
  beside the **Full record** link — it is what the panel is *for*, not
  something it tells you.
- **Open issues** — the open findings, the only card unfolded by default. Its
  mark takes the worst open severity's tone and its supporting line is the
  breakdown ("1 minor · 1 nit").
- **Check history** — each pass that set the page's status (an entry with
  `status_set`, `summarizeLog`'s `checks`), newest first: its date and the
  status it set; opened, what the pass concluded (`note`), who ran it and how
  confident, and behind one more tap *What was compared* (`checks_run`) — the
  itemised evidence for the conclusion, long, and so the last thing shown.
- **The log**, fetched through `fetchWikiFile` when the panel mounts. A page
  nobody has checked has no log, and shows nothing for it; a page the block
  says *was* checked but whose log can't be read says so ("Couldn't load the
  details of this check") rather than "nothing recorded".
- **Open / Fixed / Notes** — the rest of the log, split by `summarizeLog`. Each section is a card that folds
  (`components/FactCheckSection.tsx`), in the verdict tile's own shape — a
  tinted mark, the section's name and count, a chevron as big as the tile's —
  so the folded stack reads as a summary on its own (*Open 3 · Fixed 11 ·
  Notes 2*). Open's mark takes the worst open severity's tone and its one
  supporting line is the breakdown ("1 major · 2 minor"); it is the only card
  unfolded by default. Open findings sort worst first, and a resolution is
  folded into the finding it closes rather than listed twice. A finding is one
  row of its card, its severity a chip on the same four tones as the verdict,
  and a `✓` marks an open finding whose `applied: true` says the page in front
  of the reader has already been corrected.

  Opened, a finding is a **diff**. `claim` is the line taken out — marked `−`,
  labelled *Page said*, on a red wash — and `evidence` the line put in — `+`,
  *Source says*, on a green one (`FACT_CHECK_DIFF`; the words stay in the
  foreground colour, only the mark, label and wash carry the tone). The
  evidence goes through `summarizeEvidence`, which takes out the sha256s and
  URLs a citation drops mid-sentence and tidies the separators they leave, and
  touches nothing in evidence that has neither; the URLs come back under it as
  buttons named by publisher, a PDF read in the app. Under the diff,
  `findingOutcome` says what became of it: **Fixed · date** with the
  resolution's note (the proposal, if it closed without one), **Won't fix** /
  **Superseded** with only what the closing entry said, **Corrected on the page
  · not yet signed off**, or **Suggested fix** with the proposal. The finding's
  own `note` follows, and the date and author close it — never the run id,
  locus or fingerprint.
- **Checked against** — the sources the pass actually cited, as the same
  `components/wiki/ResourceMetaCard.tsx` the resource page leads with: cover,
  title, author, the bibliographic chips, the link to go and get it, and under
  them the chapters and pages the claim was checked on. It sits right under Open
  issues because it is how a reader would go and settle a finding themselves,
  and it starts folded — the count on the card is the summary.

  A citation is written for an auditor — the work, the pages, a sha256 of the
  exact file that was read, a version string, a URL — so
  `summarizeSource` cuts that line into the work's name, its locator and its
  link, and the fingerprint never reaches the screen: it is what makes the check
  reproducible, not something a student can act on. `lib/factCheckSources.ts`
  then finds the vault's own page for the work, matching the citation against
  every reading of every exam page (`syllabusSourcePages` over the bundled
  `virtual:exam-pages`) on words rather than on the string, because the two are
  authored independently and never agree character for character — the vault
  files *Basic Ratemaking (Werner - 2016)*, an auditor writes "Werner & Modlin,
  Basic Ratemaking (CAS, 5th ed. May 2016)". The test is one-directional and
  strict: every word of the page's title has to appear in the citation, so a
  near-neighbour on the shelf can't answer for a book that was never cited, and
  a citation that names something the vault has no page for — a content outline,
  a paper — is drawn from the citation alone rather than matched to a book it
  isn't. A card whose source is a PDF the proxy serves carries the same **Read
  PDF** button a resource page does, and it reads the document in the app, over
  this sheet — the sheet waits underneath, so closing the document puts the
  reader back on the finding that sent them to it. See "One reader, mounted
  once" in `docs/mock-exam-browser.md`.

  This is the *cited* shelf, and it is the only one. An earlier version of the
  panel also listed the syllabus readings a concept's exam is taught from, so an
  unchecked page would still say what checking it would mean; it was removed
  because on a page that *has* been checked the two shelves disagreed about what
  "sources" meant, and the record's job is to say what was done, not what could
  be. An unchecked page shows the verdict and no shelf.

`lib/factCheckTone.ts` is the feature's one palette — the tinted surface per tone
and the icon per tone, plus the severity → tone map — shared by the badge, the
action-menu pill, the verdict tile and the severity chips. Same reason
`lib/masteryBadge.ts` exists: a severity that is red in one place and amber in
another is worse than no colour at all.

Showing the work is the point; showing the paperwork is not. A reader who can see
that someone has already flagged the exact thing they were about to flag has a
reason to trust the rest of the vault that no badge alone can give them.

Two consequences of the record reach further than display:

- **A critical finding outranks every other badge state**, `verified` included.
  It is the one thing a reader has to know before trusting the page.
- **A question with an unresolved critical finding is kept out of quiz sessions**
  (`filterQuestions`, ahead of the `ids` short-circuit so a saved mistake-review
  link cannot serve one either). `hooks/useShowFlaggedQuestions.ts` is the
  preference that turns them back on — a maintainer's switch, with no Settings
  control, because a question nobody can see is a question nobody fixes.

The surfaces are gated by `FACT_CHECK_UI_ENABLED`, which is **on**. Note what
the badge says on a freshly backfilled vault: *Not fact checked*, on almost every
page.
That is the honest state, and the reason to ship it on — a trust signal that only
ever appears once something is green is not a trust signal.

## The reader's write path

`ReportIssueModal` → `content_reports` → `scripts/sync_reports.py` → the page's
log, as a `comment` entry the next sweep reads in full. A student working a
question line by line is the best-placed error detector this project has.

The modal is three pages, one decision each: **what kind of problem** (a
category — the question-only ones are *wrong answer*, *mistake in the solution*
and *doesn't match the original*, the page-only ones *incorrect fact or formula*
and *something's missing*, and every page gets *out of date*, *typo*, *hard to
follow*, *display problem*, *broken link* and *something else*), **what's
wrong** in one text box, and **what happens next**: the report stays private,
the reader gets a reply, and then they choose whether to publish it. Nothing is
asked about publishing before the reply (since 2026-12-15; it used to ask for
consent before *Send*). The catalogue, the steps and the credit name are
`quiz/src/lib/reportIssue.ts`. A category value is a contract with the
`content_reports_severity` CHECK constraint and with `SEVERITY_HINT` in
`sync_reports.py` — `reportIssue.test.ts` reads both and fails if either is
missing one, so a new category is three edits and a migration.

### Replying, and the reader's choice

The reply columns, the admins and the functions are
`supabase/migrations/20261218_content_report_replies.sql`:

1. **The inbox** (`/you/reports/inbox`, `pages/ReportInbox.tsx`, a row of You
   for an account in `report_admins`, checked by `is_report_admin()`) lists every
   report (`admin_list_reports()`) under New, Replied, Published and All. A
   report opens its reply screen: an outcome (*Fixed*, *Not a mistake*, *Need
   more detail*, *Looking into it* — `REPORT_OUTCOMES`, held to the CHECK and to
   the email's labels by `reportReplies.test.ts`), the reply, and **Ask to
   publish**. *Send reply* calls `admin_reply_report()` and then the
   `report-reply` edge function, which emails the reader (Resend) with a link to
   the reply and a signed one-click *Keep it private* link.
2. **The reader** sees the reply under **You › Your reports** (`/you/reports`,
   `pages/YourReports.tsx`; the row says how many replies are unread, and the Fact
   Check panel's *Your reports* shows the reply too). Asked to publish, they pick
   *Publish with my name* (only with a display name), *Publish anonymously* or
   *Keep it private* (`choose_report_publication()`), and can change it until
   the sync has run.
3. **The sync** (`scripts/sync_reports.py`) takes only reports whose
   `publish_choice` is `named` or `anon`; the reply travels with the report into
   the log entry as `reply_outcome` and `reply`. A report sent before replies
   existed was consented at submit, and the migration records that as its choice.

The account identity never leaves the database: an entry is authored as
`human:<display name>` or `human:anon`. The name is the display name from
Settings, else the sign-in provider's name, and **never** anything derived from
the email; an account with neither is published anonymously. The sync
redacts emails and token-shaped strings on the way out. Nothing is published
until the reader has chosen to publish it.

## Related

- `.claude/agents/validate.md` — the VALIDATE agent that produces findings.
- `docs/validation-agent.md` — how a sweep picks targets, loads context, and
  what it is and is not allowed to change.
- `Validation Status.md` — the generated vault-level dashboard
  (`scripts/generate_validation_status.py`).
