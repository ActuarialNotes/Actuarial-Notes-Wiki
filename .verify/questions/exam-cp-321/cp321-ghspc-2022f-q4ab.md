---
target: questions/exam-cp-321/cp321-ghspc-2022f-q4ab.md
created: 2026-12-23
---

## [F-001] Page footer in the text
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: nit
- status: open
- locus: answer
- claim: A page footer stood in the middle of the answer.
- evidence: SOA curated questions, p. 7-9; curated solutions, p. 6-9; and the workbook tabs for the question show it is a footer. It is removed.
- source_rank: 1
- proposed_action: Copy it from the source.
- applied: true
- fingerprint: 29eb30af0cb7

## [F-002] Reversed lapse statement in the SOA answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T02:10Z/cca5
- date: 2026-12-23
- severity: minor
- status: open
- locus: part b, answer
- claim: The SOA prints "If too few policyholders do not lapse".
- evidence: The shortfall described arises when too few policyholders lapse, since more of them stay to claim. (SOA curated questions, p. 7-9; curated solutions, p. 6-9)
- source_rank: 1
- proposed_action: Add a note: read "if too few policyholders lapse".
- applied: false
- fingerprint: 981260484a56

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
- checks_run: Every part, point value, table and answer compared with the SOA documents; figures in the answer checked; concept links checked against the parts; all parts are on the current course.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 7-9, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 6-9, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf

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
- checks_run: Only the editor's note is new since the full check. Its wording, place and figures were checked: the wording follows from the answer's own reasoning on lapses.
- sources_checked: SOA, Course CP 321 Curated Past Exam Questions, p. 7-9, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf; SOA, Course CP 321 Curated Past Exam Solutions, p. 6-9, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf
