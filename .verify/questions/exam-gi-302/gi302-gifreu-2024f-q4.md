---
target: questions/exam-gi-302/gi302-gifreu-2024f-q4.md
created: 2026-12-23
---

## [F-001] The answer's lines were out of order
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts a and b, answers
- claim: The last line of part a's answer was printed under part b, and part b's question was repeated in its answer.
- evidence: Compared with the solutions PDF, which prints each line under its own label.
- source_rank: 1
- proposed_action: Put the lines back in the printed order.
- applied: true
- fingerprint: af2ae26231f4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Restored the printed order.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus.
- sources_checked: Exam GI 302 curated past exam questions, p. 102, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 154-155, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf
- note: Matches the source.
