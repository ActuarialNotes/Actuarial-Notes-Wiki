---
target: questions/exam-gi-302/gi302-gifreu-2021s-q6.md
created: 2026-12-23
---

## [F-001] Two paragraphs were joined to a bullet
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: nit
- status: open
- locus: part a, answer
- claim: The board's letter to the DOI ran on from the third bullet.
- evidence: The solutions PDF starts a new paragraph after the bullets.
- source_rank: 1
- proposed_action: Split the paragraph.
- applied: true
- fingerprint: 474841e60920

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Split the paragraph.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus.
- sources_checked: Exam GI 302 curated past exam questions, p. 113, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, p. 176, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf
- note: Matches the source.
