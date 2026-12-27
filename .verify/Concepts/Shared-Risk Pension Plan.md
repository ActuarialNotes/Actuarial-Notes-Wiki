---
target: Concepts/Shared-Risk Pension Plan.md
created: 2026-12-23
---

## [F-001] Recovery steps given a fixed order
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: minor
- status: open
- locus: recovery plan
- claim: The page gave the first three recovery actions a fixed order.
- evidence: NB Reg. 2012-75, s. 11(3)(a) and (4): the funding policy sets the order; all three come before any cut to past base benefits.
- proposed_action: Reworded to the regulation.
- applied: true
- fingerprint: 691a1704c5ea

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Reworded to the regulation.

## [F-002] Annual test left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- severity: minor
- status: open
- locus: security test
- claim: The page said the primary goal is tested only at the start and at events.
- evidence: NB Reg. 2012-75, s. 7(5): the plan's position against the goal is tested each year.
- proposed_action: Annual test added.
- applied: true
- fingerprint: c0b376f0b58a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Annual test added.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:31Z/f146
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: goals, ratio, recovery and excess rules, risk table and hurdle design; every worked example recomputed in code
- sources_checked: New Brunswick Regulation 2012-75, Shared Risk Plans, ss. 2, 5, 7-9, 11, 12, 14, current to January 1, 2024, sha256:417ecd0734d04421209eebd204ee455bde64c9469543fda675190550dac47c2e — https://laws.gnb.ca/en/document/cr/2012-75; Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q8, Fall 2023 Q1, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf; SOA RET 101 March 2026 model solutions, Q6, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf
