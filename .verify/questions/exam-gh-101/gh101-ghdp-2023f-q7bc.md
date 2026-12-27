---
target: questions/exam-gh-101/gh101-ghdp-2023f-q7bc.md
created: 2026-12-23
---

## [F-001] Ten lines of the answer were pictures of text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: The first line of ten paragraphs was an image labelled "Equation", so each paragraph began mid-sentence and could not be read aloud or searched.
- evidence: Solutions PDF, pp. 117-118, prints them as text.
- source_rank: 1
- proposed_action: The words are text again.
- applied: true
- fingerprint: 421fe2231b61

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The words are text again.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:51Z/3a8d
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked all five weighted costs and relative factors; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP, Fall 2023, Q7bc, p. 89, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP, Fall 2023, Q7bc, pp. 117-118, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q14 and LO3 A14, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 0.850, 1.195, 1.050 and 1.011.
