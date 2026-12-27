---
target: questions/exam-gh-201u/gh201u-ghfv-2022s-q8.md
created: 2026-12-23
---

## [F-001] The second entry was under the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (c) and (d), questions
- claim: The December 31 entry was asked in part (d), while its answer is in part (c).
- evidence: The SOA's question PDF, p. 18, prints it as item b of part (c).
- source_rank: 1
- proposed_action: Move it back to part (c).
- applied: true
- fingerprint: f86ccbb2315e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Part (c) asks for both entries again.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/dd38
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the GH 201-U syllabus. The $1.0 million accrual and the $0.4 and $0.2 million true-ups recomputed.
- sources_checked: Exam GH 201-U curated past exam questions, pp. 62-63, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf; Exam GH 201-U curated past exam solutions, pp. 85-88, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf
- note: Matches the source.
