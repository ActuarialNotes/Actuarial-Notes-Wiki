---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:0a6e9e1db64955c216d2b9a1e1209351af6b35774d9fd3f95db8768bee867776
  sources:
    - "Canada Revenue Agency, IT-529, Flexible Employee Benefit Programs (archived), paragraphs 5 to 9, 16 and 20 — https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it529/archived-flexible-employee-benefit-programs.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Flexible Benefit Plan.md
---

A **Flexible Benefit Plan** is an employee benefit plan that lets each employee choose the type and level of cover from the options the employer offers. Employees often pay for their choices with **flex credits**, an amount the employer allots to each of them for the year.

Each option has a price tag. An employee's cost for the year is

> $$\text{Employee cost} = \sum_j \text{price tag}_j - \text{credits}$$

- $j$ runs over the options the employee has chosen.

If the result is negative, the unused credits go where the plan allows, such as a [[Health Care Spending Account|health care spending account]] or taxable cash.

> [!example]- What does this employee pay? {Example}
> An employer gives $\$2{,}100$ of credits. An employee picks a health option priced at $\$1{,}450$, a dental option at $\$620$ and life insurance at $\$330$.
>
> > [!answer]-
> > - The price tags add to $1{,}450 + 620 + 330 = \$2{,}400$.
> > - The employee pays $2{,}400 - 2{,}100 = \$300$ by payroll deduction.
> > - Without the dental option the total is $\$1{,}780$, which leaves $\$320$ of credits.

## Types of plan

| Type | How it works | Administration | Room for selection |
| :--- | :--- | :--- | :--- |
| Modular | The employee picks one of a few packages, each with set levels of every benefit | Simplest | Least |
| Core plus options | Everyone has a basic level, and employees add options with credits or their own money | Moderate | Moderate |
| Cafeteria | The employee picks a level for each benefit separately, with few or no compulsory ones | Hardest | Most |

A health care spending account can be added to any of them. It fits a flexible plan well, because it pays only up to the amount allotted and suits small, expected expenses.

An employer gains control over cost: it decides how much the credits rise each year, and need not follow claims. Employees get cover that fits their families. The price is more administration, more communication, and [[Adverse Selection|adverse selection]].

## Pricing the options

Employees know what they expect to claim, so those with high expenses pick rich options. A price tag based on the average employee then falls short.

> [!example]- How much does selection cost this plan? {Example}
> A plan covers 100 employees. Eighty expect drug and paramedical expenses of $\$1{,}000$ and twenty expect $\$5{,}000$. The high option pays 90% of expenses and the low option pays 50%. Each price tag is the option's percentage of the average expense. The twenty choose the high option and the rest choose the low one.
>
> > [!answer]-
> > - The average expense is $(80 \times 1{,}000 + 20 \times 5{,}000)/100 = \$1{,}800$.
> > - The price tags are $0.90 \times 1{,}800 = \$1{,}620$ and $0.50 \times 1{,}800 = \$900$.
> > - They collect $20 \times 1{,}620 + 80 \times 900 = \$104{,}400$.
> > - Claims are $20 \times 0.90 \times 5{,}000 + 80 \times 0.50 \times 1{,}000 = \$130{,}000$.
> > - The plan is short by $\$25{,}600$, or 25% of what it collected.

Price tags that match each option's own claims ($\$4{,}500$ and $\$500$ here) would end the shortfall, but no one would then buy the high option. Most employers set the gap between options somewhere between the two and pay for the rest through the credits.

## Limiting adverse selection

- **Restrict moves.** An employee can move up only one level at each enrolment, or must keep an enriched option for two years.
- **Limit when choices are made.** Choices are fixed for the plan year, except after a life event such as a marriage or a birth.
- **Bundle benefits.** Dental and vision expenses can be planned, so tie them to a health option.
- **Ask for evidence.** Evidence of insurability is required for higher life and disability insurance.
- **Keep a core.** A compulsory basic level keeps low claimers in the plan.
- **Hold back credits for opting out.** Employees who give up cover are often cheap to insure, so the credit for waiving is less than the price of the cover.

## Tax rules

The Canada Revenue Agency's Interpretation Bulletin IT-529, now archived, sets out how flexible programs are taxed.

- Employees choose before the plan year begins, and the choice can't be changed during the year except after a life event or a change in employment status.
- Credits used for a benefit get that benefit's own [[Taxation of Group Benefits|tax treatment]], so credits spent on life insurance are taxable and those spent on dental cover are not, federally.
- Credits taken in cash are employment income.
- An employee who gives up salary for credits is taxed on the salary given up.
- A health care spending account may carry forward either unused credits or unpaid expenses for up to 12 months, not both.

In Québec, an option that leaves out drug insurance can be offered only to a person insured under another group plan ([[Québec Public Prescription Drug Insurance Plan#What private plans must do|private plan rules]]).

> [!trap] Pricing next year from this year's choices
> When price tags change, people move. Raising the price of the high option drives out its healthiest members first, so its average claim rises. Project the enrolment and the claims of each option together.
