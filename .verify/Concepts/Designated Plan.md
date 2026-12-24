---
target: Concepts/Designated Plan.md
created: 2026-12-24
---

## [F-001] Deemed designation since March 2021 is missing
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: minor
- status: open
- locus: Section "Staying in and getting out"
- claim: The page gives the 50% test on defined benefit credits alone.
- evidence: CRA Newsletter 21-1 (March 15, 2021) imposes two conditions under Income Tax Act 147.1(5) on these plans. A plan that has provided defined benefit past service to specified individuals is deemed designated for the funding rules when it would pass the 8515(1) test with defined benefit and money purchase credits counted together. It stays so unless the Minister waives it.
- source_rank: 1
- proposed_action: Add a bullet with this rule, citing Newsletter 21-1.
- applied: false
- fingerprint: 6cbae9d1319e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Whole page read. Each rule, limit and date compared with the Act, the Regulations and the CRA document cited, and every example worked again from its inputs.
- sources_checked: Justice Canada, Income Tax Regulations, 8515(1)-(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html; Canada Revenue Agency, Newsletter 21-1, Additional Conditions Applicable to Individual Pension Plans and Designated Plans, conditions 1 and 2, sha256:8ebfdbdeed518bfa010b339db20b7f7cf83df6900d71ef9f089a88ffee7cb807 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The bullet gives both parts of condition 2: defined benefit past service for specified individuals, and a test counting defined benefit and money purchase credits together.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The new bullet against Newsletter 21-1, condition 2, and Regulation 8515(1)-(3). The rest has not changed.
- sources_checked: Justice Canada, Income Tax Regulations, 8515(1)-(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, MP, DB, RRSP, DPSP, ALDA, TFSA limits, YMPE and the YAMPE (December 1, 2026), table of limits, sha256:54c470f7c3bacd648baea3c25dd51dbcea69f142daf94393934ca02014ae56c3 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html; Canada Revenue Agency, Newsletter 21-1, Additional Conditions Applicable to Individual Pension Plans and Designated Plans, conditions 1 and 2, sha256:8ebfdbdeed518bfa010b339db20b7f7cf83df6900d71ef9f089a88ffee7cb807 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/newsletters-technical-manual/no-21-1.html
