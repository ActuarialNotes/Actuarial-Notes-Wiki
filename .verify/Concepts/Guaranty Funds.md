---
target: Concepts/Guaranty Funds.md
created: 2026-12-25
---

## [F-001] PACICC limits are per policy, not per claim
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: major
- status: open
- locus: Limits of coverage, first sentence
- claim: PACICC pays defined maximums per claim and per policy
- evidence: PACICC, Coverage: "These limits are per-policy", and one limit applies even if the policy contains several of the listed coverages. The premium refund is 70% of the unearned part, to at most $1,750 a policy.
- source_rank: 1
- proposed_action: Replace with "[[PACICC]] pays valid claims up to a [limit per policy](https://www.pacicc.ca/what-we-do/coverage/), and refunds 70% of unearned premium up to a maximum." Change "above the cap" to "above the limit" in the next sentence.
- applied: false
- fingerprint: 1330386a4e21

## [F-002] A policyholder is not an ordinary unsecured creditor
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: major
- status: open
- locus: Example, third bullet; the trap
- claim: Those policyholders rank as unsecured creditors in the liquidation; the claimant is an unsecured creditor
- evidence: Winding-up and Restructuring Act s. 161(1): claims of policyholders are a class of their own, paid after the costs of liquidation and preferred creditors. For property and casualty policies, claims from insured events come first in it.
- source_rank: 1
- proposed_action: Example: "Those policyholders claim the rest in the liquidation, where policyholders are paid after its costs and preferred creditors (Winding-up and Restructuring Act, s. 161)." Trap: "are left to the liquidation, where they may not be paid in full."
- applied: false
- fingerprint: e8511f96f5a4

## [F-003] Membership of a fund, not of PACICC, is required everywhere
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Opening paragraph, second sentence
- claim: Canada's property and casualty fund is PACICC, and membership is a condition of licensing in every province
- evidence: PACICC, Coverage: licensed P&C insurers must be members of a guarantee fund. Some are not PACICC members, including some mutual insurers in Ontario and Quebec and insurers licensed only for automobile in Manitoba, Saskatchewan or British Columbia.
- source_rank: 1
- proposed_action: Replace with "Canada's main property and casualty fund is [[PACICC]]. Every licensed property and casualty insurer must belong to a guarantee fund, and [almost all](https://www.pacicc.ca/what-we-do/coverage/) of those that insure homes, cars and businesses belong to PACICC."
- applied: false
- fingerprint: fdab565bb607

## [F-004] Assessments are by jurisdiction, not by line
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: Second paragraph and the formula bullets
- claim: in proportion to their market share in the affected jurisdiction and lines
- evidence: PACICC's 2010 guide, section 8, PDF pages 5 to 6: a separate assessment in each jurisdiction where the insolvent insurer wrote business, shared by direct written premium for protected policies there. It names no split by line.
- source_rank: 1
- proposed_action: Replace "in the affected jurisdiction and lines" with "for protected policies in the affected jurisdiction", in both places, and link https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf
- applied: false
- fingerprint: ae54b7ba47f0

## [F-005] Older claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- severity: minor
- status: open
- locus: The Canadian and general sections
- claim: Pre-funded models elsewhere; Assuris; that no Canadian fund uses risk-based assessment; the fund's capacity; OSFI and PACICC sharing information, and early resolution costing the fund less. The arithmetic in the example is right.
- evidence: The page cites no source for these claims, and none was opened for them in this pass.
- source_rank: 5
- proposed_action: Cite Assuris's own site and PACICC's research for these. Cut "which no Canadian fund uses" unless a source says it.
- applied: false
- fingerprint: 1d93508755aa

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- run_id: 2026-12-25T22:41Z/173e
- date: 2026-12-25
- status_set: in_review
- checks_run: The U.S. section is right against the source it cites. 2%, $500,000 and the net direct written premium basis are as printed. The Canadian part was read against PACICC and the Winding-up and Restructuring Act, and has two major errors.
- sources_checked: NAIC Model Act 540, sections 5 and 8, PDF pages 7 to 11, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf; PACICC, Coverage, membership, premium refunds and limits, sha256:4bd258d82e93f05a235874b2dbd47fb4e4d1fa144d297626a7f5b64800336274 — https://www.pacicc.ca/what-we-do/coverage/; PACICC, Guide to the Compensation Plan, 2010, section 8, PDF pages 5 to 6, sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf; Winding-up and Restructuring Act (Canada), Department of Justice XML, s. 161(1), sha256:a89cbbeb738a6f6541925efe648a7dee46c635894cc47279ba5decfdb24249b1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-11.xml

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-002/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-003/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-004/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: Applied. The new text was read against the source it links.

## [F-005/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: Applied. The new text was read against the source it links.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Membership, limits, priority, the assessment formula and its 1.5% cap, funding before or after a failure, and the 2024 capacity figures match their sources. The example recomputes to 2,340,000, about 0.56%. The U.S. section is unchanged since the pass that checked it.
- sources_checked: NAIC Model Act 540, sections 5 and 8, PDF pages 7 to 11, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf; PACICC, Coverage, membership, premium refunds and limits, sha256:4bd258d82e93f05a235874b2dbd47fb4e4d1fa144d297626a7f5b64800336274 — https://www.pacicc.ca/what-we-do/coverage/; PACICC, Guide to the Compensation Plan, 2010, section 8, PDF pages 5 to 6, sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf; Winding-up and Restructuring Act (Canada), Department of Justice XML, s. 161(1), sha256:a89cbbeb738a6f6541925efe648a7dee46c635894cc47279ba5decfdb24249b1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-11.xml; PACICC, Coverage, membership and limits, sha256:4bd258d82e93f05a235874b2dbd47fb4e4d1fa144d297626a7f5b64800336274 — https://www.pacicc.ca/what-we-do/coverage/; PACICC's 2010 guide, section 8, sha256:5f983f23846df2d2d36fdc6a8b20578b058eed910e3c96d2f9be30162b229441 — https://www.casact.org/sites/default/files/2021-03/6C_PACICC.pdf; Winding-up and Restructuring Act, Department of Justice XML, s. 161, sha256:a89cbbeb738a6f6541925efe648a7dee46c635894cc47279ba5decfdb24249b1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/W-11.xml; PACICC, Why Insurers Fail: Analyzing Failure Clusters, 2024, PDF page 7, sha256:58dd40bc61d548a4b4156026058b183d77b6d14e799579b22e4c9602c286a081 — https://www.pacicc.ca/wp-content/uploads/WIF-2024-Analyzing-Failure-Clusters.pdf; Assuris, about, sha256:c2afc000c855b62c36cacd40d531a948789ed57fcdec0a9a3b3fd12b8af89785 — https://assuris.ca/about-us/; SOA, The General Insurance Regulatory Environment, 2025, section 9.2, sha256:2820ae03f8988217aeb587e3eae3d819234ca440cc2699de51500256e2e6e6ab — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-regulatory.pdf; OSFI, Guide to Intervention, stages, sha256:ed8d2f848e1f56ec9ce286cf0d9f52c83c3feb1366df052e22e7c847e6e36df9 — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/guides-intervention/guide-intervention-federally-regulated-property-casualty-insurance-companies
