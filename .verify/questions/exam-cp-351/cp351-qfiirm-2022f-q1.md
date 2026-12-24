---
target: questions/exam-cp-351/cp351-qfiirm-2022f-q1.md
created: 2026-12-23
---

## [F-001] Symbol shown as code
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, explanation
- claim: The two "less than" signs were printed as "&lt;".
- evidence: CP 351 curated past exam solutions, p.89.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 3ed0a43746f3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Decimal points misplaced in the formula
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, explanation
- claim: EXP {-([-LN(.03085)]^2 + [-LN(.03174)]^2)^(1/2)} = 19.34%.
- evidence: As published (CP 351 curated past exam solutions, p.89). The probabilities are 30.85% and 31.74%, so the formula needs .3085 and .3174. Those give 19.34%.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a note.
- applied: false
- fingerprint: 3a71eea10b86

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.60-61, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.88-89, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM F22 Q1a to Q1c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: tau 0.71429, theta 2, 30.85%, 31.74%, 19.34% and CTE 1,017.29.
