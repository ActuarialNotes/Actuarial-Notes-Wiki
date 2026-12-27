---
target: questions/exam-cp-351/cp351-qfiirm-2021s-q2.md
created: 2026-12-23
---

## [F-001] Prompts and tables shown as pictures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, prompts
- claim: The loss table was split, its heading and first three months in a picture and the rest in text. Four sentences were partly pictures.
- evidence: CP 351 curated past exam questions, pp.54-56.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: fd16f623839b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Table's rows merged into its header
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, explanations
- claim: The loss distribution's first two rows were in the heading row, and a sentence about ranks was cut off in a picture.
- evidence: CP 351 curated past exam solutions, pp.81-82.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 007c8831ce81

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-002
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
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.54-56, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.80-82, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf; CP 351 curated past exam workbook, tab QFI IRM S21 Q2b; QFI IRM S21 Q2c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx
- note: Recomputed from the nine months: 0.398, 0.850, 0.722, concordance 8; CTE 137 million; smallest tau 0.41709.
