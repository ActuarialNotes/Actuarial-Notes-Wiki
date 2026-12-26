---
target: questions/exam-f2pc/f2pc-an-116.md
created: 2026-12-23
---

## [F-001] Scaling factor rounded wrongly
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part b
- claim: 38.94/32.85 = 1.185
- evidence: Marginal impacts sum to 32.84; 38.94/32.84 = 1.186
- proposed_action: Correct the line
- applied: true
- fingerprint: 77041cf0b6f3

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Aggregation, marginal and scaled allocations recomputed; allocation methods and pricing condition read
- sources_checked: CIA educational note, IFRS 17 Risk Adjustment for Non-Financial Risk for P&C Insurance Contracts (August 2024), pp. 12-14, sha256:c34ba39e72404117d9827b3a71f478242b379024de017eea798f7f0e337d9d71 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=348400&fid=348401

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Correct the line. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Aggregation, marginal and scaled allocations recomputed; allocation methods and pricing condition read
- sources_checked: CIA educational note, IFRS 17 Risk Adjustment for Non-Financial Risk for P&C Insurance Contracts (August 2024), pp. 12-14, sha256:c34ba39e72404117d9827b3a71f478242b379024de017eea798f7f0e337d9d71 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=348400&fid=348401
