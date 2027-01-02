---
target: Concepts/Pearson Residual.md
created: 2027-01-02
---

## [F-001] The divisor leaves out the scale parameter
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- severity: minor
- status: open
- locus: first paragraph, sentences 1 and 2
- claim: A Pearson residual is divided by the standard deviation the model implies for that cell, and for the over-dispersed Poisson model that divisor is the square root of m.
- evidence: Shapland's formula 3.5, as corrected in his errata, gives the variance of a cell as phi times m^z, so the over-dispersed Poisson standard deviation is the square root of phi m. Formula 3.16 (printed p.11) divides by the square root of m^z only and calls the result the unscaled Pearson residual. The two agree only when phi = 1. The formulas and the example on the page are right.
- source_rank: 2
- proposed_action: Say the divisor is the model's standard deviation without the scale parameter phi.
- applied: false
- fingerprint: 47b2bbfbcf84

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: First check of this page. Unscaled residual (3.16), scale parameter (3.17) with 2n - 1 parameters from the errata, scaled (3.20), hat matrix (3.21), standardized (3.24) and its use to approximate phi (3.25), pseudo value (3.18), the absolute value for negative fitted values (4.4, 4.5), zero corner residuals and the reasons given for preferring Pearson residuals, all against Shapland. Recomputed the example from its stated fitted values and leverage: 1.643, 3.000, 2.472, 84.1 and 1,242.9.
- sources_checked: Shapland, Using the ODP Bootstrap Model: A Practitioner's Guide (CAS Monograph 4, 2016), §3.2 printed pp.11-14 (PDF pp.19-22), §4.1 formulas 4.4-4.5 printed p.21 (PDF p.29), §4.7.1 printed p.28 (PDF p.36), sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf; Shapland, Monograph 4 Errata, p.1 (formula 3.5: variance = phi m^z; number of parameters 2n - 1), sha256:0ed7707772c959ff87c1f424bcd5793af45b149edf3313ed5f157b82eb28efa8 — https://www.casact.org/sites/default/files/2021-02/Errata-ODP-Bootstrap-Monograph_4.pdf
- note: One minor issue open: the opening calls the square root of m the model's standard deviation, which leaves out phi. The example's full triangle is not printed, so its fitted values and the 0.558 leverage were taken as given.
