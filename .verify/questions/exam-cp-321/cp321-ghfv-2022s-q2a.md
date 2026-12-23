---
target: questions/exam-cp-321/cp321-ghfv-2022s-q2a.md
created: 2026-12-23
---

## [F-001] Results missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer
- claim: The answer gave no figures and only linked the workbook.
- evidence: SOA curated questions, p. 83-83; curated solutions, p. 125-126; and the workbook tabs for the question give 3,348.25 and 3,216.51. Both and their working are now on the page.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: 2d6189ab1c32

## [F-002] SOA gives the wrong reason for the shortfall
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: major
- status: open
- locus: part a, answer
- claim: The SOA says the pending factor needs to be increased.
- evidence: 2,747.27 = 60% x 4,578.79, so the 60% factor is already applied to the later payments. The amount left out is the past month's payment, 60% x 1,001.64. With it the reserve is 3,348.25. (SOA curated questions, p. 83-83; curated solutions, p. 125-126)
- source_rank: 1
- proposed_action: Add a note: the missing item is the payment for the past month.
- applied: false
- fingerprint: 128e522acbad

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
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 83-83, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 125-126, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf; SOA, Course CP 321 curated questions workbook, tabs LO3 Q9 and LO3 A9, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The SOA's words are kept and an editor's note under the answer gives the correction.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Only the editor's note is new since the full check. Its wording, place and figures were checked: 60% of 4,578.79 is 2,747.27, and 60% of 5,580.42 is 3,348.25.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 83-83, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 125-126, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf; SOA, Course CP 321 curated questions workbook, tabs LO3 Q9 and A9, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx
