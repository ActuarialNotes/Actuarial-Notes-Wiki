---
target: questions/exam-gi-302/gi302-gifreu-2023f-q9.md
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

## [F-002] The answer's lines were out of order
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts a and b, answers
- claim: Part a repeated the blank table and held part b's working in one cell; part b only linked to the workbook.
- evidence: Compared with the solutions PDF, which prints each line under its own label.
- source_rank: 1
- proposed_action: Put the lines back in the printed order.
- applied: true
- fingerprint: c446105059c9

## [F-003] Squared terms were broken
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c, answers (i)
- claim: The dollar signs around the squared terms fell in the wrong places, so digits and brackets showed as broken math.
- evidence: The solutions PDF prints each term squared inside one bracket.
- source_rank: 1
- proposed_action: Set the terms as printed.
- applied: true
- fingerprint: 1fb44a93c7f4

## [F-004] The regulator does act at the regulatory action level
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer, Regulatory action level row
- claim: The regulator's action is given as 'No action required'.
- evidence: The NAIC's Risk-Based Capital for Insurers Model Act, section 4B, says the commissioner shall require an RBC plan, examine or analyze the insurer as needed, and issue a corrective order. 'No action required' for the regulator fits the company action level, 150% to 200%. The table is transcribed as published.
- source_rank: 1
- proposed_action: Add a note that the commissioner must examine the insurer and issue a corrective order.
- applied: false
- fingerprint: 852a5d6ec237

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
- note: Restored the printed order.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Set the terms as printed.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Recomputed in code from the question's and case study's figures.
- sources_checked: Exam GI 302 curated past exam questions, pp. 90-91, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 128-130, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F23 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx; NAIC, Risk-Based Capital (RBC) for Insurers Model Act (MO-312, January 2012), section 4, pp. 6-7, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf
- note: The transcription matches the source. An error in the SOA's own answer is open.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: A note says what the commissioner must do under section 4B of the Model Act.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note added since the last check: its figures recomputed and its wording read against the source of the finding it answers. The rest of the file is unchanged.
- sources_checked: Exam GI 302 curated past exam questions, pp. 90-91, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 128-130, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F23 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx; NAIC, Risk-Based Capital (RBC) for Insurers Model Act (MO-312, January 2012), section 4, pp. 6-7, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf
- note: The SOA's words are kept; the note corrects them.
