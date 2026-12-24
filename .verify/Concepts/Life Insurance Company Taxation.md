---
target: Concepts/Life Insurance Company Taxation.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Section 807(d), the 2.09%, 2.45% and 9.2% rates, 180 months and 70% read. Regulation 1404(3), the additional tax in section 123.6, subsections 138(3), 138(5) and 140(1) read. All four examples recomputed. The combined rates by province are a finding.
- sources_checked: Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; PwC Canada, Insurance industry: Key tax rates and updates 2026, p. 13, sha256:e4d4c60d5d1f3d2442144418619170b7bd2b44819d74aad0bf75024bacb91450 — https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf; 26 U.S.C. section 807(d), sha256:892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831 — https://www.law.cornell.edu/uscode/text/26/807; 26 U.S.C. section 848(a) and (c), sha256:0dee3f59b99d57d067a71197c568a3aa94fb869c5aa23531429c58e0ec4efdba — https://www.law.cornell.edu/uscode/text/26/848; 26 U.S.C. section 812, company share, sha256:bfdbcec2769903abf487404fb2d1285a9d31d85abcd14aee08e978d0bdb3a206 — https://www.law.cornell.edu/uscode/text/26/812; Frasca and LaSorella, Embedded Value: Practice and Theory (2009), sections 1, 2.2, 2.6 and 4 and appendix, sha256:2c9a6abef31e4f54a75c99dc79875b3a490b2527a7730e0d2efa52e24f5f3392 — https://www.soa.org/globalassets/assets/library/journals/actuarial-practice-forum/2009/march/apf-2009-03-frasca-lasorella.pdf

## [F-001] The range of combined tax rates is too narrow
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Canadian taxation, first paragraph
- claim: The combined federal and provincial rate is roughly 26% to 27% depending on the province.
- evidence: The federal rate is 15%, and general provincial rates run from 8% in Alberta to 15% in Prince Edward Island, so the combined rate runs from 23% to 30%. PwC's table gives 23% in Alberta, 26.5% in Ontario and Québec, and 29% in New Brunswick and Nova Scotia.
- proposed_action: Say 'from 23% to about 30%, and 26.5% in Ontario and Québec'.
- applied: false
- fingerprint: fb73bcd5fb2a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now gives 23% in Alberta to 30% in Newfoundland and Labrador and Prince Edward Island, and 26.5% in Ontario and Québec, as in the table.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The one changed passage read against the 2026 table of combined rates: 23%, 26.5% and 30% in the provinces named. The rest was checked in the last pass and has not changed.
- sources_checked: Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; PwC Canada, Insurance industry: Key tax rates and updates 2026, p. 13, sha256:e4d4c60d5d1f3d2442144418619170b7bd2b44819d74aad0bf75024bacb91450 — https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf; 26 U.S.C. section 807(d), sha256:892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831 — https://www.law.cornell.edu/uscode/text/26/807; 26 U.S.C. section 848(a) and (c), sha256:0dee3f59b99d57d067a71197c568a3aa94fb869c5aa23531429c58e0ec4efdba — https://www.law.cornell.edu/uscode/text/26/848; 26 U.S.C. section 812, company share, sha256:bfdbcec2769903abf487404fb2d1285a9d31d85abcd14aee08e978d0bdb3a206 — https://www.law.cornell.edu/uscode/text/26/812; Frasca and LaSorella, Embedded Value: Practice and Theory (2009), sections 1, 2.2, 2.6 and 4 and appendix, sha256:2c9a6abef31e4f54a75c99dc79875b3a490b2527a7730e0d2efa52e24f5f3392 — https://www.soa.org/globalassets/assets/library/journals/actuarial-practice-forum/2009/march/apf-2009-03-frasca-lasorella.pdf

## [C-003] Sources this pass carried from the last one
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: I opened the PwC table, the Act and the Regulations. The three sections of 26 U.S.C. and the Frasca and LaSorella paper were read in the earlier pass, for passages that have not changed, and I did not reopen them.
