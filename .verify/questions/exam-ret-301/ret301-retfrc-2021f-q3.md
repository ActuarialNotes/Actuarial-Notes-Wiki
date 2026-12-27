---
target: questions/exam-ret-301/ret301-retfrc-2021f-q3.md
created: 2026-12-23
---

## [F-001] Table cells were run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem; parts a, b, c, e and f
- claim: Labels, member projections and results were merged or shifted between columns.
- evidence: The SOA's solutions PDF prints them in separate rows and columns.
- source_rank: 1
- proposed_action: Copy the table again with its own rows and columns.
- applied: true
- fingerprint: eee8a7d6e47b

## [F-002] End date is misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part e, prior amortization table, first row
- claim: The $1,583 payment ends on 12/31/2022.
- evidence: Its present value of 18,515 covers twelve months from January 1, 2021, so it ends on 12/31/2021.
- source_rank: 1
- proposed_action: None needed.
- applied: false
- fingerprint: 754ef680b809

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied again from the SOA's file and read back against it.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 301 syllabus. Calculations worked again in code where the answer has any.
- sources_checked: Exam RET 301 curated past exam questions, pp. 93-97, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 143-150, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tab FRC-Fall21-Q3, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx
- note: Matches the SOA's files after the correction above. Points about the SOA's own answer are listed above.

## [F-003] Present value ignores the one year delay
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, prior amortization schedules, second going concern row
- claim: The solvency present value of the new going concern payments is 53,290.
- evidence: Solutions p. 149. The payments start on January 1, 2022. The SOA's figure is 60 payments of 939 valued at 2.2% as if they started on January 1, 2021. Starting a year later, they are worth about 52,130, so the solvency payment of 274,825 would rise by about 1,160.
- source_rank: 1
- proposed_action: Add an editor's note.
- applied: false
- fingerprint: 00fe98fe6f6f

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs in the earlier pass; changed text read again. Calculations: a script recomputed 786 figures from the question's own data and compared each with the SOA's. In part e, the 939 a month was reproduced to within 1 and the present value of 53,290 only by starting the payments at once (see the finding). The present values use a monthly rate of one twelfth of the annual rate.
- sources_checked: Exam RET 301 curated past exam questions, pp. 93-97, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 143-150, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tab FRC-Fall21-Q3, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx
- note: Correction to the previous pass: it said the calculations had all been worked again in code, but the code then covered only some of the figures. The script run for this pass covers the calculations, except where the checks say otherwise.
