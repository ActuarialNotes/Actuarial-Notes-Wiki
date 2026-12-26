---
target: Concepts/C3 Phase II.md
created: 2026-12-25
---

## [F-001] The smoothing rule has been removed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: major
- status: open
- locus: Smoothing, and step 5 of the method
- claim: An insurer may smooth the requirement with 60% weight on this year and 40% on last year.
- evidence: The rule is in the NAIC's instructions for 2023. The exposure of January 29, 2026 strikes the paragraph out, and the instructions dated September 14, 2026 have no such paragraph.
- source_rank: 1
- proposed_action: Remove step 5, the section and its example. Or head the section Smoothing before 2026 and write it in the past tense: Up to the 2025 year end an insurer could smooth the requirement, with 60% weight on this year and 40% on last year. The NAIC took this rule out for 2026.
- applied: false
- fingerprint: 74b9d3d3a718

## [F-002] The change to new scenarios can be phased in
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page doesn't say that the scenarios change in 2026.
- evidence: The instructions dated September 14, 2026 let an insurer spread the rise caused by the new economic scenarios. It subtracts two thirds of the increase at the end of 2026 and one third at the end of 2027.
- source_rank: 1
- proposed_action: Add one sentence in place of the smoothing section: An insurer may phase in the rise caused by the new economic scenarios, by leaving out two thirds of it at the end of 2026 and one third at the end of 2027.
- applied: false
- fingerprint: 17747c6711ad

## [F-003] The limit on the tax term is missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: formula under Macro Tax Adjustment
- claim: The formula subtracts the tax rate times the difference between the statutory and tax reserves.
- evidence: The instructions limit this amount to the portion of the related deferred tax asset that is not admitted.
- source_rank: 1
- proposed_action: Add to the term's bullet: The amount can't be more than the deferred tax asset that the statutory balance sheet leaves out.
- applied: false
- fingerprint: e3779d4a08c9

## [F-004] The Alternative Methodology isn't limited to small insurers
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: nit
- status: open
- locus: step 4
- claim: A small insurer with simple guarantees may use the Alternative Methodology.
- evidence: The instructions allow it wherever the reserve itself is set by the Alternative Methodology of VM-21. They don't mention the insurer's size.
- source_rank: 1
- proposed_action: Write: An insurer whose reserve uses VM-21's Alternative Methodology uses it here too.
- applied: false
- fingerprint: c4751c77a512

## [F-005] The page names no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: whole page
- claim: The page states its definitions and rules without naming a document.
- evidence: The formula, the tax methods and the steps are in page LR027 of the NAIC's life instructions.
- source_rank: 1
- proposed_action: Link the 2023 instructions (https://www.in.gov/idoi/files/indrbclf23.pdf, pp.81-84) and the text dated September 14, 2026 (https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf), and say which year each rule comes from.
- applied: false
- fingerprint: 127a09c03606

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: in_review
- checks_run: Definitions, formulas and named examples were compared with the sources listed. Every worked example was recalculated in code and agrees. The smoothing rule is out of date.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf; NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf; NAIC, LR027 instructions for C3 Phase II, exposure of January 29, 2026, paragraphs A to F, with the changes marked, sha256:d49a336af31a0885af76f382ef77201d4ae34bac92afe327a716352a86fbd434 — https://content.naic.org/sites/default/files/inline-files/C3P2%20updates%2020260129.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The smoothing rule is gone from the page.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The phase-in is on the page: two thirds of the rise left out at the end of 2026 and one third at the end of 2027, as in the 2026 text.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The limit on the tax term is on the page and matches LR027.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The page no longer limits the Alternative Methodology to small insurers.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: The page cites the 2023 and 2026 NAIC texts.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated. Step 6 of the 2026 text still says "smoothing rules (if applicable)", but paragraphs A to F hold no such rule, so the page is right to give none.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf; NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf; NAIC, LR027 instructions for C3 Phase II, exposure of January 29, 2026, paragraphs A to F, with the changes marked, sha256:d49a336af31a0885af76f382ef77201d4ae34bac92afe327a716352a86fbd434 — https://content.naic.org/sites/default/files/inline-files/C3P2%20updates%2020260129.pdf
