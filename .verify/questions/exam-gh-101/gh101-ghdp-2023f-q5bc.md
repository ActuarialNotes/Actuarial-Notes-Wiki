---
target: questions/exam-gh-101/gh101-ghdp-2023f-q5bc.md
created: 2026-12-23
---

## [F-001] The discount rows were lost in the table heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- severity: major
- status: open
- locus: Question, first table
- claim: "Contracted Discounts", "Brands", "Generics" and the four discounts were all in the heading row, so the table could not be read.
- evidence: Questions PDF, p. 45: Contracted Discounts, Brands AWP - 14% then AWP - 15%, Generics AWP - 70% then AWP - 73%.
- source_rank: 1
- proposed_action: The discounts are rows of the table, and the totals of the answer are a table.
- applied: true
- fingerprint: 69b1d6179464

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The discounts are rows of the table, and the totals of the answer are a table.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked every line for brands and generics; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP, Fall 2023, Q5bc, pp. 45-46, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP, Fall 2023, Q5bc, pp. 59-61, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO2 Q15 and LO2 A15, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: a rise of 392,001, or 1.2%.
