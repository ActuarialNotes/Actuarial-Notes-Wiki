---
target: Concepts/Scenario Analysis.md
created: 2026-12-23
---

## [F-001] A financial crisis scenario can test lapses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- severity: minor
- status: open
- locus: Second example, first bullet
- claim: A scenario based on the 2007-2009 crisis does not test lapses, because the crisis was a market event.
- evidence: IAA, Stress Testing and Scenario Analysis (2013), Secondary Consequences, printed p.27, lists increased policyholder lapses among the consequences that follow a financial loss and a rating downgrade. IAA Risk Book (Feb 2020), Section 6.3, printed p.11, gives a financial distress scenario of the Swiss regulator in which lapse rates rise by 25%. A market crisis scenario can therefore move lapses. Mortality stands.
- source_rank: 3
- proposed_action: Delete "or lapses".
- applied: true
- fingerprint: 04452e137538

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Removed "or lapses" from the bullet. The sentence now names mortality alone.

## [F-002] An adjusted historical scenario can be more severe than the event
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- severity: nit
- status: open
- locus: Second example, second bullet
- claim: A historical scenario is no more severe than the event it copies.
- evidence: IAA, Stress Testing and Scenario Analysis (2013), Historical scenarios, printed p.15, says adjustments will need to be applied and gives higher population density and global mobility for the 1918 influenza. Such adjustments can make the scenario more severe than the event. The page's own table says a historical scenario must be adjusted. The bullet is true only of a scenario used without adjustment.
- source_rank: 3
- proposed_action: Add "unless it is adjusted" or limit the bullet to an unadjusted scenario.
- applied: false
- fingerprint: 42ec98565609

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:56Z/87ac
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: definition; stress scenario and stress test; each cell of the Types table; sensitivity test wording; prescribed scenarios; probability statement; recession example recomputed (900+100-900 = 100; +45 -30 -72 = -57; 43; rates alone -27, equities alone -30); wiki links; shape_check
- sources_checked: IAA, Stress Testing and Scenario Analysis (July 2013), Definitions, printed pp.3-5; Uses of scenarios, pp.7-11; Types of scenarios, pp.14-16; Time frame, p.18; Secondary Consequences, p.27, sha256:3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf; IAA Risk Book, Appropriate Applications of Stress and Scenario Testing (Feb 2020), Executive Summary, printed pp.2-3; Section 4, p.6; Sections 5.1-5.3, pp.8-10; Section 6.3, p.11, sha256:bf119704de88711337d6228c32d13978fe3cc1553a8faf71984ec975751012e4 — https://actuaries.org/app/uploads/2025/08/IAA_Risk_Book-_Appropriate_Applications_of_Stress_and_Scenario_Testing_2020-02.pdf
- note: A sensitivity test may change more than one factor: the IAA paper p.4 says it "can be the result of a single or several alternative risk factors" and "usually represents a relatively small change", so the page is right. The IAA paper also allows a scenario set off by one variable; its Solvency II note (p.4) and the Risk Book (p.6) use the page's narrower meaning of several factors together. Duration effects are first order, and the page says "about". The CP-351 reading on this outcome (Hardy and Saunders, Chapter 7) is sold and was not read, so confidence is medium.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The bullet now ends "unless it is adjusted to be", which agrees with the IAA paper, printed p.15, and with the page's own table.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:58Z/e09a
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: the changed bullet against the IAA paper, Historical scenarios, printed pp.14-15; the rest of the page unchanged since the last pass; shape_check
- sources_checked: IAA, Stress Testing and Scenario Analysis (July 2013), Definitions, printed pp.3-5; Uses of scenarios, pp.7-11; Types of scenarios, pp.14-16; Time frame, p.18; Secondary Consequences, p.27, sha256:3444752f60c5d8086490b13e9754b47dba51ae84dff8fb99eecf873309935d4c — https://actuaries.org/app/uploads/2025/04/StressTestingPaper.pdf; IAA Risk Book, Appropriate Applications of Stress and Scenario Testing (Feb 2020), Executive Summary, printed pp.2-3; Section 4, p.6; Sections 5.1-5.3, pp.8-10; Section 6.3, p.11, sha256:bf119704de88711337d6228c32d13978fe3cc1553a8faf71984ec975751012e4 — https://actuaries.org/app/uploads/2025/08/IAA_Risk_Book-_Appropriate_Applications_of_Stress_and_Scenario_Testing_2020-02.pdf
- note: The CP-351 reading on this outcome (Hardy and Saunders, Chapter 7) is sold and was not read, so confidence is medium.
