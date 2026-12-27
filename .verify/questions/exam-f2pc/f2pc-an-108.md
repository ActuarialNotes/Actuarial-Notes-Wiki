---
target: questions/exam-f2pc/f2pc-an-108.md
created: 2026-12-23
---

## [F-001] The two amounts must agree under OSFI's instructions
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: major
- status: open
- locus: Stem and Part b
- claim: The comparison was presented without saying the amounts should be equal, or that the business is under the PAA
- evidence: OSFI 2026 instructions, page 60.45 line 299: should equal 20.14 columns 10, 12 and 16 less 20.18 columns 10, 12 and 16; columns 12 and 16 are for PAA contracts
- proposed_action: State the requirement, the PAA assumption and the 231.0 against 226.0 comparison
- applied: true
- fingerprint: b1c0c8254a00

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Both totals recomputed; lines, columns and the required equality read
- sources_checked: PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx; PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx; OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: State the requirement, the PAA assumption and the 231.0 against 226.0 comparison. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Both totals recomputed; lines, columns and the required equality read
- sources_checked: PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx; PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx; OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions
