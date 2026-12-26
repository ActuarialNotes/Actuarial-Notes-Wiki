---
target: Concepts/Individual Pension Plan.md
created: 2026-12-24
---

## [F-001] CRA conditions of March 2021 are missing
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: minor
- status: open
- locus: Section "Rules made for IPPs"
- claim: The table of rules made for IPPs leaves out the CRA's Newsletter 21-1.
- evidence: CRA Newsletter 21-1 (March 15, 2021) imposes two conditions under Income Tax Act 147.1(5) on these plans. While the defined benefit provision has excess surplus, contributions to a money purchase provision for the members are allowed only out of that surplus. And a plan with defined benefit past service for specified individuals is treated as designated if it would be one with money purchase credits counted.
- source_rank: 1
- proposed_action: Add a row for each condition, citing Newsletter 21-1.
- applied: false
- fingerprint: 4f22edeec1cc

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Whole page read. Each rule, limit and date compared with the Act, the Regulations and the CRA document cited, and every example worked again from its inputs.
- sources_checked: Justice Canada, Income Tax Regulations, 8300(1), 8304(10), 8515(5)-(8), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Justice Canada, Income Tax Act, 147.3(3), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html; Canada Revenue Agency, Newsletter 21-1, Additional Conditions Applicable to Individual Pension Plans and Designated Plans, conditions 1 and 2, sha256:8ebfdbdeed518bfa010b339db20b7f7cf83df6900d71ef9f089a88ffee7cb807 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Both conditions are in the table and match the newsletter: money purchase contributions only from excess surplus, and deemed designation. March 2021 is its date.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The two new rows and the sentence under them, against Newsletter 21-1 in full. The rest has not changed.
- sources_checked: Justice Canada, Income Tax Regulations, 8300(1), 8304(10), 8515(5)-(8), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Justice Canada, Income Tax Act, 147.3(3), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html; Canada Revenue Agency, Newsletter 21-1, Additional Conditions Applicable to Individual Pension Plans and Designated Plans, conditions 1 and 2, sha256:8ebfdbdeed518bfa010b339db20b7f7cf83df6900d71ef9f089a88ffee7cb807 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html
