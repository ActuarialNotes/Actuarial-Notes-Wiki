---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:c3697af596eaf97e58e7fea9b209318e5ecd9a2abd3b1f98677e28ab9580455e
  sources:
    - "Justice Canada, Income Tax Act, 147.1(2)-(3), (11)-(13), 147.2(2), 172(3), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, Guide T4099, Registered Pension Plans, responsibilities, registration, returns, sha256:c96ad418b1d47f7331b076dbf3c298a156524f6838425dedd219a173719fa1db — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4099/registered-pension-plan-guide.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Canada Revenue Agency.md
---

The **Canada Revenue Agency** (CRA) is the federal body that administers the [[Income Tax Act]]. Its Registered Plans Directorate registers pension plans, approves employer contributions to defined benefit provisions, and checks that plans keep to the tax rules.

The Directorate has no say in members' minimum rights, such as [[Vesting|vesting]] or solvency funding. Those belong to the [[Pension Regulator|pension regulator]] of the plan's jurisdiction. A plan normally answers to both.

> [!example]- Which body does this administrator need to deal with? {Example}
> The administrator of an Ontario defined benefit plan wants to (i) improve the accrual rate, (ii) have a new valuation's contributions accepted as deductible and (iii) extend the time to fund a solvency deficiency.
>
> > [!answer]-
> > - The amendment goes to both. The CRA tests it against the tax limits, and the provincial regulator tests it against the pension standards.
> > - Deductibility is the CRA's decision. The employer's contribution to a defined benefit provision is deductible only if the Minister has approved the actuary's recommendation.
> > - Solvency funding is set by provincial law, so an extension is a question for the provincial regulator.

## What it publishes

The law is the Act and the Income Tax Regulations. The CRA's own documents explain how it reads them.

| Document | What it is for |
| :--- | :--- |
| Information circular, such as IC72-13R on pension plans | Administrative procedures and general positions |
| Registered Plans Directorate newsletter | A policy or administrative decision on one subject, such as flexible pension plans |
| Technical manual | The Directorate's own section-by-section reading of the Regulations |
| Actuarial and compliance bulletins | What a valuation report should contain, and problems found in practice |
| Guides, such as T4099, T4084, T4104 and RC4137 | How to register a plan and how to report pension adjustments |
| Forms | The applications and returns themselves |

Where a circular or manual differs from the Act or Regulations, the Act or Regulations apply.

## Forms an administrator uses

| Form | Purpose | Time limit |
| :--- | :--- | :--- |
| T510 | Apply to register a plan | Registration can go back no further than January 1 of the year of application |
| T920 | Apply for acceptance of an amendment | 60 days after the amendment |
| T244 | [[Annual Information Return]] | 180 days after the plan's fiscal period, unless a pension regulator collects a joint return |
| T3P | Income tax return of the pension trust | 90 days after the trust's year |
| T1007 | Report a connected person who joins or starts to accrue benefits | 60 days |
| T4 | [[Pension Adjustment\|Pension adjustment]] | End of February |
| T1004, T215 | [[Past Service Pension Adjustment\|Past service pension adjustment]] | T1004 before the benefit is provided; T215 within 120 days |
| T10 | [[Pension Adjustment Reversal\|Pension adjustment reversal]] | 60 days after the quarter of termination, or by January 31 for the fourth quarter |

> [!trap] Treating one approval as both
> Registration with a province does not register a plan under the Income Tax Act. CRA registration does not show that a plan meets pension standards law.
