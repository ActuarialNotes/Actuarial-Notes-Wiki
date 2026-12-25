---
target: Concepts/Balance of Payments.md
created: 2026-12-25
---

## [F-001] The opening article reads wrongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- severity: nit
- status: open
- locus: First sentence
- claim: A **Balance of Payments** is
- evidence: Ordinary English usage: this term takes no article, or "the".
- proposed_action: The **balance of payments** is a record
- applied: false
- fingerprint: a409d3a1f379

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions, formulas and dated figures compared with the sources; worked examples reworked.
- sources_checked: Statistics Canada, The Daily, 27 November 2026, Table 2 (seasonally adjusted), sha256:319660a2a3cfd933f4b2e77b9efbe8737e821359dcffaf89fd2a8a21d7f0bdba — https://www150.statcan.gc.ca/n1/daily-quotidien/261127/t002a-eng.htm; Reserve Bank of Australia, Explainer: The Balance of Payments, sha256:cae242b4fae6228d31695b7964f846e92c3a8a24345cf6637e6f2dce14699e5b — https://www.rba.gov.au/education/resources/explainers/the-balance-of-payments.html; Reserve Bank of Australia, Bulletin, March 2022, The Significant Shift in Australia's Balance of Payments, saving-investment identity, sha256:965aa893832319c83e539eaa5c197e7843f5d01da0199fdb2145c939d75870cf — https://www.rba.gov.au/publications/bulletin/2022/mar/the-significant-shift-in-australias-balance-of-payments.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The opening sentence now reads correctly.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Statistics Canada, The Daily, 27 November 2026, Table 2 (seasonally adjusted), sha256:319660a2a3cfd933f4b2e77b9efbe8737e821359dcffaf89fd2a8a21d7f0bdba — https://www150.statcan.gc.ca/n1/daily-quotidien/261127/t002a-eng.htm; Reserve Bank of Australia, Explainer: The Balance of Payments, sha256:cae242b4fae6228d31695b7964f846e92c3a8a24345cf6637e6f2dce14699e5b — https://www.rba.gov.au/education/resources/explainers/the-balance-of-payments.html; Reserve Bank of Australia, Bulletin, March 2022, The Significant Shift in Australia's Balance of Payments, saving-investment identity, sha256:965aa893832319c83e539eaa5c197e7843f5d01da0199fdb2145c939d75870cf — https://www.rba.gov.au/publications/bulletin/2022/mar/the-significant-shift-in-australias-balance-of-payments.html
