---
target: questions/exam-cp-351/cp351-ilalam-2024s-q3.md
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
- evidence: CP 351 curated past exam questions, p.24: the SOA prints the question for this exam without part (a).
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
- evidence: CP 351 curated past exam questions, p.24, ends at (ii); the logo and table are the cover of the next section (p.25, and CP 351 curated past exam solutions, p.32).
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

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:03Z/5441
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: line-by-line text comparison with the SOA's question and solution PDFs both ways; part points; answer placement; tables and pictures against the page; figures recomputed; objective and concept tags read against the question
- sources_checked: CP 351 curated past exam questions (version 2026-1), p.24, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf; CP 351 curated past exam solutions, p.31-32, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf
- note: No figures to recompute; the text matches the SOA's.
