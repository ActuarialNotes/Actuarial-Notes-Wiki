---
target: questions/exam-gh-101/gh101-ghdp-2022f-q9cf.md
created: 2026-12-23
---

## [F-001] Lists were printed as tables or without their heading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:49Z/cbf6
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, answer; part e, question
- claim: The claims by employee were tables with a letter o in each row, and "Items from Role of the Actuary in Self-Insurance" was a bullet among the items it heads.
- evidence: Questions PDF, p. 79, prints sub-bullets. The heading is a bullet in the solutions PDF, p. 101, too, where it plainly introduces what follows.
- source_rank: 1
- proposed_action: They are lists again.
- applied: true
- fingerprint: 328fa5f6fae1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:49Z/cbf6
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: They are lists again.

## [F-002] A figure in the working is misprinted
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:49Z/cbf6
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part e, answer (ii)
- claim: "60,000/2,160 = $27.28", used again in the next line.
- evidence: 60,000/2,160 is 27.78, and only 27.78 gives the printed 327.23. The answer of 451.25 stands. Printed as the SOA has it (solutions PDF, p. 102).
- source_rank: 1
- proposed_action: Add a note that 27.28 should read 27.78.
- applied: false
- fingerprint: 54c62b4cdd66

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:49Z/cbf6
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; reworked 453.13, 27.78, 327.23 and 451.26; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 101 curated past questions, GHDP, Fall 2022, Q9cf, pp. 78-79, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP, Fall 2022, Q9cf, pp. 101-103, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q9 and LO3 A9, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: Recomputed and agreed: 453.13 and 451.26, a cent above the SOA's rounding. 1 point in the SOA's own text is noted as open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: An editor's note under the working gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:03Z/b6d6
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: only the editor's notes changed since the last check; each note's placement and wording read against the working it corrects; reworked the $27.78, the $327.23 and the $451.25 in part e
- sources_checked: SOA Exam GH 101 curated past questions, GHDP, Fall 2022, Q9cf, pp. 78-79, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf; SOA Exam GH 101 curated past solutions, GHDP, Fall 2022, Q9cf, pp. 101-103, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf; SOA Exam GH 101 curated workbook, tabs LO3 Q9 and LO3 A9, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx
- note: The editor's note is right and sits under the working it corrects.
