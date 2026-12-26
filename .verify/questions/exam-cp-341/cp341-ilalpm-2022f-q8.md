---
target: questions/exam-cp-341/cp341-ilalpm-2022f-q8.md
created: 2026-12-23
---

## [F-001] The first heading of the answer is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part a, explanation
- claim: The first list had no name, so a reader could not tell it was about stop loss.
- evidence: CP 341 curated questions and solutions, PDF p.91: the heading is "Stop Loss".
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 1358ddc64e4c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added the heading.

## [F-002] The options table was scrambled and printed twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, table
- claim: The column headings ran into the first row, and the whole table was repeated at the head of the answer.
- evidence: CP 341 curated questions and solutions, PDF p.91-92: the columns are Option A and Option B, Maximum Retention is the first row, and the answer opens at "Part (i)".
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: a0cd44d2fe5c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Rebuilt the header and removed the copy.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.90-94, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: 11 million and 11.55 million.
