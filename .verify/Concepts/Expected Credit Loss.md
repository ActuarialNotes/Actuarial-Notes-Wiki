---
target: Concepts/Expected Credit Loss.md
created: 2026-12-25
---

## [F-001] The IFRS 9 paragraph has no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: Losses over several years, last paragraph
- claim: A loan carries a 12-month allowance, then a lifetime one once its credit risk has increased significantly.
- evidence: The Bank for International Settlements' summary of IFRS 9 says the same in its stages 1 and 2.
- source_rank: 1
- proposed_action: Link the summary: https://www.bis.org/fsi/fsisummaries/ifrs9.pdf
- applied: false
- fingerprint: 0bbfafd01430

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions and formulas were compared with the sources listed. Every worked example was recalculated in code and agrees.
- sources_checked: IFRS 9 and expected loss provisioning - Executive Summary, three stages of impairment, sha256:ed8ad2c489013fee98524685b68545ca6604ec168f488600fbe9994985bb3a8a — https://www.bis.org/fsi/fsisummaries/ifrs9.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The BIS summary supports the 12-month and lifetime allowances. The address now forwards to the summary's page on the BIS site.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new link opened
- sources_checked: IFRS 9 and expected loss provisioning - Executive Summary, three stages of impairment, sha256:ed8ad2c489013fee98524685b68545ca6604ec168f488600fbe9994985bb3a8a — https://www.bis.org/fsi/fsisummaries/ifrs9.pdf
