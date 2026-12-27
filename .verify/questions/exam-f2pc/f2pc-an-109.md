---
target: questions/exam-f2pc/f2pc-an-109.md
created: 2026-12-23
---

## [F-001] Reconciliation presented without saying it is reasoned
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part c
- claim: A set reconciliation from PC1 to PC3
- evidence: The forms give the net undiscounted basis of 60.35 and 60.45 and the gross basis of 20.14, but no reconciliation
- proposed_action: Say the forms do not set it out and credit any answer that explains the differences
- applied: true
- fingerprint: c4f7234173a9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:28Z/f830
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Development recomputed by year; excess/(deficiency) formula and net undiscounted basis read
- sources_checked: PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx; PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx; OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions; IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Applied: Say the forms do not set it out and credit any answer that explains the differences. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:29Z/0fff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Development recomputed by year; excess/(deficiency) formula and net undiscounted basis read
- sources_checked: PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx; PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx; OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions; IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued), paragraphs 2, 24, 33-35, 103 and B61-B66, sha256:25eef30a7e3b2fe68d57a1e3058da659e71f506d0818bb1d623941d02c25c1e2 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html
