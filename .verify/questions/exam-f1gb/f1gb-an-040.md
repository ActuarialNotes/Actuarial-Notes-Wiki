---
target: questions/exam-f1gb/f1gb-an-040.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the stem before the answer was read. Manitoba 4,140 and 0; British Columbia 240 and 3,900. ICBC's own example with a group plan takes 90% of net income and subtracts the group benefit. The alternate formula in section 3 of B.C. Reg. 60/2021 was read; ICBC picks the formula before it subtracts, so the answer stands.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Income replacement benefits brochure, example with an employer group benefit plan, sha256:31145388a9a6f296e9c31f09a4893d9b539583b071489985c314c2c45bb583dc — https://icbc.com/assets/en/Qbk6O5BfS1KX2K3MhyTnd/income-replacement-benefits-brochure.pdf; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf; Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en

## [F-001] The answer depends on a reading the question didn't state
- entry_type: finding
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/500a
- date: 2026-12-24
- severity: major
- status: open
- locus: stem; parts a and b, British Columbia
- claim: The auto insurer pays $240 a month.
- evidence: With $6,000 gross, $4,600 net and a $3,900 group benefit, comparing the full amounts first gives 4,140 - 3,900 = $240. Reducing the 90% amount before the comparison gives the larger of $240 and 0.75 x 6,000 - 3,900 = $600 (138.46 a week, under the $740 limit). Section 3 (3) of B.C. Reg. 60/2021 is the lesser of $740 a week and 75% of gross weekly earnings less other disability compensation, so the group benefit comes off inside the formula and before the $740 limit. Section 3 (2) gives the larger of that and the benefit determined under the rest of the regulation, and section 122 (2) of the act then limits payment to the excess over other compensation. The regulation doesn't say whether the 90% amount is compared before or after that reduction. ICBC's guide compares the full amounts first. Read: B.C. Reg. 60/2021, sections 2 and 3 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; Insurance (Vehicle) Act, section 122 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2 — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf
- source_rank: 1
- applied: true
- fingerprint: 3d923a8adc78

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/ffdc
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The stem now leaves out the second formula, so $240 is the only answer. The solution shows the $600 reading and why ICBC's guide gives $240.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/ffdc
- date: 2026-12-24
- status_set: in_review
- checks_run: Both readings computed: $240 and $600. The stem and solution were then edited by this checker, and need a check by someone else.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Income replacement benefits brochure, example with an employer group benefit plan, sha256:31145388a9a6f296e9c31f09a4893d9b539583b071489985c314c2c45bb583dc — https://icbc.com/assets/en/Qbk6O5BfS1KX2K3MhyTnd/income-replacement-benefits-brochure.pdf; Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The changed stem and the paragraph on the second formula were written by another agent and checked here against section 3 of B.C. Reg. 60/2021 and ICBC's guide. 0.75 x 6,000 - 3,900 = 600 a month, or 138.46 a week, under the 740 limit. By the guide, 4,140 is more than 740 a week (3,206.67 a month), and 4,140 - 3,900 = 240. Both readings are stated fairly, and the stem now leaves one answer.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf; ICBC, Income replacement benefits brochure, example with an employer group benefit plan, sha256:31145388a9a6f296e9c31f09a4893d9b539583b071489985c314c2c45bb583dc — https://icbc.com/assets/en/Qbk6O5BfS1KX2K3MhyTnd/income-replacement-benefits-brochure.pdf; Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en
