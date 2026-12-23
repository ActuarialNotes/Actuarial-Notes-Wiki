---
target: questions/exam-ret-201/ret201-retfrc-2024s-q5.md
created: 2026-12-23
---

## [F-001] The minimum on termination is also applied at retirement
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, Member B
- claim: The solution values Member B's retirement at age 55 at 561,607 and the retirement liability at 544,874.
- evidence: 561,607 is twice the accumulated contributions of 280,803. The pension itself is worth 48,666 x 70% x 15.5 = 528,026. The question gives the twice-contributions minimum for termination only. Without it at retirement, Member B's liability is 531,718, the total is about 907,335 and the normal cost is about $27,963 in place of $28,866.
- source_rank: 1
- proposed_action: Add a note that the solution applies the minimum at age-55 retirement as well, which the plan provisions do not say, and give $27,963 without it.
- applied: false
- fingerprint: 03f9f765fd18

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Both members' liabilities, salaries and normal costs rebuilt year by year in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 23-24, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 44-47, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/689c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The SOA's answer is kept as printed and an editor's note under it gives the correction. The note was checked against the SOA's solution and recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/faa3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Both members' liabilities, salaries and normal costs rebuilt year by year in code.
- sources_checked: Exam RET 201 curated past exam questions, pp. 23-24, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 44-47, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: The answer matches the source, and the editor's note is right.
