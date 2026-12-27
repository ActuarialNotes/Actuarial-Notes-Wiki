---
target: questions/exam-f2fie/f2fie-an-022.md
created: 2026-12-25
---

## [F-001] The source is a draft, and the final text can be opened
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: The source line cites the NAIC's exposure of January 29, 2026.
- evidence: The formula is the same in the instructions for 2023 (LR027, pp.81-84) and in the instructions dated September 14, 2026, which the NAIC posted for its C-3 field test (pp.5-8).
- source_rank: 1
- proposed_action: Cite: NAIC, life risk-based capital instructions, page LR027, 2023 edition (https://www.in.gov/idoi/files/indrbclf23.pdf) and the text dated September 14, 2026 (https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf).
- applied: false
- fingerprint: 4dc87719056c

## [F-002] A limit on the tax term isn't mentioned
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- severity: nit
- status: open
- locus: question text
- claim: The formula subtracts the tax rate times the difference between the statutory and tax reserves with no limit.
- evidence: The instructions limit this amount to the deferred tax asset that is not admitted on the statutory balance sheet. The question gives no such amount.
- source_rank: 1
- proposed_action: Add to the question: Assume that the limit on the tax adjustment doesn't apply.
- applied: false
- fingerprint: fef4371fb205

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:02Z/ff7a
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question was solved before the key was read, and the answer agrees. Every calculation was reworked in code. The sources listed were opened.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf; NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The 2023 instructions in force are cited beside the 2026 text.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The stem now states the limit on the tax term.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf; NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf
