---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7314dc64f26ae103cd4c6a7fc77f8d34eeffffe47390d70bf00e6274e4179256
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Provincial Health Plan.md
---

A **Provincial Health Plan** is the public plan of a Canadian province or territory that pays for its residents' insured hospital and physician services. It is part of Canada's [[Health Care System|health care system]], and it is also called a government health insurance plan (GHIP). Examples are the Ontario Health Insurance Plan (OHIP), British Columbia's Medical Services Plan (MSP) and Quebec's plan, run by the Régie de l'assurance maladie du Québec (RAMQ).

Each province designs and runs its own plan. To receive full federal funding, the plan must meet the five criteria of the *Canada Health Act*:

| Criterion | What it requires |
| :--- | :--- |
| Public administration | A public authority, accountable to the province, runs the plan on a non-profit basis |
| Comprehensiveness | All insured services of hospitals and physicians are covered, and dental surgery that must be done in a hospital |
| Universality | All insured residents are entitled to the services on uniform terms |
| Portability | The home province keeps covering a resident who moves during the new province's waiting period, up to three months |
| Accessibility | Residents have reasonable access, with no user charges, extra billing or discrimination in the way |

> [!example]- Does this plan change keep a province's full federal funding? {Example}
> A province proposes a $\$25$ charge for each visit to a family physician, waived for low-income residents.
>
> > [!answer]-
> > - A physician visit is an insured service, so the charge is a user charge.
> > - Accessibility requires access that is not impeded by user charges.
> > - The waiver does not cure this, because other residents still pay, so the change puts full funding at risk.

## Eligibility

A resident must be a Canadian citizen or have immigration status, make their home in the province, and register. The provinces differ on waiting periods and days of presence. These are the rules in the SOA's Spring 2024 solution, except that the solution still gives Ontario the three-month wait it removed in 2020:

| Province | New resident from another province | Minimum presence |
| :--- | :--- | :--- |
| British Columbia | First day of the third month after arrival | 6 months in a calendar year |
| Quebec | First day of the third month after arrival | 182 days in a calendar year |
| Ontario | None since March 19, 2020 | 153 days in any 12-month period |

> [!example]- Which province covers this employee's emergency surgery? {Example}
> An employee moves permanently from British Columbia to Quebec on January 10. In February she has emergency surgery in a Montreal hospital.
>
> > [!answer]-
> > - Quebec coverage starts on the first day of the third month after arrival, April 1.
> > - In February her British Columbia plan still covers her, under portability.
> > - The Quebec hospital bills through the agreement between the provinces, so she pays nothing for the insured hospital services.
> > - Quebec is not part of the agreement for physician services. A physician may bill her directly, and she claims from the British Columbia plan.

## What the plan leaves to private insurance

Prescription drugs taken outside hospital, dental care, vision care, paramedical services and private hospital rooms are mostly outside the five criteria. [[Group Health Insurance|Group plans]] supplement the public plan by covering them. Some provinces also run drug programs for part of the population:

| Province | Drug coverage | Role beside a group plan |
| :--- | :--- | :--- |
| Quebec | RAMQ's public drug plan, for residents with no access to a group drug plan | A group drug plan must cover at least what RAMQ covers |
| British Columbia | Fair PharmaCare, with a deductible based on family income | A group plan that is integrated with PharmaCare pays what PharmaCare does not |
| Ontario | Ontario Drug Benefit for seniors and people on social assistance | A group plan can cover seniors' deductible and co-payments |
| Ontario | OHIP+ for residents aged 24 and under | Applies only to those with no private plan |
| Ontario | Trillium Drug Program, for drug costs that are high compared with income | The group plan pays first |

At age 65 a Quebec resident is registered in the RAMQ drug plan automatically. The person can keep that plan alone, add a group plan as second payer, or keep a group plan alone if it covers at least what RAMQ covers.

> [!example]- How is this Ontario employee's drug cost shared for the year? {Example}
> A single employee has a net income of $\$50{,}000$ and drug costs of $\$2{,}000$ a month for one prescription a month. The group plan pays 100% up to $\$5{,}000$ a year. Trillium then pays, after a deductible of 4% of net income spread evenly over four quarters and $\$2$ for each prescription. The plan and program years both start August 1.
>
> > [!answer]-
> > - The year's cost is $12 \times 2{,}000 = \$24{,}000$.
> > - The group plan pays the first two months and half of the third, $\$5{,}000$, and reaches its maximum.
> > - The Trillium deductible is $0.04 \times 50{,}000 = \$2{,}000$, or $\$500$ a quarter.
> > - In the first quarter the employee pays $500 + 2 = \$502$ of the $\$1{,}000$ the group plan did not pay.
> > - In each later quarter the employee pays $500 + 3 \times 2 = \$506$. The year's total is $502 + 3 \times 506 = \$2{,}020$.
> > - Trillium pays $24{,}000 - 5{,}000 - 2{,}020 = \$16{,}980$.

## Effect on group plan costs

The group plan usually pays after the public plan on services both cover, by [[Coordination of Benefits#Integration with government plans|integration]]. A change in the public plan therefore moves cost to or from the group plan:

- If a province stops covering a service, group plans that cover it pay more.
- If the public plan becomes first payer for a group's retirees, the group plan pays less.
- Employers also help fund some public plans. Ontario and British Columbia charge an Employer Health Tax on payroll, up to 1.95% in Ontario.

> [!trap] Assuming one national plan
> There is no single Canadian plan. An employer with staff in several provinces faces a different public plan, drug program and tax treatment in each. Employer-paid health and dental premiums, for example, are a taxable benefit in Quebec's provincial tax.
