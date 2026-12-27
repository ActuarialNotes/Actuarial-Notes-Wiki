---
target: questions/exam-f2pc/f2pc-an-101.md
created: 2026-12-23
---

## [F-001] Drawback of reweighting not supported
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c, item 3
- claim: A few large weights can make the result unstable
- evidence: Duval & Pigeon do not say this
- proposed_action: Cut the claim
- applied: true
- fingerprint: abe0cc8682d8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Selection bias, weighting and model comparison read; figures recomputed
- sources_checked: Duval & Pigeon, Individual Loss Reserving Using a Gradient Boosting-Based Approach (Risks 7(3) 79, 2019), pp. 6-9 and 15, sha256:dd3d305d00c992959d04212eef8a82aa8b47b5c3754664f24b6ce6265a923a02 — https://www.mdpi.com/2227-9091/7/3/79/pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Cut the claim. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Selection bias, weighting and model comparison read; figures recomputed
- sources_checked: Duval & Pigeon, Individual Loss Reserving Using a Gradient Boosting-Based Approach (Risks 7(3) 79, 2019), pp. 6-9 and 15, sha256:dd3d305d00c992959d04212eef8a82aa8b47b5c3754664f24b6ce6265a923a02 — https://www.mdpi.com/2227-9091/7/3/79/pdf
