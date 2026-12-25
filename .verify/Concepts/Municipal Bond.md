---
target: Concepts/Municipal Bond.md
created: 2026-12-25
---

## [F-001] No source for the taxation of Canadian public bonds
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: trap card, Using U.S. features for a Canadian bond
- claim: Interest on Canadian provincial and municipal bonds is taxed.
- evidence: No official source read in this check states it for provincial and municipal bonds. The Canada Revenue Agency page on interest income (line 12100) lists no exemption for them, and the federal statute could not be opened. No source was found that contradicts the statement.
- source_rank: 5
- proposed_action: Reword to: "Canada has no general exemption of that kind, and provincial and municipal bonds yield more than Government of Canada bonds." Otherwise open the Income Tax Act or a provincial prospectus and cite it.
- applied: false
- fingerprint: 1c9abfde35d0

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Every formula and worked example was recalculated in code. The statements of fact were compared with the sources listed.
- sources_checked: Bank of Canada Staff Analytical Note 2018-30, introduction and the section on Alberta, sha256:b6830562f0f297b4b2d5c6f9dbc9ad8c08ad222f8bbc20b5465cdce3164b988b — https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc; Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf; Province of British Columbia, Local government long-term capital borrowing, joint and several liability, sha256:e7f2d659c3e06cf9a01460460c57fbce825d80f18afba4bccf753eeabf42cff7 — https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page no longer says how interest on Canadian provincial and municipal bonds is taxed. It says only that the exemption belongs to U.S. tax law, and that these bonds yield more than Government of Canada bonds.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the reworded trap card. The rest is unchanged since the last pass.
- sources_checked: Bank of Canada Staff Analytical Note 2018-30, introduction and the section on Alberta, sha256:b6830562f0f297b4b2d5c6f9dbc9ad8c08ad222f8bbc20b5465cdce3164b988b — https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/; Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc; Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf; Province of British Columbia, Local government long-term capital borrowing, joint and several liability, sha256:e7f2d659c3e06cf9a01460460c57fbce825d80f18afba4bccf753eeabf42cff7 — https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing
