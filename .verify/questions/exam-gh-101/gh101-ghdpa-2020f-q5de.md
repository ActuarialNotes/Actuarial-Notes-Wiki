---
target: questions/exam-gh-101/gh101-ghdpa-2020f-q5de.md
created: 2026-12-23
---

## [F-001] Table titles were part of the column headings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Opening tables
- claim: "Exhibit 2 - Manual Claim Costs PMPM (Q1 2020) Plan" and "Exhibit 3 - Calendar Year Trend Factors Calendar Year" headed the first columns.
- evidence: Questions PDF, p. 92.
- source_rank: 1
- proposed_action: Each title is above its table.
- applied: true
- fingerprint: 0fed57f82e05

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Each title is above its table.

## [F-002] Two steps of the calculation ran together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d, answer
- claim: "= Incurred Claims (12,700) Incurred Claims (12,700) x 2019 Trend" was one line.
- evidence: Solutions PDF, p. 123.
- source_rank: 1
- proposed_action: Each step has its own line.
- applied: true
- fingerprint: bd38cd049dc4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Each step has its own line.

## [F-003] The 2019 pooled premium used in the answer is not the one in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, answer, second line
- claim: The answer uses 27.62 PMPM.
- evidence: The table "Additional information" gives 30.25 for 2019 (questions PDF, p. 93). 27.62 is 1,451 / (4,378 x 12), from the experience table. The final premium is 375.37 either way, because the 2019 experience rate cancels.
- source_rank: 1
- proposed_action: Add a note.
- applied: false
- fingerprint: 4fc97b5c331c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:57Z/65f7
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked the loss ratio, the 15.1% and the 375.37, with both values of the pooled premium; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP-A, Fall 2020, Q5de, pp. 92-93, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP-A, Fall 2020, Q5de, pp. 123-124, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q17 and LO3 A17, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 97.3%, 15.1% and 375.37. 1 point in the SOA's own text is noted as open.
