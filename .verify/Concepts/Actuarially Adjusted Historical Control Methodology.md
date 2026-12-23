---
target: Concepts/Actuarially Adjusted Historical Control Methodology.md
created: 2026-12-23
---

## [F-001] Wrong reason given for excluding members with HIV/AIDS
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Who is measured, step 2
- claim: Members with HIV/AIDS are excluded because their claims would break the comparison.
- evidence: SOA Paper 6, Appendix 1, says they are excluded because privacy makes it difficult for a vendor to receive complete data or manage the member, and that their claims may follow a reasonably regular pattern.
- source_rank: 3
- proposed_action: Give incomplete data as the reason.
- applied: true
- fingerprint: 37f933d12b37

## [F-002] Sensitivity table credits one change with the effect of two
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Sensitivity to the choices, row 1
- claim: Dropping the continuous eligibility rule alone raises first-year savings by 40.5%.
- evidence: In SOA Paper 8, Table 7, the 40.5% case removes both the continuous eligibility rule and the three-month wait after a chronic condition is identified.
- source_rank: 3
- proposed_action: Name both rules in the row.
- applied: true
- fingerprint: 450875b54b6a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Give incomplete data as the reason.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Name both rules in the row.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Formula and method read against Papers 6 and 8; every sensitivity figure checked against Paper 8; example recomputed; risk-score adjustment read in Paper 7; page dates the study to 2006.
- sources_checked: SOA (Duncan), Paper 6: An Actuarial Method for Evaluating Disease Management Outcomes (2005), pp.2-14, 17-21 — https://www.soa.org/globalassets/assets/files/research/projects/paper6-actuarial-methodology-for-evaluating-dm.pdf (sha256 943308be7017615515b160824e6e24f644465dce855b4a88b9572d3ceb99e03a); SOA (Duncan, Owen, Dove), Paper 8: Testing Actuarial Methods for Evaluating Disease Management Savings Outcomes (2006), base case and Tables 5-6; summary table — https://www.soa.org/globalassets/assets/files/research/projects/paper_8_testingactuarial-methods.pdf (sha256 de33af8c548d570d91ce30895b230ae0a85afbc273f7306fcb062b616376d3ff); SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.4-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75); SOA (Bachler, Duncan, Juster), Paper 7: A Comparative Analysis of Chronic and Non-Chronic Insured Commercial Member Cost Trends (2005), pp.17-18 and conclusions — https://www.soa.org/globalassets/assets/files/research/projects/paper7_duncan-paper_final.pdf (sha256 2b5486834815eb27af6291ce95b0864e9c446b20d775de5d6d2c6bc9089df708)

## [F-003] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Sensitivity to the choices
- claim: Each result changes one choice, and members who move between groups take their cost with them and distort both trends.
- evidence: One of the alternatives in SOA Paper 8 changes two rules. The paper says movement between groups can bias the trend and doesn't describe members taking their cost with them.
- source_rank: 3
- proposed_action: Describe the alternatives and the bias as the paper does.
- applied: true
- fingerprint: c1d050194d1d

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page. Describe the alternatives and the bias as the paper does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: SOA (Duncan), Paper 6: An Actuarial Method for Evaluating Disease Management Outcomes (2005), pp.2-14, 17-21 — https://www.soa.org/globalassets/assets/files/research/projects/paper6-actuarial-methodology-for-evaluating-dm.pdf (sha256 943308be7017615515b160824e6e24f644465dce855b4a88b9572d3ceb99e03a); SOA (Duncan, Owen, Dove), Paper 8: Testing Actuarial Methods for Evaluating Disease Management Savings Outcomes (2006), base case and Tables 5-6; summary table — https://www.soa.org/globalassets/assets/files/research/projects/paper_8_testingactuarial-methods.pdf (sha256 de33af8c548d570d91ce30895b230ae0a85afbc273f7306fcb062b616376d3ff); SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.4-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75); SOA (Bachler, Duncan, Juster), Paper 7: A Comparative Analysis of Chronic and Non-Chronic Insured Commercial Member Cost Trends (2005), pp.17-18 and conclusions — https://www.soa.org/globalassets/assets/files/research/projects/paper7_duncan-paper_final.pdf (sha256 2b5486834815eb27af6291ce95b0864e9c446b20d775de5d6d2c6bc9089df708)
