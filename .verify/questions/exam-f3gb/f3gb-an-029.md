---
target: questions/exam-f3gb/f3gb-an-029.md
created: 2026-12-24
---

## [F-001] The $40 million compares two different measures
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: minor
- status: open
- locus: part b, last paragraph of the sample answer
- claim: the $40 million the insurer holds above the formula
- evidence: The $150 million is available economic capital, and the $110 million is a requirement under the regulator's formula, whose available capital is defined separately (LICAT, chapter 2). The stem gives no regulatory available capital. Suggested text: It depends on the capital the insurer holds above the formula, counted as the regulator counts it, on its internal target and on the results of its stress tests. Read: OSFI, Life Insurance Capital Adequacy Test (2025), chapters 1 and 2 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025
- source_rank: 1
- applied: false
- fingerprint: fd2a101fb063

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved before the answer was read, and the key agrees. 85.9, 39.1, 175% and the 100.4 at a correlation of 0.75 recomputed. A minor finding on the $40 million in part b.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), chapters 1, 2 and 8, sha256:11597ebae21deddfa0742f81b1bd3cc50176b4417f446713b86da0f1a7f82773 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Part b now says the capital above the formula is counted as the regulator counts it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: 85.9, 39.1, 175% and 100.4 recomputed. Part b no longer mixes available economic capital with the regulator's available capital.
- sources_checked: OSFI, Life Insurance Capital Adequacy Test (2025), chapters 1, 2 and 8, sha256:11597ebae21deddfa0742f81b1bd3cc50176b4417f446713b86da0f1a7f82773 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025
