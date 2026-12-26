---
target: questions/exam-cp-341/cp341-ilalpm-2021s-q6.md
created: 2026-12-23
---

## [F-001] The policy assumptions table was scrambled
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem, tables
- claim: Four rows were one: "Plan of Insurance Face Amount Amount Reinsured Premium Rate per 1000 | Whole Life 500,000 250,000 15". The other rows were separate pieces.
- evidence: CP 341 curated questions and solutions, PDF p.61-62: one table with a row for each item.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 9a0322b4cc99

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Rebuilt the tables from the page.

## [F-002] Column headings of the answer tables were wrong
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a and b, explanation
- claim: In part b the second column of the funds withheld figures was headed "Modified Coins XYZ Re", and in part a the headings held a row label.
- evidence: CP 341 curated questions and solutions, PDF p.64-67: two columns under each year in part a, and two under each arrangement in part b.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 789aa61e83a4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Rebuilt the headings and joined tables cut by a page break. Every figure recomputed and agrees.

## [F-003] Part c relies on treaty terms the question does not give
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, stem and explanation
- claim: The answer critiques terms of the treaty that the question never lists.
- evidence: The curated PDF, p.61-68, prints the terms only in the answer. A reader cannot attempt the part without them.
- source_rank: 1
- proposed_action: Move the terms into the prompt, or note that they appear in the answer.
- applied: false
- fingerprint: 66e1696c60d6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.61-68, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: every line of the income statements and balance sheets. Open notes are on the SOA's own document.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The five treaty terms are now listed in the prompt of part c, in the SOA's words, above the answer.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:24Z/efb5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's note: figures recomputed, compared with the SOA's solution, and its place on the page; the rest as in the earlier check
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.61-68, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: The five terms match the headings of the answer word for word.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each rejoined sentence compared with the SOA's PDF
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.61-68, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Only blank lines changed since the last check. Each rejoined sentence is one sentence in the SOA's PDF.
