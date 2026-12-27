---
target: questions/exam-cp-351/cp351-ilalam-2021s-q2.md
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
- evidence: CP 351 curated past exam questions, p.38: the SOA prints the question for this exam without part (a).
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

## [F-002] Table's first rows merged into its header
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, prompt
- claim: The headings read "Rate 10-year 20-year" and "Change +0.05 +0.1".
- evidence: CP 351 curated past exam questions, p.39: a row each for 10-year, 20-year and 30-year.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 5065ed0a715f

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-003] Swap 2's duration written as 15
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, explanation
- claim: Change to swap 2 = 100*15*(-0.5%) = -5.
- evidence: As published (CP 351 curated past exam solutions, p.54). Swap 2's duration is -10: -100 x (-10) x (-0.5%) = -5. The result is right.
- source_rank: 1
- proposed_action: Keep the SOA's words and add a note.
- applied: false
- fingerprint: 9d424c8343da

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.38-39, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.54-55, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab ILA LAM S21 Q2b; ILA LAM S21 Q2c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed: -10, 133.33 of Swap 1, 0.583 and -0.25, 350 and -150.
