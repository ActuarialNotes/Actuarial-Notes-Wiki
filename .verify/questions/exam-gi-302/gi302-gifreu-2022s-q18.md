---
target: questions/exam-gi-302/gi302-gifreu-2022s-q18.md
created: 2026-12-23
---

## [F-001] The increase in deferred tax assets is subtracted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: major
- status: open
- locus: answer (vi)
- claim: The change in surplus subtracts the 3.2 increase in deferred tax assets and comes to 70.327.
- evidence: An increase in a deferred tax asset raises surplus. The Annual Statement adds the change in net deferred income tax, line 26, to reach the change in surplus. Recomputing: 71.877 + 7.9 + 3.2 - 2 - 6.5 + 4 - 1.75 = 76.727. The SOA's workbook, tab S22 Q18, makes the same subtraction. The answer is transcribed as published.
- source_rank: 1
- proposed_action: Add a note that the 3.2 is added and the change in surplus is 76.727.
- applied: false
- fingerprint: 7172e5fdff59

## [F-002] The deferred tax on unrealized gains is given as 0.21
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- severity: nit
- status: open
- locus: answer (vi)
- claim: The increase in deferred tax liability on unrealized capital gains is given as 0.21.
- evidence: 21% of 10 is 2.1, which is what the line above takes off. The figure is transcribed as published and is not used in the total.
- source_rank: 1
- proposed_action: Add a note that the amount is 2.1.
- applied: false
- fingerprint: c8920fbfe793

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:55Z/df91
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GI 302 syllabus. Recomputed in code from the question's and case study's figures.
- sources_checked: Exam GI 302 curated past exam questions, p. 62, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 92-93, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab S22 Q18, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: The transcription matches the source. An error in the SOA's own answer is open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: A note adds the 3.2 and gives 76.727. Recomputed in code.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:59Z/225f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Editor's note added since the last check: its figures recomputed and its wording read against the source of the finding it answers. The rest of the file is unchanged.
- sources_checked: Exam GI 302 curated past exam questions, p. 62, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf; Exam GI 302 curated past exam solutions, pp. 92-93, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; Exam GI 302 curated solutions workbook, tab S22 Q18, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx
- note: The SOA's words are kept; the note corrects them.
