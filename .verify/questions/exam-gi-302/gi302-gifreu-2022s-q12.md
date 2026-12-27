---
target: questions/exam-gi-302/gi302-gifreu-2022s-q12.md
created: 2026-12-23
---

## [F-001] The case study link was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: question
- claim: The question relies on R-Dan's case study, and the page did not say where to find it.
- evidence: The SOA's exam PDF names the case study file for this sitting. The link was opened and returns the PDF.
- source_rank: 1
- proposed_action: Add the link to the SOA's case study.
- applied: true
- fingerprint: 5c240a8fcfe2

## [F-002] A symbol was misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: nit
- status: open
- locus: answer (iii), last line
- claim: The investment gain on insurance transactions was labelled IGP for PAL.
- evidence: The solutions PDF prints IG for PPAL.
- source_rank: 1
- proposed_action: Correct the label.
- applied: true
- fingerprint: b1d45dd1709c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added the link.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Correct the label.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Recomputed in code from the question's and case study's figures.
- sources_checked: Exam GI 302 curated past exam questions, p. 59, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 86-87, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab S22 Q12, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: Matches the source.
