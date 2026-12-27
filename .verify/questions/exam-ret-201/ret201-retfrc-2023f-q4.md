---
target: questions/exam-ret-201/ret201-retfrc-2023f-q4.md
created: 2026-12-23
---

## [F-001] 30,377 should read 130,377
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, Method 1
- claim: The working prints 122,264.5 = 30,377 - 1/2 x 16,225.
- evidence: The market value is 130,377, and 130,377 less half of 16,225 is 122,264.5.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 9f08450a29fe

## [F-002] Method 1 smooths realized gains, not unrealized
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, influence on investment decisions
- claim: The table says Method 1 smooths unrealized gains and losses only.
- evidence: The question defines Method 1 as linear recognition of realized gains and losses over 2 years, and the first row of the same table says unrealized gains and losses are not being smoothed.
- source_rank: 1
- proposed_action: Add a note that Method 1 smooths realized gains and losses only.
- applied: false
- fingerprint: eb960a6f2242

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. The asset roll-forward and both smoothed values recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 21-22, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 41-43, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: Matches the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/689c
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The SOA's answer is kept as printed and an editor's note under it gives the correction. The note was checked against the question and the SOA's solution.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/faa3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. The asset roll-forward and both smoothed values recomputed in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 21-22, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 41-43, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: The answer matches the source, and the editor's note is right.
