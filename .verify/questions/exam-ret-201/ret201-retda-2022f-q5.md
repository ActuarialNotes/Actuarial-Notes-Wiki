---
target: questions/exam-ret-201/ret201-retda-2022f-q5.md
created: 2026-12-23
---

## [F-001] The cash flows and spot rates were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b
- claim: The question said the cash flows were in the spreadsheet and did not give them, and the last two discount rates in the answer had lost their labels.
- evidence: The workbook, tab DAC-Fall22-Q5, lists fifteen cash flows and spot rates. Tab DAC-Fall22-Q5Ans gives 1.64% for the spot rate approach's interest cost.
- source_rank: 1
- proposed_action: Copy the table into the question and label the two rates.
- applied: true
- fingerprint: 8a3f1d2dcb39

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:53Z/5384
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Both obligations, both interest costs and the rates recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, p. 80, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 144-145, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Exam RET 201 curated past exam workbook, tabs DAC-Fall22-Q5 and DAC-Fall22-Q5Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx
- note: Matches the source.
