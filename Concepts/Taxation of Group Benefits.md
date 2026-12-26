---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:6f79eeba3370993a277c1a1c21bba3558347849f8b3ba59960e700d7cbc1b766
  sources:
    - "Justice Canada, Income Tax Act, ss. 6(1)(a), 6(1)(e.1), 6(1)(f), 6(4), 248(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html"
    - "Canada Revenue Agency, IT-428, Wage Loss Replacement Plans, paragraphs 16 to 21 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it428/archived-wage-loss-replacement-plans.html"
    - "Ontario, Retail Sales Tax: Insurance and benefits plans — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans"
    - "Québec, Act respecting the Québec sales tax (CQLR, c. T-0.1), ss. 507 to 524, consolidated to 15 October 2026, sha256:9c5b00e5f38c6c5a9fa897b84956b929c246fc7e10781597193f85d712f697f7 — https://www.legisquebec.gouv.qc.ca/en/document/cs/T-0.1"
    - "Québec, Taxation Act (CQLR, c. I-3), ss. 37.0.1.1 to 37.0.1.6 and 38, consolidated to 15 October 2026, sha256:aad026b369c353715d24b5e052253a86a52c398d391934e138bbf292c399bf81 — https://www.legisquebec.gouv.qc.ca/en/document/cs/I-3"
    - "Québec, Bill 99 (2025, chapter 27), section 178, sha256:5e4af60198827a6ed25a2d9ff57897ea33ddd3ad8c8bc9a17b80087cd13e66a8 — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2025/2025C27A.PDF"
    - "Québec, Budget 2025-2026, Renseignements additionnels, p. A.75, sha256:252f83ab02871f5648c0c9d37730db5e9e9f77b8315b878a8dd1fab857f5c7e4 — https://www.finances.gouv.qc.ca/Budget_et_mise_a_jour/budget/documents/Budget2526_RenseignementsAdd.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Taxation of Group Benefits.md
---

**Taxation of Group Benefits** is the set of income tax and sales tax rules that decide who pays tax on the premiums and benefits of an employee plan, and when. The general rule taxes an employer-paid premium or the benefit it buys, but the *Income Tax Act* exempts several benefits altogether.

For an employee in Canada, the treatment of each benefit is:

| Benefit | Employer-paid premium | Benefit received |
| :--- | :--- | :--- |
| Group life | Taxable to the employee | Not taxable |
| Accidental death and dismemberment, critical illness | Taxable to the employee | Not taxable |
| Short-term and long-term disability | Not taxable | Taxable, less the employee's own contributions |
| Health and dental | Not taxable federally, taxable to the employee for Québec income tax | Not taxable |

The exemption for health and dental benefits applies to a **private health services plan**, which the Act defines as a contract of insurance, or a medical care insurance plan, for hospital and medical expenses.

> [!example]- What is taxable income under this plan? {Example}
> An Ontario employer pays monthly premiums for each employee of $\$20$ for life insurance, $\$5$ for accidental death, $\$60$ for long-term disability and $\$150$ for health and dental.
>
> > [!answer]-
> > - The life and accidental death premiums are taxable: $20 + 5 = \$25$ a month, or $\$300$ a year.
> > - The disability premium is not taxable, but the benefit would be.
> > - The health and dental premium is not taxable under the federal rules, and neither are the benefits.
> > - In Québec, the $\$150$ would be added to income for the provincial tax, making $\$175$ a month before tax on the premiums. Québec also counts its tax on the premium as part of the benefit.

## Disability income

If the employer pays any part of the premium of a disability plan, paragraph 6(1)(f) taxes the benefits. The employee deducts the contributions they have made to the plan and not already deducted, so the taxable amount is

> $$\max\big(0,\ \text{benefits received} - \text{employee contributions not yet deducted}\big)$$

If employees pay the whole premium, the benefits are not taxable. A plan written that way can pay a lower percentage of earnings and leave the member with the same net income. The arrangement must be set up as employee-paid from the start, and premiums the employer reimburses count as the employer's.

> [!example]- How much of this disability benefit is taxed? {Example}
> The premium of a long-term disability plan is shared between employer and employees. A member who has contributed $\$2{,}100$ since joining receives $\$3{,}000$ a month for 8 months this year.
>
> > [!answer]-
> > - The employer paid part of the premium, so the benefits are taxable.
> > - Benefits are $8 \times 3{,}000 = \$24{,}000$.
> > - The taxable amount is $24{,}000 - 2{,}100 = \$21{,}900$.
> > - Next year the full benefit is taxable, because the contributions have been used.

## Premium tax and sales tax

Provinces tax the plan as well as the member.

- [[Premium Tax|Premium tax]] is paid by insurers on insured premiums, and is passed on in the rate.
- Ontario charges 8% retail sales tax on group insurance premiums, on contributions to funded plans, and on the benefits and certain payments of unfunded plans.
- Québec taxes insurance premiums at 9% if they are paid up to December 31, 2026, and at 9.975% if they are paid after that date.

An [[Self-Insurance#Administrative services only|ASO plan]] is therefore not free of sales tax in Ontario, although no premium is paid.

> [!trap] Assuming a tax-free premium means a tax-free benefit
> For disability insurance the two go in opposite directions. An employer-paid premium is not taxed and the benefit is. A premium the employee pays from taxed income buys a benefit that is not taxed.
