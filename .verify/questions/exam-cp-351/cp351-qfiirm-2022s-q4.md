---
target: questions/exam-cp-351/cp351-qfiirm-2022s-q4.md
created: 2026-12-23
---

## [F-001] Table row cut in two
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a, explanation
- claim: The last row for Organization B stopped at "should" and its ending stood below the table.
- evidence: CP 351 curated past exam solutions, pp.9-10: one row, split by the page break.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 75d0c8f4321c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page to match the SOA's document.

## [F-002] Headings lost
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- severity: nit
- status: open
- locus: Parts b and c, explanations
- claim: Part b's answer had no "Organization A:" heading, and in Part c "Org B" was run on to the point about Org A.
- evidence: CP 351 curated past exam solutions, pp.10 and 12.
- source_rank: 1
- proposed_action: Match the published page.
- applied: true
- fingerprint: 3d2d3c496c7a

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
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.9-11, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.9-12, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf
- note: No figures to recompute; the text matches the SOA's.
