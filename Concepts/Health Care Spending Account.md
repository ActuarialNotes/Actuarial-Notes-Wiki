---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:755602332d7b112ee5d16e0961ec760080a2005b50b09814f86c379932051dbf
  sources:
    - "Canada Revenue Agency, IT-529, Flexible Employee Benefit Programs, paragraphs 14 to 17 (archived) — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it529/archived-flexible-employee-benefit-programs.html"
    - "CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf"
    - "Canada Revenue Agency, T4130, Employers' Guide: Taxable Benefits and Allowances, on group insurance, private health services plans and recreational facilities — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Health Care Spending Account.md
---

A **Health Care Spending Account** is a benefit under which an employer credits each plan member with a fixed amount a year, to be spent on health and dental expenses that the member chooses. It can replace a traditional plan or sit on top of one. The CLHIA's guideline on [[Coordination of Benefits|coordination of benefits]] has it pay last, after every other group plan, unless the account's own terms say otherwise.

The account changes who bears the growth of costs. A traditional plan promises to pay for listed services, whatever they cost. An account promises a dollar amount, so the employer's cost is known in advance and members bear any increase in prices.

| | Traditional plan | Spending account |
| :--- | :--- | :--- |
| Promise | A share of the cost of covered services | A yearly credit |
| Employer's cost | Rises with use and prices | At most the credits granted |
| Member's choice | Services the plan lists | Any eligible medical expense |
| Protection against a very large claim | Yes | No |

> [!example]- What does this family pay out of pocket under each design? {Example}
> A family has $\$3{,}600$ of health and dental expenses in a year. The traditional plan reimburses 80% of them. The alternative reimburses 60% and adds an account of $\$700$.
>
> > [!answer]-
> > - The traditional plan pays $0.80 \times 3{,}600 = \$2{,}880$ and leaves $\$720$.
> > - The alternative plan pays $0.60 \times 3{,}600 = \$2{,}160$ and leaves $\$1{,}440$.
> > - The account pays $\$700$ of that, so the family pays $\$740$.
> > - A family with $\$1{,}000$ of expenses would pay $\$200$ under the first design, and nothing under the second, because the account covers the whole $\$400$.

## Tax rules

To give the member tax-free benefits, the account has to be a private health services plan, which means a plan in the nature of insurance. The member must face a reasonable element of risk, so unused credits can't be paid out in cash or kept forever. An account follows one of three models:

- **No carry forward.** Credits unused at the end of the year are lost.
- **Credits carried forward.** Unused credits may be used for up to 12 months more, and are then lost.
- **Expenses carried forward.** Expenses above the year's credits may be claimed against the next year's credits, for up to 12 months.

An account may not carry forward both credits and expenses.

> [!example]- When does this member lose credits? {Example}
> An account grants $\$500$ on 1 January each year and carries unused credits forward for one year, with the oldest credits used first. A member claims $\$200$ in year 1 and $\$250$ in year 2.
>
> > [!answer]-
> > - At the end of year 1, $500 - 200 = \$300$ is carried forward.
> > - In year 2 the $\$250$ claim uses the carried credits first, leaving $\$50$ of them.
> > - That $\$50$ is lost at the end of year 2. The $\$500$ granted in year 2 is carried into year 3.

## Wellness accounts

A **wellness spending account** pays for things the tax rules don't count as medical expenses, such as gym memberships, fitness equipment or courses. What it pays is a taxable benefit to the member. An employer that offers both usually lets members divide their credits before the year starts.

> [!trap] Expecting an account to replace insurance
> An account with a $\$1{,}000$ credit pays at most $\$1{,}000$ toward a $\$30{,}000$ drug. It suits small, predictable expenses, and members still need insurance for large ones.
