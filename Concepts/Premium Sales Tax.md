---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e15a1b930271bbd4b90d102b379407621988228d8bec806ec044ea1289eddd39
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Premium Sales Tax.md
---

A **Premium Sales Tax** is a provincial sales tax charged on insurance premiums, or on the amounts an employer pays to run an uninsured benefit plan. The policyholder pays it on top of the premium, and the insurer or administrator collects it. A [[Premium Tax|premium tax]] is different, because the insurer owes it on its premiums and builds it into the rate.

The sales tax is

> $$\text{Sales tax} = \tau_s \times \text{taxable amount}$$

- $\tau_s$ is the province's rate.

The taxable amount depends on how the plan is funded, where the employees work and which benefits it covers. The 2026 rates that apply to group insurance are:

| Province | Rate | Group health and dental premiums |
| :--- | :--- | :--- |
| Ontario | 8% | Taxed |
| Québec | 9%, rising to 9.975% for premiums paid after December 31, 2026 | Taxed |
| Manitoba | 7% | Exempt |

Saskatchewan charges 6% on certain premiums. The other provinces have no sales tax on group insurance premiums.

> [!example]- What does this employer pay on its insured premiums each month? {Example}
> Monthly premiums for life and disability insurance are $\$20{,}000$ for employees who work in Ontario and $\$5{,}000$ for those in Manitoba. Health and dental premiums are $\$30{,}000$ in Ontario and $\$8{,}000$ in Manitoba. The employer pays everything.
>
> > [!answer]-
> > - Ontario taxes both: $0.08 \times (20{,}000 + 30{,}000) = \$4{,}000$.
> > - Manitoba taxes life and disability only: $0.07 \times 5{,}000 = \$350$.
> > - The tax is $\$4{,}350$ a month.

## Ontario's rules by type of plan

| Plan | When and on what the 8% applies |
| :--- | :--- |
| Insured group plan | Each premium |
| Funded plan | Contributions, when they are paid into the fund |
| Unfunded plan, such as an [[Self-Insurance#Administrative services only\|ASO]] plan that pays claims as they arise | Benefits, when they are paid |
| Qualifying trust, such as an [[Employee Life and Health Trust\|employee life and health trust]] | Benefits, when they are paid |

A plan is **funded** when the money paid in is more than is needed for benefits foreseeable and payable within 30 days. The employer states in writing which type its plan is. Any part of a fee that bears Harmonized Sales Tax (HST) is free of the 8%, so the two don't apply to the same dollar.

For insured group plans, the employer's premium is taxed if the employee works in Ontario. The employee's own premium is taxed only if they both live and work there.

> [!example]- What are the taxes on this Ontario ASO plan? {Example}
> An employer's drug and dental plan is unfunded and pays $\$500{,}000$ of claims in a year. The administrator's fee is $\$30{,}000$ plus HST at 13%. Ontario's Corporations Tax Act also charges 2% on the benefits and administration fees of an unfunded plan. Every employee lives and works in Ontario, and none of the amounts is exempt.
>
> > [!answer]-
> > - Retail sales tax is $0.08 \times 500{,}000 = \$40{,}000$. The fee bears HST instead.
> > - HST is $0.13 \times 30{,}000 = \$3{,}900$.
> > - The 2% tax is $0.02 \times (500{,}000 + 30{,}000) = \$10{,}600$.
> > - Taxes add $\$54{,}500$, or 10.3% of claims and fees.

## Effect on plan funding

- In Ontario, moving from insurance to ASO doesn't remove the sales tax. The tax moves from premiums to claims, so it falls if claims are lower than the premium would have been.
- Funding in advance brings the tax forward, because contributions are taxed before any benefit is paid.
- Benefits of an unfunded disability plan that count as remuneration for Ontario's Employer Health Tax are not subject to the 8%.

> [!trap] Taxing the plan by the employer's address
> The province where each employee works decides the tax. A plan sold in Toronto owes no Ontario sales tax on the premiums of its employees in Halifax.
