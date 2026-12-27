---
target: questions/exam-gi-302/gi302-gifreu-2022f-q9.md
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

## [F-002] The commentary names the wrong section for open claims
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: Examiner Report, Part (i)
- claim: The average case reserve is described as divided by Schedule P Part 5B Section 1.
- evidence: Section 1 counts claims closed with payment. Open claims are in Section 2, as the SOA's Spring 2021 Q10 and Spring 2024 Q8(v) solutions say. The sentence is transcribed as published.
- source_rank: 1
- proposed_action: Add a note that the divisor is Section 2.
- applied: false
- fingerprint: 44aaa3e73540

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Added the link.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus.
- sources_checked: Exam GI 302 curated past exam questions, p. 68, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 98-99, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F22 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: Matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note beside the answer gives the right reading.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note added since the last check: its figures recomputed and its wording read against the source of the finding it answers. The rest of the file is unchanged.
- sources_checked: Exam GI 302 curated past exam questions, p. 68, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 98-99, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F22 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: The SOA's words are kept; the note corrects them.
