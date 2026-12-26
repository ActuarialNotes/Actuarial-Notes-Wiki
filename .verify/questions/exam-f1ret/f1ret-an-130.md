---
target: questions/exam-f1ret/f1ret-an-130.md
created: 2026-12-24
---

## [F-001] Relief on the contribution left conditional
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: nit
- status: open
- locus: Part c, last paragraph
- claim: The page says he gets relief "only to the extent the contribution he makes to the plan is deductible".
- evidence: All of the service bought is after 1989, so Income Tax Act 147.2(4)(a) lets him deduct the whole contribution. The withdrawal and the deduction offset. The conclusion that the direct transfer is simpler holds.
- source_rank: 1
- proposed_action: Say that the contribution is deductible, because the service is after 1989, so the withdrawal and the deduction offset.
- applied: false
- fingerprint: d89e5de108ba

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem alone before the answer was read; every figure worked in code. Rules, limits and time limits read in the Act, the Regulations and the CRA documents cited. Answer, distractors and links agree.
- sources_checked: Justice Canada, Income Tax Regulations, 8303(2)-(3), (6), 8307(2)-(4), 8402(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, Guide T4104, Past Service Pension Adjustment, certification formula, sha256:72383417c03712b402ae0ae156a7a1d00e6af1024b4caa31e8f4e1a426dfd92b — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: Part c now says the contribution is deductible because the service is after 1989, so the deduction offsets the income. 147.2(4)(a)(i) says so.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part c against 147.2(4)(a). 41,000 less 15,350 is 25,650. The rest has not changed.
- sources_checked: Justice Canada, Income Tax Regulations, 8303(2)-(3), (6), 8307(2)-(4), 8402(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, Guide T4104, Past Service Pension Adjustment, certification formula, sha256:72383417c03712b402ae0ae156a7a1d00e6af1024b4caa31e8f4e1a426dfd92b — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4104/past-service-pension-adjustment-guide.html; Justice Canada, Income Tax Act, 147.2(4)(a), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml
