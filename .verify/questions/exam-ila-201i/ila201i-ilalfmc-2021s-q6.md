---
target: questions/exam-ila-201i/ila201i-ilalfmc-2021s-q6.md
created: 2026-12-23
---

## [F-001] "Show all work" was on the wrong part and a table row was lost
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts a and b
- claim: "Show all work" belongs to part (a) but was printed under part (b), and the last row of the answer was a line of text.
- evidence: SOA questions PDF p.29 and solutions PDF p.56-57. Both corrected.
- source_rank: 1
- proposed_action: Copied from the source.
- applied: true
- fingerprint: c495cc88f1a9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:37Z/d705
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Wording, tables, parts, point values and answers compared with the SOA documents by script and the differences read; all three CSM schedules and the difference in profit were recalculated in code and agree to within 0.01; each concept used for Exam ILA-101 looked up on its exam page.
- sources_checked: ILA 201I Questions, Spring 2021 LFMC Question 6, p.28-29, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf; ILA201I Solutions, Spring 2021 LFMC Question 6, p.55-57, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf
