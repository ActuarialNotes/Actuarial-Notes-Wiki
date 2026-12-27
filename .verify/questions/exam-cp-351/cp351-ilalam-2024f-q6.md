---
target: questions/exam-cp-351/cp351-ilalam-2024f-q6.md
created: 2026-12-23
---

## [F-001] Skipped part not explained
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: top of the question
- claim: The page had no part (a) and did not say why.
- evidence: CP 351 curated past exam questions, p.47: the SOA prints the question for this exam without part (a).
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: fdb3d3ccd360

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Another page's contents in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b, prompt and explanation
- claim: The prompt ended with the SOA's logo and "CP 351", and the answer with a table listing the next section's questions.
- evidence: CP 351 curated past exam questions, p.47, ends at "Show all work."; the logo and table are the cover of the next section (p.48, and CP 351 curated past exam solutions, pp.73-76).
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 90c1ecbbf212

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-003] The answer's figures missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, explanation
- claim: The answer said "Please see the Excel solution" and gave no figures and no link.
- evidence: CP 351 curated past exam workbook, tab ILA LAM F24 Q6(b) Solution: modified duration 9.40, convexity 120.81, change in market value -$87,986.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 16d3ffaa7d1a

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.47, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.71-72, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM F24 Q6(b) Solution, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: 9.40, 120.81 and -87,986.
