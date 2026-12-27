---
target: questions/exam-f1fie/f1fie-an-205.md
created: 2026-12-25
---

## [F-001] The link to the Bank of Canada note did not open
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The link to Staff Analytical Note 2018-30 is a PDF address, wp-content/uploads/2018/09/san2018-30.pdf.
- evidence: The PDF address returned "not found" in this check. The note opens at the Bank of Canada page of the same number, and it supports statement D: provincial bonds are issued through an underwriting syndicate without a pre-announced schedule.
- source_rank: 1
- proposed_action: Change the link to https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/
- applied: false
- fingerprint: 0c706f522a53

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited sources were opened.
- sources_checked: CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds; Bank of Canada Staff Analytical Note 2018-30, introduction and the section on Alberta, sha256:b6830562f0f297b4b2d5c6f9dbc9ad8c08ad222f8bbc20b5465cdce3164b988b — https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The new link opens, and the note supports statement D.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the Bank of Canada link and of the passage on how bonds are issued. The rest is unchanged since the last pass.
- sources_checked: CMHC, Guarantee of Canada Mortgage Bonds, text of the guarantee, sha256:cf8e257779a3371b308618acc220f9dd717866a21cb0e202a26de710a280e6c3 — https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/securitization/canada-mortgage-bonds/canada-mortgage-and-housing-corporations-guarantee-of-canada-mortgage-bonds; Bank of Canada Staff Analytical Note 2018-30, introduction and the section on Alberta, sha256:b6830562f0f297b4b2d5c6f9dbc9ad8c08ad222f8bbc20b5465cdce3164b988b — https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc
