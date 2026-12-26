---
target: questions/exam-ret-101/ret101-retda-2021f-q10.md
created: 2026-12-23
---

## [F-001] Workbook table badly laid out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: minor
- status: open
- locus: part c
- claim: The figures of part (c) were a raw dump of workbook cells.
- evidence: The curated workbook lays them out as one table.
- proposed_action: Put in one table, figures unchanged.
- applied: true
- fingerprint: a9989cd2350e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Put in one table, figures unchanged.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: stem, parts, points, tables and answers compared line by line with the SOA documents; topic checked against the current syllabus; concept tags read; every calculation recomputed in code
- sources_checked: Exam RET 101 curated past exam questions, pp. 25-27, sha256:e35c9921930cc6aea8a793aec10ec74420f6798371a7971b5f0a5732264d7ed5 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-101-questions.pdf; Exam RET 101 curated past exam solutions, pp. 63-67, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf; Exam RET 101 curated past exam workbook, sha256:cab59a51516b632e564be849efcc5faeafaa471583d8ac6a2bcde37ade801716 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-excel.xlsx; SOA RET 101 syllabus, 2026-2027, sha256:d33bc465548ca0595f8f716f3bcd30ef23c54843c4ed46a6d01ba46c67d10bc6 — https://www.soa.org/globalassets/assets/files/edu/2026/ret-101/2026-2027-ret-101-syllabus.pdf
