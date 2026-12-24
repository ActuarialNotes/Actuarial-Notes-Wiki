---
target: questions/exam-cp-321/cp321-ghvru-2023s-q7be.md
created: 2026-12-23
---

## [F-001] Every answer sat one part too early
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: critical
- status: open
- locus: parts b to e
- claim: Each part carried the answer to the next part, and the reserve factor rows were missing.
- evidence: SOA curated questions, p. 78-79; curated solutions, p. 116-118; and the workbook tabs for the question print an answer for each of parts b to e. The parts are rebuilt from there and the question is worth 6 points.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: ba687938bc1e

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page, copied from the SOA document named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every part, point value, table and answer compared with the SOA documents; calculations recomputed in code; concept links checked against the parts; all parts are on the current course.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 78-79, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 116-118, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf; SOA, Course CP 321 curated questions workbook, tabs LO3 Q6 and LO3 A6, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx
