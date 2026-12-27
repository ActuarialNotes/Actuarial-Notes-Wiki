---
target: questions/exam-cp-341/cp341-ilalpm-2023s-q6.md
created: 2026-12-23
---

## [F-001] The reinsurance reports were broken up
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, explanation
- claim: Rows of the year 1 and year 2 reports were cut in two, so a row read "% | 80" and others stood outside the table.
- evidence: CP 341 curated questions and solutions, PDF p.54-56: each report is one table.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: b9e1164e43ff

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Rebuilt the tables from the page. Figures recomputed and agree: 37.2, 42.32 and 103.32.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:08Z/9fa7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: text comparison with the publisher's question and solution documents both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.52-56, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Recomputed and agreed: 37.2, 42.32 and 103.32.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each rejoined sentence compared with the SOA's PDF
- sources_checked: Exam CP 341 curated past exam questions and solutions, p.52-56, sha256:63142c2f1fd6b6a54b0e0220dc587de5f0cd284dfbf58fadc123b1d8e13bbbde — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-341-questions-solutions.pdf
- note: Only blank lines changed since the last check. Each rejoined sentence is one sentence in the SOA's PDF.
