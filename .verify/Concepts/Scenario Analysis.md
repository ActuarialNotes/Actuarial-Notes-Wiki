---
target: Concepts/Scenario Analysis.md
created: 2026-12-23
---

## [F-001] Sensitivity test described as one factor
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: major
- status: open
- locus: opening paragraph
- claim: A sensitivity test moves one factor.
- evidence: IAA 2013, p. 4: a sensitivity is usually a relatively small change in risk factors and usually reflects several related factors.
- source_rank: 3
- proposed_action: The opening now says a small change to one factor or a few related ones; the trap says moving equities alone tests one factor.
- applied: true
- fingerprint: e02598012eaa

## [F-002] Weakness of company-specific scenarios has no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: types of scenario table, third row
- claim: Company-specific scenarios can miss events that hit the whole market.
- evidence: IAA 2013 describes these scenarios as tailored to the firm's own mix of exposures (p. 16) and names no such weakness.
- source_rank: 3
- proposed_action: The row is replaced with a sentence saying what the paper says.
- applied: true
- fingerprint: 9de0ab8f994f

## [F-003] Model conclusion stated too strongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Use beside a capital model
- claim: If experts and the model disagree, one of the two needs revising.
- evidence: IAA 2013, p. 12 of the paper, gives the same figures and concludes that the internal model may not adequately consider such outcomes.
- source_rank: 3
- proposed_action: The sentence now says the model may not allow enough for such losses.
- applied: true
- fingerprint: 2f5f9b880dfb

## [F-004] Details the papers don't give
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: built in five steps; types of scenario
- claim: Expenses are a risk factor in the list, and a stochastic model runs thousands of scenarios.
- evidence: The IAA papers list interest rates, mortality and policyholder behaviour, and give no number of scenarios.
- source_rank: 3
- proposed_action: "Expenses" is cut and "thousands" is now "many".
- applied: true
- fingerprint: 11ca684b40f3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The opening now says a small change to one factor or a few related ones; the trap says moving equities alone tests one factor.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The row is replaced with a sentence saying what the paper says.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page: The sentence now says the model may not allow enough for such losses.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected on the page: "Expenses" is cut and "thousands" is now "many".

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: definitions and steps against both papers; example recomputed (100, 7, 61)
- sources_checked: IAA, Stress Testing and Scenario Analysis (2013), pp. 4-24 — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf (sha256 3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c); IAA Risk Book, Appropriate Applications of Stress and Scenario Testing (2020), pp. 2-3 — https://actuaries.org/app/uploads/2025/08/IAA_Risk_Book-_Appropriate_Applications_of_Stress_and_Scenario_Testing_2020-02.pdf (sha256 bf119704de88711337d6228c32d13978fe3cc1553a8faf71984ec975751012e4)
