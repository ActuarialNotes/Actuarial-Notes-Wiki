# Tagging gaps: concepts a question tests but doesn't tag

**Status:** Phases 0 and 1 done 2026-11-30 (`scripts/tag_gaps.py`, reports in `.tag-gaps/`,
results in §7 and §8). Decisions T1 to T4 settled the same day (§6). Nothing has been applied to a
question yet.

## 1. The problem

A question's `wiki_link:` is how the app knows which concepts it tests. The tag decides which
questions a concept's **Practice** draws, which concepts a right answer levels up, coverage in
`Concepts Without Review Questions.md`, G6 in `publication_readiness.py`, Concept Craft's
question weight, and which pages the answerability check counts as "in reach". A missing tag
hides a question from its concept. A tag that doesn't belong levels up a concept the reader
never used.

Here is the case that found the problem. Only one of Exam P's 728 questions is tagged
`Concepts/Permutation`, and that one is p-185, whose solution is $\binom{7}{4}\times 4$, a
combination. Meanwhile p-424 (${}_4P_2$), p-389 and p-193 (derangements over $4!$) and p-549
(circular seatings, $5!$) are tagged only `Combinatorics`. Nothing ever measured the tags
against what the solutions actually do. `update_wiki_links.py` and `tag_missing_concepts.py`
filled in tags from topics and subtopics, never from the solution.

The fix has to cover both directions: **missing tags** (the main job) and **wrong tags** (like
p-185).

## 2. What we already have

The **answerability records** (`simulations/answerability/<bank>.json`, 13 banks, about 3,100
served questions) already break each question's official solution into the requirements it
uses. Each requirement has a free-text `concept` and a `status`. Each `places` entry is a quote
that code has confirmed is on the named page:

| status | meaning for tagging |
|---|---|
| `tagged` | taught on a page the question tags. No gap. |
| `linked` / `syllabus` | taught on a page one link away, or on the exam's syllabus. **Candidate tag.** |
| `elsewhere` | taught on a page the question neither tags nor reaches. **Strong candidate tag.** |
| `missing` | no page quoted. The `concept` name may still name a page that exists (p-549's "Circular Permutations" → `Permutation`). **Candidate tag via its name.** |

Counted against today's tags, the records name **3,974 untagged (question, page) pairs over
1,732 questions**. Exam P has 1,355 of them (523 questions) and FM has 788. Many are passing
mentions, such as a quote about independence on a question that only multiplies two
probabilities, so these candidates have to be scored before anyone acts on them. Even so, the
records cost nothing to use, and they cover every bank that matters.

Other pieces already in the repo:

- `vault_links.canonical_page` plus `scripts/concept_aliases.json`: resolves a free-text
  concept name to a `Concepts/` page.
- `lib/conceptMentions.ts` and `conceptGraph.pageMentions`: find concept names written out in
  text, longest name first, never inside math or a link, and discounted by how common the name
  is.
- `scripts/answerability_lib.py`: reach rules and the record reader (stdlib).

## 3. The detector: `scripts/tag_gaps.py` (stdlib, read-only)

Run per bank, it writes `tag-gaps/<bank>.json` and a markdown report ranked by score. It never
edits a question. For every served question, it gathers evidence for each untagged concept page
from these channels:

1. **Requirement concept (A1).** The record's `concept` name, resolved by `canonical_page`. When
   the solution names it as a step, that's the strongest signal there is.
2. **Quoted place (A2).** A page quoted for a `linked`, `syllabus` or `elsewhere` requirement.
   It's weighted by how many of the question's requirements quote that page and by the page's
   share of quotes across the bank (a page quoted for everything, like *Probability*, gets
   discounted the way Concept Craft discounts a common name).
3. **Text mention (B).** The concept's name or an alias written out in the stem, the
   explanation or the examiner's report (`pageMentions` logic, ported or shared). It scores
   higher in the explanation than in the stem.
4. **Notation signature (C).** A small authored table of formula fingerprints for concepts with
   distinctive notation: ${}_nP_k$ / `P(n,k)` / $n!$ as a count → Permutation, $D_n$ /
   "derangement" → Derangement (if a page exists), $\binom{n}{k}$ → Combination, $\ddot a$ →
   Annuity-due, and so on. It starts with Exam P and FM, the two banks with the most gaps, and
   each row is tested against a few known questions.
5. **Hierarchy (D).** A question tagged with a broad page (*Combinatorics*, *Discrete Univariate
   Distributions*) where a narrower page that the broad page links to has evidence from another
   channel. On its own this is never a candidate; it only raises the confidence of one.

Each candidate (question, page) gets a score and a **band**:

- **Clear**: A1, or A2 together with B or C. The record and the text agree.
- **Likely**: any single strong channel (A1 alone, C alone, A2 above a threshold).
- **Weak**: B alone, or A2 for a commonly quoted page. Reported, never applied.

For **wrong tags**, the same script flags a tag that no requirement quotes, that the text never
mentions, and that has no signature match (p-185's `Permutation`). Those flags are only ever
reviewed by a person, never applied automatically.

The script also checks each record entry's `input_hash` against the question body and skips a
stale entry with a note. Tags live in the frontmatter, so retagging doesn't make a record stale.

## 4. Review and applying

Every change follows the vault's rule that a model judges and code checks:

1. **Clear** candidates go into a review file, one row per change, showing the question, the
   page, and the evidence that triggered it (the requirement's statement, the quote, the
   matched text). A person ticks rows. For the larger banks, a model pass may make the first cut
   on **Likely** rows. It sees the question, its solution and the candidate page's definition,
   and it must return a quote from the solution that uses the concept. Code checks that the
   quote is really in the file, just like `answerability.py` does.
2. `tag_gaps.py apply <review file>` adds the approved `wiki_link` entries (`Concepts/` path,
   spaces written `+`, order kept) by editing that one frontmatter list in place, the same way
   `standardize_questions.py --objectives` does. It never round-trips the YAML.
3. **A retag keeps the question's fact check** (decision T4). Today `verify_check.py --sync`
   would mark the edited question **stale**, because the verification hash covers `wiki_link:`
   (P4). A retag changes no word the source was checked against, so re-reading the source proves
   nothing new. What needs checking is the tag, and that check is internal: the solution uses the
   concept, and the concept page teaches it. Phase 3 therefore starts with a `verify_record.py
   retag` command. It refuses unless the only change since the last recorded hash is to
   `wiki_link:`. It appends a log entry naming each tag added or removed and its evidence (the
   requirement and the quote, checked on the page in code), then records the new hash and keeps
   the status. `docs/verification.md` gains the rule beside P4, and `verify_check.py` accepts a
   hash change that a retag entry covers.
4. Afterwards, run `generate_coverage_report.py` and `publication_readiness.py --check` for the
   exam. G6 coverage can only go up. G8 gets easier, since `elsewhere` requirements move into
   reach.

## 5. Phases

| Phase | Work | Output |
|---|---|---|
| 0 ✅ | `tag_gaps.py` channels A1 and A2 only, over the existing records. Tests on the permutation questions (`scripts/test_tag_gaps.py`). | Ranked candidates for 13 banks, with no edits (§7). |
| 1 ✅ | A blind review of 200 Exam P rows, 50 from each band and 50 unsupported tags (`tag_gaps.py sample` / `score`). | The bands redrawn as propose / general / weak (§8). |
| 2 | Channels B, C and D. Add a CI warning (warn only) in `content-validation.yml` for a **new** question with a Clear candidate, so the gap doesn't come back. | The detector at full strength. |
| 3 | `verify_record.py retag` (§4, step 3), then `tag_gaps.py apply`. Apply by paper: Exam P first, then FM (the most gaps), then the ready CAS exams in content-plan order. | Retagged banks that keep their fact checks. |
| 4 | Wrong-tag review, using the same files. | Over-tagged questions cleaned up. |
| 5 | Question writers: the `question-writer` skill and the converters run `tag_gaps.py --file` on their output before linting. | Gaps caught when a question is written. |

A bank with no answerability record (6C, ASTAM, ALTAM, PA, ATPA, 6U) only gets channels B, C and
D until `./check-answerable` has run on it.

## 6. Decisions (settled 2026-11-30)

- **T1. No cap** on tags per question. The concept the question is *about* (its `topic`) stays
  first.
- **T2. Broad pages are not tagged everywhere they're used.** A question gets *Probability* or
  *Random Variable* only when it is specifically about that page, and a person decides that.
  The broad pages are a short authored list, `scripts/tag_gaps_broad.json`, and the detector never
  proposes one. (Phase 0 first tried "evidence on more than 10% of a bank's questions", but that
  flagged *Exponential Distribution*, *Annuity Immediate* and *Loss Development*, which are
  specific concepts that are simply tested often. The report still lists the frequent pages, as
  candidates for the list.)
- **T3. Both.** A concept with no page is tagged with its nearest existing page (*Circular
  Permutations* → *Permutation*) and put on the concept-gap list. Once its page is written, the
  questions are retagged to it.
- **T4. A retag doesn't send the question back to its source.** Only the tag changed, so the
  fact check carries over, with the tag's own evidence recorded in the log (§4, step 3). This
  changes VERIFY's P4 for this one case and has to be built before anything is applied.

## 7. Phase 0 results (2026-11-30)

`python3 scripts/tag_gaps.py report --all` over the 13 recorded banks (about 3,000 questions,
about 15 seconds). These are Phase 0's bands; §8 redraws them, and a fresh run prints the new
ones:

| Exam | Questions | Clear (questions) | Likely | Weak | Broad | Unsupported tags | No page |
|---|---|---|---|---|---|---|---|
| P | 719 | 353 (279) | 188 | 949 | 632 | 491 | 247 |
| FM | 460 | 382 (280) | 178 | 739 | 98 | 1,187 | 194 |
| FAM | 274 | 44 (38) | 120 | 400 | 84 | 341 | 278 |
| SRM | 77 | 1 (1) | 16 | 16 | 0 | 142 | 70 |
| MAS-I | 281 | 67 (62) | 44 | 312 | 50 | 271 | 310 |
| MAS-II | 124 | 0 | 0 | 20 | 1 | 410 | 12 |
| DISC-DA | 70 | 10 (8) | 31 | 43 | 1 | 41 | 148 |
| DISC-RM | 144 | 27 (21) | 47 | 113 | 19 | 80 | 243 |
| DISC-IA | 221 | 23 (22) | 30 | 179 | 4 | 164 | 422 |
| 5 | 339 | 84 (73) | 196 | 432 | 30 | 1,022 | 636 |
| 7 | 121 | 13 (13) | 40 | 157 | 13 | 254 | 255 |
| 8 | 136 | 31 (29) | 75 | 182 | 8 | 256 | 293 |
| 9 | 100 | 15 (14) | 28 | 150 | 24 | 182 | 220 |

What the numbers say:

- **The permutation case is found.** p-424 and p-389 come out Clear for *Permutation*, p-193 and
  p-549 Likely, and p-185's *Permutation* tag is unsupported.
- **Clear reads as right.** In a sample of 30 Clear rows from P, FM and Exam 5, every one was a
  concept the solution uses as a step (*Mixture Distribution*, *Macaulay Duration*, *Loss
  Elimination Ratio*). Likely was close behind. Phase 1 measures this properly.
- **Unsupported is noisy without the text channel.** A requirement names *Bond Pricing* where
  the tag is *Coupon Rate*, and both are right. Phase 0 can't tell them apart, so these rows are
  for review only, and Phase 2's text and hierarchy channels should cut them down.
- **MAS-II has almost nothing** because its record was imported from a report and most of its
  requirements carry no `concept` name. It needs a fresh `./check-answerable` run before this
  works there.
- **"No page" is long and raw.** Many names are steps rather than concepts ("Bond Pricing (Premium
  /Discount)"). Before anything goes to `find_concept_gaps.py`, the list needs merging against
  existing pages and aliases.
- Exams 5, 7 and 9 have 22 questions skipped because their text changed after their
  answerability check.

## 8. Phase 1 results (2026-11-30)

**How it was run.** `tag_gaps.py sample --exam P --per-band 50` drew 50 rows each from Clear,
Likely and Weak, plus 50 unsupported existing tags, shuffled together. Each row showed only a
question and a page. Four reviewer agents, 50 rows each, read the question, its solution and the
concept page, and answered one question: does answering it require what the page teaches, as a
step of its own (*yes*), only in passing (*partial*), or not at all (*no*)? They couldn't see the
band or the evidence. The verdicts are in `.tag-gaps/review/exam-p.json`, and `tag_gaps.py score`
reads them back. The reviewers were models, not a person, so the precision figures below are a
model's judgment.

| Band then | n | yes | partial | no |
|---|---|---|---|---|
| Clear | 50 | 34 | 16 | 0 |
| Likely | 50 | 33 | 17 | 0 |
| Weak | 50 | 15 | 17 | 18 |
| Unsupported (existing tags) | 50 | 29 | 18 | 3 |

What it showed:

1. **Clear and Likely are the same band.** They scored alike and neither was ever wrong. The
   evidence counts that separated them don't predict anything, so they are merged as **propose**.
2. **The misses are about how general a page is, not how strong the evidence is.** The partials
   gathered on tools most questions use in passing: *Expected Value*, *Standard Deviation*,
   *Conditional Probability*, *Independent Events*, *Independent Random Variables*, *Mutually
   Exclusive Events*. Those pages are now a `general` list in `scripts/tag_gaps_broad.json`, and a
   candidate on them is its own band, **general**, for a person to decide (decision T2). Of the
   100 Clear and Likely rows, the 72 now in *propose* were 57 yes and 15 partial; the 28 now in
   *general* were 10 yes and 18 partial. That list was read off this same sample, so the 79% is
   optimistic until another sample confirms it.
3. **Weak stays unapplied.** It had 18 of 50 wrong.
4. **The unsupported list is not a removal list.** 47 of 50 flagged tags were right or close; the
   3 wrong (p-171 *Covariance*, p-515 *Limited Expected Value*, p-183 *Set Function*) can't be told
   apart from the rest without the text channel. What the reviewers did mark were existing tags on
   umbrella pages (*Discrete Univariate Distributions*, *Continuous Univariate Distributions*),
   which are now on the broad list. The report lists every existing tag on a broad page as the
   wrong-tag review's starting point: 219 on Exam P.

After the change, `report --all` proposes 1,909 tags on 1,328 questions across the 13 banks (418
on 331 Exam P questions).

**Limits.** The general list was read off Exam P alone. Other exams have their own general pages
(FM's general band is empty, which surely means its list is missing, not that it has none), so each
bank needs a small sample before its proposals are applied. 50 propose rows and 50 general rows
should be enough.

**What this changes in the plan.** Phase 2's text and notation channels were for finding more
candidates and for sharpening the bands. The bands are already good where it matters, so Phase 2
now matters mostly for wrong tags. The next step is Phase 3's first half: `verify_record.py retag`
(decision T4), then applying Exam P's propose band once a person has skimmed it.

