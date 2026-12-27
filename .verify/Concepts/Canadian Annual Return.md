---
target: Concepts/Canadian Annual Return.md
created: 2026-10-18
---

## [F-001] MCT denominator named 'Base Solvency Buffer', a LICAT term
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T00:36Z/1567
- date: 2026-10-18
- severity: major
- status: open
- locus: MCT sub-bullet
- claim: The MCT calculation, showing Capital Available, Capital Required and the Base Solvency Buffer.
- evidence: OSFI Guideline A-4 (Dec 2017) p.3: 'For P&C insurers, the MICAT and the MCT guidelines define the capital requirement amount as the minimum capital required, while for life insurers the capital requirement amount is referred to as the Base Solvency Buffer in the LICAT.' A full-text search of the MCT guideline (2024) for 'base solvency buffer' returns 0 hits; its denominator is 'minimum capital required' = target-level capital required less the diversification credit, divided by 1.5 (§1.1.1-§1.1.2). OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets (December 2017), p.3, sha256:f68346b481f701b9a9ccac13cac872c8e7c009c96d2a7a51b66e523c00e6b1fa — https://www.casact.org/sites/default/files/2021-03/6C_OSFI_Target_Capital.pdf; OSFI, Minimum Capital Test Guideline (2024), Guideline A, §1.1.1, §1.1.2, sha256:ec08c0d9b998c17749d099bdc0e96aeb4508a912b9a5d4eb390335602b03fd0e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024
- source_rank: 1
- proposed_action: Name the MCT's denominator as the guideline does - minimum capital required (target-level capital required less the diversification credit, divided by 1.5); the ratio arithmetic is otherwise unaffected where the figure is a given input.
- applied: false
- fingerprint: ea5da7836673

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T00:50Z/dd77
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Applied: 'Base Solvency Buffer' renamed to the MCT's term, minimum capital required, per A-4 p.3: 'For P&C insurers, the MICAT and the MCT guidelines define the capital requirement amount as the minimum capital required, while for life insurers the capital requirement amount is referred to as the Base Solvency Buffer in the LICAT.' MCT 2024 §1.1.1: 'The MCT ratio is expressed as the capital available over the minimum capital required.' MCT sub-bullet now lists Capital Available, Capital Required and minimum capital required.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T00:50Z/dd77
- date: 2026-10-18
- status_set: in_review
- checks_run: denominator name against MCT 2024 §1.1.1-§1.2.1 and A-4 p.3; every changed line re-read; example ratio arithmetic recomputed in Python on the page's given inputs
- sources_checked: OSFI, Minimum Capital Test Guideline (2024), Guideline A, §1.1.1, §1.1.2, §1.2.1, sha256:ec08c0d9b998c17749d099bdc0e96aeb4508a912b9a5d4eb390335602b03fd0e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2024; OSFI Guideline A-4, Regulatory Capital and Internal Capital Targets (December 2017), p.3, sha256:f68346b481f701b9a9ccac13cac872c8e7c009c96d2a7a51b66e523c00e6b1fa — https://www.casact.org/sites/default/files/2021-03/6C_OSFI_Target_Capital.pdf
- note: F-001 resolved (denominator renamed). The rest of the page was not checked in this packet; in_review until it is.

## [F-002] Exhibits described in pre-IFRS 17 terms
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: major
- status: open
- locus: Supplementary exhibits
- claim: Premiums and claims by province; claims development paid and incurred
- evidence: PC2 pages 67.40-67.70 give insurance revenue, service expenses and results by province; PC3 page 60.45 gives net ultimate claims and paid, not incurred triangles
- proposed_action: Name the exhibits the 2023 forms hold
- applied: true
- fingerprint: 6be00f43a7a5

## [F-003] Who publishes the forms and data was wrong or unsourced
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: Filing paragraphs
- claim: CCIR and OSFI publish the instructions; the returns are publicly available
- evidence: The forms say approved by the CCIR; OSFI publishes the instructions; the open data covers federally regulated insurers
- proposed_action: State each role and limit the data to federal insurers
- applied: true
- fingerprint: ceb54f69cdf3

## [F-004] Worked example drew firm conclusions from one accident year
- entry_type: finding
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- severity: minor
- status: open
- locus: Claims development example
- claim: Reserves are biased, groups should be onerous and the actuary should have changed the method
- evidence: A judgment that no source states
- proposed_action: Word the points as what the pattern suggests
- applied: true
- fingerprint: 08af7faafa5c

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Applied: Name the exhibits the 2023 forms hold. Text re-read after the edit against the cited source.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Applied: State each role and limit the data to federal insurers. Text re-read after the edit against the cited source.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Applied: Word the points as what the pattern suggests. Text re-read after the edit against the cited source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new2
- run_id: 2026-12-23T23:37Z/6056
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Each page number and return read on the 2023 workbooks' contents pages; every should-agree entry read in Section IV; PC4 named as the MCT return in OSFI's instructions; both examples recomputed; the first example's conclusions are judgment and worded so
- sources_checked: PC1 Core Financial Statement Quarterly Return (2023 form), pages 20.11-20.22, sha256:1de8ae31f568e91557650a1e78720e2ea7e310953e91ba5210444bea212afae0 — https://www.casact.org/sites/default/files/2022-05/6c_irfs17_core.xlsx; PC2 Supervisory Quarterly Return (2023 form), contents and pages 60.25, 60.80 and 80.25, sha256:80070b06f101a632278aaa3407c646c0ae7c5062be3925266490c8bc8daf4251 — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_qrt.xlsx; PC3 Supervisory Annual Return (2023 form), contents and pages 60.35, 60.45 and 60.90, sha256:96f48370b9b23d5ab8a92beb1d4c40d9601362672640c84905ff671b2bd0522d — https://www.casact.org/sites/default/files/2022-05/6c_pc_irfs17_an.xlsx; OSFI, Property and casualty insurance return (2026), Section IV detailed instructions, pages 20.10-20.60, 60.25, 60.35, 60.45, 60.80, 60.90 and 80.25, sha256:b1d34dc1b5a97674e1837aedd8716633b5446c24a07d7ecec5a976642a4b6e7a — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-iv-detailed-instructions; OSFI, Property and casualty insurance return (2026), Section II filing requirements, sha256:b5c45bfe49e8b1812f9ba43cca74414282cb62a7f0f84eb90578fc205753c179 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-insurance-return-section-ii-filing-requirements; OSFI, Reporting requirements for P&C insurance companies, filing table, sha256:4c4f1e23ebc20595298ede61f55b64ea7a3806ddb44bbfd18337aaf1197256b8 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/reporting-requirements-property-casualty-insurance-companies; OSFI, PC4 instructions, Minimum Capital Test and Branch Adequacy of Assets Test (2026), introduction, sha256:1d6592328833e3b062882f99c5007c8c4be166372a802f6a94600de7e5532057 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/pc-minimum-capital-test-branch-adequacy-assets-test-pc4-instructions-0; OSFI, Property and casualty companies dataset (Open Government Portal), resource list, sha256:31d1a6f116b352cf4b8ebbf5ea1b614923f4e9b8655386c3811a4b939b70e170 — https://open.canada.ca/data/en/dataset/4c6c515f-7c44-4bb6-ab56-c5f79f75f705; MSA Research, Legend of P&C KPIs and Descriptions (September 2023), p. 1, sha256:d1b4765b82bbf76c0b6e7be6fedac5104c6d71e5c7c7352218699662c26ef61b — https://www.msaresearch.com/wp-content/uploads/2023/09/MSA-Legend-of-PC-KPI-descriptions-1.pdf; OSFI, Minimum Capital Test guideline (2026), sections 1.1.1, 1.2.1, 4.2.1, 4.2.2 and 8.1, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026
