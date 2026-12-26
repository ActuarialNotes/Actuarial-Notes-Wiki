---
target: Concepts/Cross-Selling.md
created: 2026-12-23
---

## [F-001] Campaign results described as three campaigns
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Table of campaign profits
- claim: The table reads as if three groups were approached.
- evidence: The paper reports one campaign to 4,463 customers. The other two rows are the observed profit from the subsets each rule would have chosen (pp. 12-14).
- proposed_action: Reworded the table and the sentence under it.
- applied: true
- fingerprint: ccdca00c9aee

## [F-002] Predictor not in the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Estimating the inputs
- claim: The regression uses products held.
- evidence: The paper's covariates are customer characteristics such as age, location and household type.
- proposed_action: Replaced the example.
- applied: true
- fingerprint: 9b6a6e5949e8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code.
- sources_checked: Kaishev, Nielsen and Thuring, Optimal customer selection for cross-selling of financial services products (2013), accepted version, sections 2 and 5, pp. 5, 12, 14, https://openaccess.city.ac.uk/id/eprint/15206/1/Kaishev%20et%20al.%20%282012%29%20ESWA.pdf, sha256:5b36eb89201aa9871e61a90eb3db7c890f186d14d2a8d636cc72a128a554afd8; Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 256-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c; AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9; Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9 (consolidation from June 8, 2019), s. 3, https://www.ontario.ca/laws/docs/03a09_e.doc, sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Reworded the table and the sentence under it.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file: Replaced the example.
