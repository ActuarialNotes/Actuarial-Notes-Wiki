---
target: Concepts/PACICC.md
created: 2026-12-25
---

## [F-001] The coverage limits are per policy, and cover isn't only for small businesses
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: major
- status: open
- locus: Coverage and funding, first paragraph
- claim: PACICC covers the claims of individuals and small businesses up to a per-claim maximum.
- evidence: PACICC's Coverage page says it covers policyholders 'under most policies' of its members, and 'These limits are per-policy'. It names no size limit for a business. The limits listed are $435,000 for automobile, $545,000 for personal property and $400,000 for commercial property and liability. The refund is 70% of unearned premium of up to $2,500, so at most $1,750. PACICC, Coverage, sha256:8a339459eb974b60df66deb60b2c841f0aea6caf642b55f0144790bff5c8d684 — https://www.pacicc.ca/what-we-do/coverage/
- source_rank: 1
- proposed_action: Write: 'PACICC covers policyholders under most policies its members issue, up to a limit per policy: $435,000 for automobile, $545,000 for personal property and $400,000 for commercial property or liability. It also refunds 70% of unearned premium, to at most $1,750 a policy. Some lines, such as surety, marine, aircraft, title and mortgage insurance, are not covered.' Cite the Coverage page, and drop 'Reinsurance recoverables'.
- applied: false
- fingerprint: eeceb584c747

## [F-002] The 2022 report tabulates ten failures, not six
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Why insurers fail, and the trap card
- claim: Across the six failures it tabulates, rapid growth is a primary cause of four and fraud a secondary cause of one.
- evidence: Those counts match Table 1 (p. 4), the six earlier case studies. Table 12 (p. 37) adds the report's four new ones. Over all ten, rapid growth is a primary cause of six, new lines and bad investments of one each, and fraud is primary for Anbang and secondary for Maplex. The natural disaster cause rests on one failure, Merced (p. 36). PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf
- source_rank: 1
- proposed_action: Write: 'Across the ten failures in its last table, rapid growth is a primary cause of six, and new lines of business and bad investments of one each. Fraud is primary in one and secondary in one. The report adds natural disasters as a new cause, from the 2018 failure of Merced in California.' In the trap card, change 'six' to 'ten' and 'table' to 'last table'.
- applied: false
- fingerprint: f9f0ab301019

## [F-003] Claims about early intervention and capacity have no source
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Opening, third paragraph; the example's OSFI bullet; Limits of the framework
- claim: PACICC's 'cost of failure' analysis argues that early intervention by OSFI is far cheaper than resolution, because an insurer's asset value falls fast once its failure is public.
- evidence: Neither the 2022 report nor the KPMG paper says this, and the page cites nothing for it. The same goes for growth as a 'standard escalation trigger' for OSFI and for the fund's capacity in a very large failure. PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf ; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf
- source_rank: 1
- proposed_action: Cite the PACICC paper that says each one, or cut the claim.
- applied: false
- fingerprint: eb029a3da31f

## [F-004] The compensation fund is left out
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- severity: minor
- status: open
- locus: Coverage and funding, second paragraph
- claim: Assessments are levied after a failure.
- evidence: Section 8 of PACICC's guide confirms assessments by share of direct written premium in each jurisdiction, with a yearly maximum of 1.5% of that premium. It also describes a Compensation Fund built by levies in 1998 to 2000, about $43 million in June 2009, which the Board may borrow from before it assesses insurers. PACICC, Guide to Compensation Plan for Property and Casualty Insurers (2010), sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf
- source_rank: 1
- proposed_action: Add the fund and the 1.5% maximum, and cite the guide.
- applied: false
- fingerprint: cf94727068bc

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T02:00Z/chkpac
- date: 2026-12-25
- status_set: in_review
- checks_run: Read whole. The KPMG paper supports the leading causes (p. 1) and compulsory membership. The guide supports assessment by market share and the yearly maximum. The coverage limits, the count of failures and several uncited claims need correcting.
- sources_checked: PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; PACICC, Coverage, sha256:8a339459eb974b60df66deb60b2c841f0aea6caf642b55f0144790bff5c8d684 — https://www.pacicc.ca/what-we-do/coverage/; PACICC, Guide to Compensation Plan for Property and Casualty Insurers (2010), sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The section now gives the three limits per policy, the 70% refund to at most $1,750 and the lines not covered, and cites the Coverage page.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The counts now cover the ten failures in the report's last table, in the section and in the trap card.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The cost of failure and escalation trigger claims are cut. The capacity sentence now says what section 8 of the 2010 guide says.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The Compensation Fund and the 1.5% yearly maximum are added, citing the guide.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T04:00Z/chkpac2
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Read whole. The limits, refund and exclusions match the Coverage page and the guide. The assessment rule, the 1.5% maximum, the Compensation Fund and the deferral of payments match section 8 of the guide. The causes and counts match the 2022 report's last table and the KPMG paper. Not checked against a source: that assessments are pro-cyclical and create moral hazard, which is reasoning.
- sources_checked: PACICC, Why Insurers Fail: Mapping the Road to Ruin (2022), sha256:04f869322b7cdbf796390f54655b7fd571d949ec528655ac4fa10933290e6f9f — https://www.pacicc.ca/wp-content/uploads/Why-Insurers-Fail-Mapping-the-road-to-ruin-2022.pdf; KPMG for PACICC, Research Paper on the Actuaries' Role in Safeguarding the Solvency of P&C Insurers (2015), sha256:dfeb3261a08d006f20db422d1123bd5983dee29907f1fbb5a4b657bf5005f8fd — https://www.pacicc.ca/wp-content/uploads/2017/11/Actuaries-Role-in-Safeguarding-the-Solvency.pdf; PACICC, Coverage, sha256:f05fbee3573529f16317ac130219a70eb380af8e8af8b19cb6d2c8760b3eb4ee — https://www.pacicc.ca/what-we-do/coverage/; PACICC, Guide to Compensation Plan for Property and Casualty Insurers (2010), sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf
