---
target: Concepts/Public Auto Insurance.md
created: 2026-12-24
---

## [F-001] British Columbia's second formula was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- severity: minor
- status: open
- locus: Effect on group insurance, table
- claim: ICBC's income benefit is 90% of net income.
- evidence: It is the larger of 90% of net income and 75% of gross weekly earnings up to $740 a week, less other benefits. Read: British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2 — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf
- applied: false
- fingerprint: 1162be1e9a93

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now gives the second formula and the order of the calculation.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:45Z/4bb0
- date: 2026-12-24
- status_set: in_review
- checks_run: The section on group insurance was checked in full and is supported. The older sections on the public model, rate setting and capital name no source and were not checked.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf; Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en; Saskatchewan, Automobile Accident Insurance Act, sections 138 and 201, sha256:ce46af5e020f3cb4d321588f0dd22927c0db75e355873a1d6da07cda28b9850a — https://publications.saskatchewan.ca/api/v1/products/388/formats/417/download; Ontario, O. Reg. 34/10, Statutory Accident Benefits Schedule, sections 4, 7 and 47, consolidation from 1 July 2026, sha256:ee40e233fe97336bedf0e8999a8cfd5af69cf0303501ce0c2ba5cd706859b2cf — https://www.ontario.ca/laws/regulation/100034; Québec, Automobile Insurance Act, chapter A-25, sections 51, 83.2 and 83.58, as published by the SAAQ in 2020, sha256:4d81244603e612ff5924e8036cfc598c9b95b654b6ec1099ee19c89327b65b6c — https://saaq.gouv.qc.ca/blob/saaq/documents/publications/consultation/act-automobile-insurance-2020.pdf

## [F-002] The second formula left out the group benefit it subtracts
- entry_type: finding
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/500a
- date: 2026-12-24
- severity: minor
- status: open
- locus: Effect on group insurance, paragraph after the table
- claim: The second formula is 75% of average gross weekly earnings, up to $740 a week, and the group benefit is subtracted after the larger amount is found.
- evidence: Section 3 (3) of B.C. Reg. 60/2021 is the lesser of $740 a week and 75% of gross weekly earnings less other disability compensation, so the group benefit comes off inside the formula and before the $740 limit. Section 3 (2) gives the larger of that and the benefit determined under the rest of the regulation, and section 122 (2) of the act then limits payment to the excess over other compensation. The regulation doesn't say whether the 90% amount is compared before or after that reduction. ICBC's guide compares the full amounts first. Read: B.C. Reg. 60/2021, sections 2 and 3 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; Insurance (Vehicle) Act, section 122 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2 — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf
- source_rank: 1
- applied: true
- fingerprint: a7695a3b90c0

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/ffdc
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The page now gives the formula as the regulation does, says it can be read two ways, and says the example follows ICBC's guide.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f1gb
- run_id: 2026-12-24T04:19Z/ffdc
- date: 2026-12-24
- status_set: in_review
- checks_run: Second check of the paragraph on the second formula, which was then rewritten by this checker. The rewrite needs a check by someone else. The rest of the page was not read again.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Enhanced Accident Benefits Regulation, B.C. Reg. 59/2021, sections 18 and 19, current to 15 December 2026, sha256:a0be06f90223eba7913f46ad72612006e5a92eb4db4bf93129ff60e4a9d4bc0c — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/59_2021; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf; Manitoba Public Insurance Corporation Act, C.C.S.M. c. P215, sections 111, 136 and 194, sha256:f4bb2e6aaec31f5cfda971ce74d5fdaba49b416784db384792a4e798064d233c — https://web2.gov.mb.ca/laws/statutes/ccsm/p215.php?lang=en; Saskatchewan, Automobile Accident Insurance Act, sections 138 and 201, sha256:ce46af5e020f3cb4d321588f0dd22927c0db75e355873a1d6da07cda28b9850a — https://publications.saskatchewan.ca/api/v1/products/388/formats/417/download; Ontario, O. Reg. 34/10, Statutory Accident Benefits Schedule, sections 4, 7 and 47, consolidation from 1 July 2026, sha256:ee40e233fe97336bedf0e8999a8cfd5af69cf0303501ce0c2ba5cd706859b2cf — https://www.ontario.ca/laws/regulation/100034; Québec, Automobile Insurance Act, chapter A-25, sections 51, 83.2 and 83.58, as published by the SAAQ in 2020, sha256:4d81244603e612ff5924e8036cfc598c9b95b654b6ec1099ee19c89327b65b6c — https://saaq.gouv.qc.ca/blob/saaq/documents/publications/consultation/act-automobile-insurance-2020.pdf

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- date: 2026-12-24
- status_set: in_review
- checks_run: The rewritten paragraph on British Columbia's second formula was checked by an agent that didn't write it. It agrees with section 3 of the regulation and with ICBC's guide, and the example follows the guide: 3,510 - 3,000 = 510. The page stays in review only because its older sections name no source and were not checked.
- sources_checked: British Columbia, Insurance (Vehicle) Act, R.S.B.C. 1996, c. 231, section 122, current to 15 December 2026, sha256:53bb3c84778511a1858942cd307370f3e9c0cf863cf9a26f1e8b02190af2176d — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96231_01; British Columbia, Income Replacement and Retirement Benefits Regulation, B.C. Reg. 60/2021, sections 2 and 3, current to 15 December 2026, sha256:1c0e45a62000e122a0696272365fd3f7b75454d8ef27c02d9e5df6c7280c02a8 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/60_2021; ICBC, Your guide to Enhanced Accident Benefits (2026), Section 2, sha256:e059046a3f0e7cf6841305db7e7d193e4a291c8ebf8f400adc5cc913cfd3cc0b — https://www.icbc.com/assets/en/e8k4Hx5iP61FewKpuQJOW/your-guide-enhanced-accident-benefits.pdf
