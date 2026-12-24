---
target: questions/exam-gi-302/gi302-gifreu-2023f-q10.md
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

## [F-002] The answer showed workbook labels
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: part d, answer
- claim: The page showed an empty answer grid and '5.62: million'.
- evidence: The solutions PDF prints the two lines of working that give 5.62 million.
- source_rank: 1
- proposed_action: Use the PDF's working.
- applied: true
- fingerprint: 4bd0b65ec4bd

## [F-003] The ranges in the answer are not the case study's
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts b and e, answers
- claim: Part b uses a net range of 214.4 to 288.1 and part e a range of 283.6 to 350.6, in $ millions.
- evidence: The Actuarial Opinion Summary in the Fall 2023 case study, PDF p. 36, gives a net range of 282.2 to 349.3. Part b's comparison is then 28.9 / 67.1 = 43%, not 39%. The conclusions do not change. The answers are transcribed as published.
- source_rank: 1
- proposed_action: Add a note giving the case study's range.
- applied: false
- fingerprint: f7564872a0ac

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
- note: Replaced with the PDF's two lines.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Recomputed in code from the question's and case study's figures.
- sources_checked: Exam GI 302 curated past exam questions, p. 129, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 205-207, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F23 FREU Q10, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx; SOA GI FREU case study, Fall 2023, PDF p. 36 (Actuarial Opinion Summary), sha256:4c8ae5560534627ff2d0a22f980dcc15a2cd06e62d76644ace749726d8ef4bfb — https://www.soa.org/globalassets/assets/files/edu/2023/fall/case-study/gifreu-case-study.pdf
- note: Matches the source.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: Exam GI 302 curated past exam questions, p. 129, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 205-207, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab F23 FREU Q10, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx; SOA GI FREU case study, Fall 2023, PDF p. 36 (Actuarial Opinion Summary), sha256:4c8ae5560534627ff2d0a22f980dcc15a2cd06e62d76644ace749726d8ef4bfb — https://www.soa.org/globalassets/assets/files/edu/2023/fall/case-study/gifreu-case-study.pdf
- note: The SOA's words are kept; the note corrects them.
