---
target: Concepts/Plan Sponsor Risk.md
created: 2026-12-23
---

## [F-001] A made-up name for the loss ratio
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Size relative to the sponsor, formula
- claim: The ratio is called Relative Loss.
- evidence: No source uses the name. The SOA paper by Huang and Lalani, p. 10, compares the size of the plan with the market capitalization of the company.
- source_rank: 3
- applied: true
- fingerprint: 8e86367d73a4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The ratio is now labelled in plain words as the loss as a share of equity.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the sources; worked figures recomputed in code; links and headings
- sources_checked: Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-corporate-pension-risk-management.pdf (sha256 a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7); Pension Risk Transfer (SOA, June 2021), pp. 5-19, 28-29 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 8-11 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-corporate-pension-risk-management.pdf (sha256 a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7); Pension Risk Transfer (SOA, June 2021), pp. 5-19, 28-29 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 8-11 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f); Pension Risk Transfer (SOA, June 2021), p. 25 (member choice) — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)
