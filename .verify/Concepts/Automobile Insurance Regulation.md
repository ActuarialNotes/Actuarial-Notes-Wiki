---
target: Concepts/Automobile Insurance Regulation.md
created: 2026-12-23
---

## [F-001] No date on the rules
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: lead
- claim: The page states statutory and guideline rules without saying as of when.
- evidence: The AIRB guidelines take effect January 1, 2027. Regulation 664 is consolidated from July 1, 2026.
- proposed_action: Added the dates of the rules.
- applied: true
- fingerprint: bbbdf6e76549

## [F-002] Prohibited variables left out
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Rating variables Ontario prohibits
- claim: The list left out the prohibited factors in s. 16(4.2).
- evidence: Reg. 664, s. 16(4.2) and (4.3): income, employment, occupation, credit, bankruptcy, residence, home ownership, net worth, debts, late payments and a minor accident.
- proposed_action: Added the main factors.
- applied: true
- fingerprint: b742d4e12483

## [F-003] File and use scope
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: major
- status: open
- locus: Alberta filing table
- claim: File and use was described for private passenger vehicles only.
- evidence: AIRB Filing Guidelines, pp. 2-3: the criteria apply to private passenger vehicles and motorcycles. Other types are limited to +15.00% over 12 months.
- proposed_action: Corrected the scope and added the 15% limit.
- applied: true
- fingerprint: e016d04174b0

## [F-004] Prohibiting a ground is mandatory
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Refusing or ending a policy in Ontario
- claim: The regulator can prohibit a ground that is subjective or arbitrary.
- evidence: Insurance Act, s. 238(4) says the regulator shall prohibit it.
- proposed_action: Changed can to must.
- applied: true
- fingerprint: 6079ea25727e

## [F-005] Unsupported start year for the grid
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Alberta filings
- claim: The grid had set a maximum premium since 2004.
- evidence: The AIRB page on the grid gives no start year. It is repealed for policies issued on or after January 1, 2027.
- proposed_action: Removed the year and stated which policies the repeal covers.
- applied: true
- fingerprint: ce3cf3ea40e1

## [F-006] Limit on approval overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- severity: minor
- status: open
- locus: Alberta filings
- claim: The AIRB will not approve a change above the insurer's indication.
- evidence: Technical Guidance, p. 19: not above the indication the Board finds to be reasonable.
- proposed_action: Corrected the wording.
- applied: true
- fingerprint: 653b3eea5b78

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/7dbc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement compared with the sources. Every calculation redone in code. The Alberta Act and Regulation could not be opened; their section numbers are as the AIRB guideline cites them.
- sources_checked: AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9; AIRB, Technical Guidance, December 15, 2025, p. 19, https://www.airbfordrivers.ca/wp-content/uploads/2026/06/Technical-Guidance-December-15-2025.pdf, sha256:d696cbceadbc8ce2809d691cdb4d6eca9324ddf2c88e49e9975e6e661a9ad355; AIRB, Frequently Asked Questions, September 10, 2026, grid repeal, https://www.airbfordrivers.ca/wp-content/uploads/2026/09/Frequently-Asked-Questions-September-10-2026.pdf, sha256:f019570d1eae57b3efcbf60d114566275082311ed7c2a096d386be77227d4cf4; AIRB, Grid Rating System, web page, https://www.airbfordrivers.ca/albertas-insurance-system/grid-rating-system/, sha256:b6128667c1ab78f0f95a5586eb87b41427ed8ca787fce4462474a375c22526ed; Government of Alberta, Automobile insurance reform, web page, https://www.alberta.ca/automobile-insurance-reform, sha256:43ee8d5c41077649dd0e03528a7d82c061d49bc08da8a6eda5646006dcb2814d; R.R.O. 1990, Reg. 664 (consolidation from July 1, 2026), ss. 14.1, 15(3), 16(2)-(4.4), https://www.ontario.ca/laws/docs/900664_e.doc, sha256:06f8f98ff55c7fb6822f882b13473c1c764246b881a741db56f2097efb764c22; Insurance Act, R.S.O. 1990, c. I.8 (consolidation from November 30, 2026), ss. 227, 238, 410, 412, 417, https://www.ontario.ca/laws/docs/90i08_e.doc, sha256:0c74a6d1b0b16e041b47f39b392759c59df0a1be559a9aed9406d5fbd110663d; Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9 (consolidation from June 8, 2019), s. 3, https://www.ontario.ca/laws/docs/03a09_e.doc, sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed in the file: Added the dates of the rules.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Fixed in the file: Added the main factors.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Fixed in the file: Corrected the scope and added the 15% limit.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Fixed in the file: Changed can to must.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Fixed in the file: Removed the year and stated which policies the repeal covers.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:22Z/1634
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: Fixed in the file: Corrected the wording.
