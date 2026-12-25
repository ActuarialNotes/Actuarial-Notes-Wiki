---
target: questions/exam-f1fie/f1fie-an-207.md
created: 2026-12-25
---

## [F-001] The cited fact sheet does not state joint and several liability
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: option B and the Source line
- claim: Bonds of the Municipal Finance Authority rest on the joint and several liability of many local governments.
- evidence: Fact Sheet 13 describes the debt reserve fund and the power to tax, but it does not use the phrase. The Province of British Columbia page on long-term capital borrowing does state joint and several liability.
- source_rank: 1
- proposed_action: Add to the Source line: Province of British Columbia, "Local government long-term capital borrowing", https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing
- applied: false
- fingerprint: 0def3a4f78d1

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited sources were opened.
- sources_checked: CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc; Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf; Province of British Columbia, Local government long-term capital borrowing, joint and several liability, sha256:e7f2d659c3e06cf9a01460460c57fbce825d80f18afba4bccf753eeabf42cff7 — https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The Province of British Columbia page is now cited. It opens, and it says that the security issuing bylaw provides regional joint and several liability.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the source for joint and several liability. The rest is unchanged since the last pass.
- sources_checked: CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc; Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf; Province of British Columbia, Local government long-term capital borrowing, joint and several liability, sha256:e7f2d659c3e06cf9a01460460c57fbce825d80f18afba4bccf753eeabf42cff7 — https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing
