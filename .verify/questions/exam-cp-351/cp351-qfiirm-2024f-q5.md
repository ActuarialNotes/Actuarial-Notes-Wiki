---
target: questions/exam-cp-351/cp351-qfiirm-2024f-q5.md
created: 2026-12-23
---

## [F-001] The BIC figures use a base-10 logarithm
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, explanation
- claim: Daily BIC: ILN 1,332, GARCH(1,1) 1,604, RSLN 1,571.
- evidence: As published (CP 351 curated past exam solutions, p.49; the workbook's solution tab agrees within 1). The formula ll - (k log(n))/2 takes the natural logarithm. With n = 500 that gives daily 1,328.8, 1,596.6 and 1,560.4, and monthly 588.8, 598.6 and 600.4. The published figures come from log10(500) = 2.699. The recommended models don't change.
- source_rank: 1
- proposed_action: Keep the SOA's figures and add a note with the natural-logarithm ones.
- applied: false
- fingerprint: 9f7c7d434d61

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.35, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.47-50, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F24 Q5; QFI IRM F24 Q5 (Solution), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: AIC recomputes. BIC recomputes only with a base-10 logarithm, which has an open issue; the recommendations are the same either way.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The note gives the figures on the natural logarithm.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes recomputed and read against the source; placement; the rest of the page unchanged since the last check
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.35, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.47-50, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F24 Q5; QFI IRM F24 Q5 (Solution), sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: daily 1,328.8, 1,596.6 and 1,560.4; monthly 588.8, 598.6 and 600.4. The rankings hold.
