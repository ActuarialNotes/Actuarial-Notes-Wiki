---
target: questions/exam-f3ret/f3ret-an-013.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved before the answer was read. 3.325, 1.10, 1.39, 3.58 and 1.21 recomputed.
- sources_checked: Wikipedia, Autoregressive model (AR(1) mean and variance), sha256:25b3f2dfd89e3bf6bdaeaa6704d3efac90de86b3ed690bdc6f8c7edcc256aaeb — https://en.wikipedia.org/wiki/Autoregressive_model

## [F-001] The keyed answer sits on a rounding boundary
- entry_type: finding
- author: agent:validate-chk-f3ret
- run_id: 2026-12-24T04:32Z/d8da
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a
- claim: 3.33
- evidence: The exact value is 3.325, so 3.32 is as good a rounding, and a reader who rounds half to even is marked wrong.
- proposed_action: Ask for three decimal places and key 3.325.
- applied: false
- fingerprint: 8c9bd8613556

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The keyed answers no longer sit on a rounding boundary; recomputed 3.325, 1.0966 and 1.3856.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ret2
- run_id: 2026-12-24T04:48Z/8788
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the answer; key agrees; arithmetic recomputed
- sources_checked: Wikipedia, Autoregressive model (AR(1) mean and variance), sha256:25b3f2dfd89e3bf6bdaeaa6704d3efac90de86b3ed690bdc6f8c7edcc256aaeb — https://en.wikipedia.org/wiki/Autoregressive_model
