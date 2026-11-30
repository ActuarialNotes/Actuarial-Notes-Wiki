# Tagging gaps: concepts a question tests but doesn't tag

**Status:** proposed 2026-11-30. Nothing is built yet.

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
3. `verify_check.py --sync` then marks each edited question's fact check **stale** (P4: the
   verification hash covers `wiki_link:`). That's the cost of every retag, so changes go in **by
   paper**, and each paper is fact checked again as a packet (`docs/verification-plan.md`). Ready
   exams can't lose G7 this way unless a PR goes in without a re-verify plan.
4. Afterwards, run `generate_coverage_report.py` and `publication_readiness.py --check` for the
   exam. G6 coverage can only go up. G8 gets easier, since `elsewhere` requirements move into
   reach.

## 5. Phases

| Phase | Work | Output |
|---|---|---|
| 0 | `tag_gaps.py` channels A1 and A2 only, over the existing records. Tests on the five permutation questions above (all five must come out Clear for Permutation, and p-185's tag must be flagged). | Ranked candidates for 13 banks, with no edits. |
| 1 | Hand-review a sample of 50 Exam P candidates from each band to set the thresholds. | Band cut-offs and a measured precision for each band. |
| 2 | Channels B, C and D. Add a CI warning (warn only) in `content-validation.yml` for a **new** question with a Clear candidate, so the gap doesn't come back. | The detector at full strength. |
| 3 | Apply by paper: Exam P first, then FM (the most gaps), then the ready CAS exams in content-plan order, each paired with its re-verify packet. | Retagged banks, verified again. |
| 4 | Wrong-tag review, using the same files. | Over-tagged questions cleaned up. |
| 5 | Question writers: the `question-writer` skill and the converters run `tag_gaps.py --file` on their output before linting. | Gaps caught when a question is written. |

A bank with no answerability record (6C, ASTAM, ALTAM, PA, ATPA, 6U) only gets channels B, C and
D until `./check-answerable` has run on it.

## 6. Decisions for the maintainer

- **T1. A cap on tags per question.** `update_wiki_links.py` kept to three. A Clear candidate
  can make a fourth or fifth. Default: no cap, with the concept the question is *about* (its
  `topic`) first.
- **T2. Foundation pages.** Should *Probability*, *Expected Value* or *Time Value of Money* be
  tagged everywhere they're used? That would add thousands of tags and level them up on every
  answer. Default: never add a foundation page to a question that already tags a narrower one.
  A short list in the script names the foundation pages.
- **T3. Missing pages.** A requirement concept with no page (*Derangement*, *Circular
  Permutations*) goes to the concept-gap backlog, not into a tag. Default: list them in the
  report and leave writing them to the content plan.
- **T4. Re-verification order.** Retagging a ready exam stales its bank. Default: retag and
  re-verify in the same campaign, one paper at a time, never a whole bank at once.
