---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:f79ad1d2fa2576713507a035b1baba9910e3471eb08a9582d47d70c33f15c5f3
  sources:
    - "IFRS Foundation, Canada jurisdiction profile, sha256:577a8bdb87e3822a5e020ade818ea53c487dee158f852dc1a545e83a901e8f8a — https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/canada-ifrs-profile.pdf"
    - "CPA Canada, Financial Reporting Alert: 2022 Amendments to Pension Plans, Section 4600 (February 2023), sha256:ac56dd228685824c21142cbe0a6030b7d1dd2922129ff91f28e472e3f6fa9180 — https://www.doanegrantthornton.ca/globalassets/1.-member-firms/canada/insights/pdfs/04050-rg_financial-reporting-alert---pension-plan_en_final.pdf"
    - "Ontario Regulation 909 under the Pension Benefits Act, section 76(5), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
    - "Canadian Institute of Actuaries, Standards of Practice (April 2026), subsection 1520, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/CPA Canada Handbook.md
---

The **CPA Canada Handbook** is the collection of accounting and auditing standards for use in Canada, published by the Chartered Professional Accountants of Canada. Its accounting volume contains Canadian generally accepted accounting principles. Pension law refers to it: Ontario requires a pension plan's financial statements and auditor's report to follow it.

## Which part applies

The accounting volume is divided into parts by the kind of entity that is reporting:

| Part | Used by | Standard for pensions |
| :--- | :--- | :--- |
| I: IFRS | Publicly accountable enterprises. Private enterprises may choose it | [[IAS 19]] and [[IFRIC 14]] |
| II: accounting standards for private enterprises | Private enterprises that don't choose IFRS | Its own section on employee future benefits |
| IV: pension plans | The pension plan itself | Section 4600, *Pension Plans* |

A **publicly accountable enterprise** is an entity, other than a not-for-profit organization, that meets one of two tests. It has debt or shares traded in a public market or is about to, or one of its main businesses is holding assets in a fiduciary capacity for a broad group of outsiders. These entities have used IFRS since January 1, 2011. Securities regulators let companies registered with the U.S. Securities and Exchange Commission use U.S. GAAP instead, where pensions follow [[ASC 715]].

> [!example]- Which standard applies to each of these reports? {Example}
> 1. A bank listed in Toronto reports on its employees' pensions.
> 2. A family-owned manufacturer reports on its employees' pensions.
> 3. The pension plan of the same manufacturer files its yearly financial statements.
> 4. A railway listed in Toronto and registered with the U.S. regulator reports on its pensions.
>
> > [!answer]-
> > - The bank is publicly accountable, so it uses Part I and IAS 19.
> > - The manufacturer can use Part II or choose Part I.
> > - The plan is a separate reporting entity, so its statements follow Part IV, whichever part the employer uses.
> > - The railway may use IAS 19 or, because it is registered in the U.S., ASC 715.

## Employer's accounts and plan's accounts

The same pension appears in two sets of statements. The employer reports a net liability and an expense. The plan reports the investments it holds and what it owes its members.

Under Section 4600, the plan's investments are at [[Fair Value|fair value]]. The pension obligation of a defined benefit plan is measured with best estimate assumptions and the projected benefit method prorated on services. A plan reports how the obligation changed in the year, but a defined contribution plan doesn't, because it promises no set benefit.

Amendments to Section 4600 took effect for years that begin on or after January 1, 2024. Two matter most to actuaries:

- **[[Annuity Buy-In|Annuity buy-in]].** The contract is measured at the same amount as the obligation it covers, less any amount the insurer may not pay. Before, the two were measured on different bases, and the plan could look better or worse funded just because it bought annuities.
- **Mergers and splits of plans.** The plan waits for the regulator's approval before it records a transfer of assets and obligations.

> [!example]- How does a buy-in appear in this plan's statements? {Example}
> A plan has assets of $\$60$ million and obligations of $\$60$ million. It pays $\$21$ million for a buy-in that matches pensions carried at $\$20$ million. There is no doubt about the insurer's ability to pay.
>
> > [!answer]-
> > - The annuity contract is recorded at $\$20$ million, the obligation it covers.
> > - The $\$1$ million difference is a loss in the statement of changes in net assets, in the year of purchase.
> > - Assets are $60 - 21 + 20 = \$59$ million against obligations of $\$60$ million.
> > - The obligation stays on the plan's statements, because the plan still owes the pensions.

## Auditing standards

The Handbook's assurance volume contains the Canadian Auditing Standards. The auditor follows them when using an actuary's figures, along with the [[Actuary and Auditor Relationship|Joint Policy Statement]] agreed with the actuarial profession.

> [!trap] Using the employer's standard for the plan
> A pension plan sponsored by a public company doesn't report under IAS 19. That standard is for employers. The plan's own statements follow Part IV.
