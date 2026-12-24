---
target: Concepts/Actuarial Control Cycle.md
created: 2026-12-23
---

## [F-001] Examples of external forces have no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: external forces table
- claim: Each category has an example, such as attitudes to litigation or more severe storms.
- evidence: The SOA module objectives (2020, pp. 24-25) name the five categories and give no examples. Only the effect of falling rates on guarantees is supported (IAA 2013, p. 21).
- source_rank: 3
- proposed_action: The table is now a list of the five categories, with the interest rate example kept.
- applied: true
- fingerprint: 21ff8b8e4bad

## [F-002] Later steps of the model control cycle have no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: The model control cycle
- claim: Model output is compared with experience and the model is recalibrated or replaced.
- evidence: The SOA module objectives (p. 7) give three steps: define the problem, match a model to it, design the solution.
- source_rank: 1
- proposed_action: The unsupported sentence is cut.
- applied: true
- fingerprint: 37ad98329233

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The table is now a list of the five categories, with the interest rate example kept.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The unsupported sentence is cut.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: stages, external forces, their effects and the model control cycle against the SOA module objectives
- sources_checked: SOA, FAP module objectives (2020), pp. 23-25 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); SOA, FAP introduction and objectives, pp. 7, 12 — https://www.soa.org/globalassets/assets/files/edu/2023/fap-intro-objectives.pdf (sha256 6f3f0072d6591e64044f885ffe6a670b62ff4f1b1749b4e85e22ef3eef5422a7); IAA, Stress Testing and Scenario Analysis (2013), p. 21 (falling rates and guarantees) — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf (sha256 3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c)
