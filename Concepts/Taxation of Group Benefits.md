---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3a83c6166fd33372a2cacd4769e7fc332bea620cf6506ad9ab89864418df3a17
  sources: []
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
> > - In Québec, the $\$150$ would be added to income for the provincial tax, making $\$175$ a month.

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
- Québec charges a 9% tax on insurance premiums.

An [[Self-Insurance#Administrative services only|ASO plan]] is therefore not free of sales tax in Ontario, although no premium is paid.

> [!trap] Assuming a tax-free premium means a tax-free benefit
> For disability insurance the two go in opposite directions. An employer-paid premium is not taxed and the benefit is. A premium the employee pays from taxed income buys a benefit that is not taxed.
