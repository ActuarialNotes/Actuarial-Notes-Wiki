---
target: Concepts/Initial Public Offering.md
created: 2026-12-25
---

## [F-001] The newer exemption for listed issuers is missing
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: Private placements, the exemption table
- claim: Four common exemptions, taken from a 2016 summary.
- evidence: All four rows agree with NI 45-106 as consolidated to September 19, 2025: accredited investor (2.3), family, friends and business associates (2.5), offering memorandum with limits for individuals (2.9) and minimum amount of $150,000 in cash, not an individual (2.10). Part 5A, the listed issuer financing exemption, is newer, and section 5A.2 needs the issuer to have been a reporting issuer for 12 months.
- proposed_action: Cite the instrument in place of the summary. Optional row: "Listed issuer financing | Any buyer, from a company already listed and reporting for 12 months, up to a yearly limit".
- applied: false
- fingerprint: 459f4844b3a7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read the whole page against the sources and recomputed every example and table figure in code.
- sources_checked: Torys, Initial Public Offerings in Canada (2026), https://www.torys.com/-/media/project/zenith-tenant/zenith-site/pdf/business-law-guides/2026/initial-public-offerings-in-canada.pdf; National Instrument 45-106, consolidated to September 19, 2025, https://fcnb.ca/sites/default/files/2026-07/45-106-NI-CONS-2025-09-19-E.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The listed issuer exemption is in the table and the instrument is cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. Net proceeds, money left on the table and the rights issue recomputed. Steps, commissions of 4% to 7%, bought deal and exemptions checked.
- sources_checked: Torys, Initial Public Offerings in Canada (2026), sha256:01ad29207da6a974731bfd9a5f909ae99ac91a1f4e6765750b352ddaf9135cc9 — https://www.torys.com/-/media/project/zenith-tenant/zenith-site/pdf/business-law-guides/2026/initial-public-offerings-in-canada.pdf; National Instrument 45-106, consolidated to September 19, 2025, sections 2.10 and 5A.2, sha256:ec0a065118260c3406d183f1ef547274dbe7d359ca268cf6e8e1539817e116b1 — https://fcnb.ca/sites/default/files/2026-07/45-106-NI-CONS-2025-09-19-E.pdf
