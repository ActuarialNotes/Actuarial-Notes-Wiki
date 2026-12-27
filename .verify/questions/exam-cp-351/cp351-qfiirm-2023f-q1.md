---
target: questions/exam-cp-351/cp351-qfiirm-2023f-q1.md
created: 2026-12-23
---

## [F-001] Part a missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a
- claim: The page began at Part b, although the SOA keeps Part a for this exam. The points were 8 instead of 9.
- evidence: CP 351 curated past exam questions, p.2 lists "QFIIRM Fall 23, 1a, 1 point" and p.12 prints it; CP 351 curated past exam solutions, p.13, prints its answer.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 6b7b8e9d88bc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Two formulas missing and sentences shown as pictures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b, c, e and f
- claim: The variance formula in Part c and the risk-neutral condition in Part e were missing. Three sentences were part text, part picture, and a stray "0.00065" stood in Part c.
- evidence: CP 351 curated past exam solutions, pp.35-38; CP 351 curated past exam questions, p.29.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: ffa61778a4dc

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-003] No published answer to (iv)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, explanation
- claim: Part c (iv) asks how the new parameters change the results, and the answer stops at (iii).
- evidence: CP 351 curated past exam solutions, pp.36-37: the answer has (i) to (iii) only. Recomputed: with 0.15 and 0.75 the long-run variance is 0.00065/(1 - 0.9) = 0.0065, three times the first figure, and shocks fade more slowly.
- source_rank: 1
- proposed_action: Add a note that the SOA printed no answer to (iv), with a worked one marked as Actuarial Notes' own.
- applied: false
- fingerprint: d9fff31af233

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.12, 28-30, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.13, 35-39, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F23 Q1, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: variance 0.004269, z = -3.46121, probability 0.000269, long-run variance 0.002167, reached at t = 23.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The note answers (iv) and is marked as Actuarial Notes' own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes recomputed and read against the source; placement; the rest of the page unchanged since the last check
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.12, 28-30, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.13, 35-39, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F23 Q1, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: long-run variance 0.0065 against 0.00217; persistence 0.9 against 0.7.
