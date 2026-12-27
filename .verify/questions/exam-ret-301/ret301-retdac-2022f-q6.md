---
target: questions/exam-ret-301/ret301-retdac-2022f-q6.md
created: 2026-12-23
---

## [F-001] Row labels were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: major
- status: open
- locus: Parts a, b and c
- claim: The table in part b had no row labels, and part b's scenario was repeated in part a's answer.
- evidence: The figures are in the SOA's workbook, tab DAC-Fall22-Q6Ans.
- source_rank: 1
- proposed_action: Restore the labels and delete the repeat.
- applied: true
- fingerprint: 4fc87de1ef87

## [F-002] Tax on letter of credit fees has changed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:19Z/42c9
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c
- claim: Fees for a letter of credit bear the 50% refundable tax.
- evidence: Since March 28, 2023, Income Tax Act 207.5(1) leaves these fees out of the tax, as excluded contributions, where the plan supplements a registered pension plan. The answer was right at its sitting.
- source_rank: 1
- proposed_action: Add a note giving the current rule.
- applied: false
- fingerprint: dd3126a180ba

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
- sources_checked: Exam RET 301 curated past exam questions, pp. 105-106, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 165-168, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tabs DAC-Fall22-Q6, DAC-Fall22-Q6Ans, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx; Income Tax Act (Canada), s. 207.5(1), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml
- note: Matches the SOA's files after the correction above. Points about the SOA's own answer are listed above.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The editor's note states the rule now in the Income Tax Act, s. 207.5(1).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:33Z/38a5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs in the earlier pass; changed text read again. Calculations: a script recomputed 15 figures from the question's own data and compared each with the SOA's. All agree apart from rounding.
- sources_checked: Exam RET 301 curated past exam questions, pp. 105-106, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf; Exam RET 301 curated past exam solutions, pp. 165-168, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf; Exam RET 301 curated past exam workbook, tabs DAC-Fall22-Q6, DAC-Fall22-Q6Ans, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx; Income Tax Act (Canada), s. 207.5(1), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml
- note: Correction to the previous pass: it said the calculations had all been worked again in code, but the code then covered only some of the figures. The script run for this pass covers the calculations, except where the checks say otherwise.
