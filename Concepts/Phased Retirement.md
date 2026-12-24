---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:11c21e432c516cda29fded7c7efe20c9f84f9c459cd4d019f90bc570975e3059
  sources:
    - "Justice Canada, Income Tax Regulations, 8503(16)-(20), 8500(3), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Canada Revenue Agency, Registered pension plans, frequently asked questions, question 26, sha256:2b0ffd72d66f8e3389dfb8df618ccbaa245779543b76c6fe5d8977bc2fd98191 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/about-registered-pension-plans-rpps/registered-pension-plans-rpps.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Phased Retirement.md
---

**Phased Retirement** is an arrangement in which a member of a [[Defined Benefit Plan|defined benefit]] plan draws part of the pension while still working for the employer and earning more pension. Without a special rule in the Income Tax Regulations, a member can't do both.

Its limits are:

- **Age.** The member is at least 60, or at least 55 and entitled to an unreduced pension under the plan.
- **Amount.** Each month's payment is at most 5% of the yearly pension accrued to date, which is 60% over a year.
- **Who.** The member has never been connected with the employer, and the plan is not a [[Designated Plan|designated plan]].

> [!example]- How much pension can this member draw, and what does she keep earning? {Example}
> A member aged 61 has accrued a pension of $\$48{,}000$ a year. She cuts her week to three days, and her pay falls from $\$90{,}000$ to $\$54{,}000$. The plan accrues 2% of pay a year.
>
> > [!answer]-
> > - The most she can draw is $0.05(48{,}000) = \$2{,}400$ a month, or $\$28{,}800$ a year.
> > - Her income is up to $54{,}000 + 28{,}800 = \$82{,}800$.
> > - In the year she earns another $0.02(54{,}000) = \$1{,}080$ of yearly pension.
> > - The 60% is a maximum. The plan's terms can pay less.

## Working hours

The tax rules do not require the member to cut hours or pay. A plan or employer can. Pension standards law may add conditions of its own, such as a written agreement or a cut in hours.

## Bridge benefits

A bridge normally can't start before the lifetime pension does. For a member who meets the age test above, it can be paid on its own while the member keeps working. This can top up part-time pay up to age 65 and leave the lifetime pension untouched.

## Compared with other choices

| Choice | Draws a pension | Earns more pension |
| :--- | :--- | :--- |
| Keep working | No | Yes |
| [[Early Retirement\|Retire early]] | In full, possibly reduced | No |
| Retire and return to work, pension continuing | In full | No |
| Phased retirement | Up to 60% | Yes |

> [!example]- Is this member eligible? {Example}
> A member is 57 with 24 years of service. The plan pays an unreduced pension from the date age plus service reaches 85, or from 62.
>
> > [!answer]-
> > - Age plus service is 81, so the unreduced date is two years away.
> > - The member is over 55 but has no unreduced pension yet, and is under 60.
> > - The first day of eligibility is at 59, when age plus service is $59 + 26 = 85$. That comes before 60.

The employer keeps experienced staff longer and can pass on their knowledge. Its cost depends on the plan. If early retirement is subsidized, paying part of an unreduced pension early costs more than paying nothing until the member stops work.

> [!trap] Reading 5% as a yearly limit
> The 5% applies to each month's payment and is a share of the yearly pension. Over twelve months it is 60%.
