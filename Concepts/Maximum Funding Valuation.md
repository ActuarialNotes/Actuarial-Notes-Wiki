---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:42b56f29c8e38d47d136237783a1dc89a1032369551a8a6eebfa93df8f1083b5
  sources:
    - "Justice Canada, Income Tax Regulations, 8515(5)-(8), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 147.2(2)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Canada Revenue Agency, Actuarial Bulletin No. 2, eligible employer contributions; Appendix 1, sha256:0ee84afb5b94e898c8779437d7b852e83dbad400e77872e78ae45e0df1227442 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/bulletins/actuarial-bulletin-2.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Maximum Funding Valuation.md
---

A **Maximum Funding Valuation** is an actuarial valuation on assumptions fixed by the Income Tax Regulations. It caps what an employer can contribute to a [[Designated Plan|designated plan]], so that an owner can't shelter more income by choosing cautious assumptions.

The eligible contribution is the lesser of two answers:

> $$\text{Maximum contribution} = \min(\text{going-concern result},\ \text{maximum funding result})$$

The [[Going-Concern Valuation|going-concern valuation]] uses the actuary's own best judgment and the plan's real benefits. The other uses these rules:

| Item | Fixed at |
| :--- | :--- |
| Method | Projected accrued benefit method, also known as [[Projected Unit Credit Method\|projected unit credit]] |
| Interest | 7.5% a year |
| Pay and average wage | 5.5% a year |
| Consumer prices | 4% a year |
| Indexing in payment | Consumer prices less 1%, so 3% a year, in place of the plan's own |
| Retirement | No earlier than age 65, with no deaths or terminations before then |
| Survivor benefit | Married to a spouse of the same age, $66\frac{2}{3}\%$ to the survivor, five-year guarantee |
| Mortality | 80% of the average of the male and female rates in the 1983 Group Annuity Mortality table |
| Assets | Market value |

The rows on indexing, retirement and survivor benefits, and the unisex mortality, are for members whose pensions haven't started. The Regulations call them **restricted-funding members**. A member already receiving a pension is valued on the plan's real benefits.

> [!example]- What past service contribution is eligible for this plan? {Example}
> A designated plan covers one member aged 55 with 10 years of service. She has earned the defined benefit limit in every year, and the 2026 limit is $\$3{,}932.22$. The plan holds $\$400{,}000$. The value at 65 of $\$1$ a year of pension on the required basis is taken as $\$14$. The going-concern liability is $\$595{,}000$.
>
> > [!answer]-
> > - The pension earned is $10(3{,}932.22) = \$39{,}322$ a year. It grows with the limit at 5.5% to $\$67{,}168$ at 65.
> > - The liability is $67{,}168(14)/1.075^{10} = \$456{,}253$.
> > - The deficit is $\$56{,}253$ on this basis and $\$195{,}000$ on the going-concern basis.
> > - The most that can be contributed for past service is $\$56{,}253$. The actuary can't take the liability from one valuation and the cost from the other.

## What pushes the cap down

At 7.5% interest the liability is well below what a plan needs when long-term rates are lower. The cap also ignores benefits a plan may really offer:

- an unreduced pension before 65
- a bridge
- full indexing
- a guarantee longer than five years

A member can therefore be promised benefits that can't yet be funded. They can be funded once they start, because the member then stops being a restricted-funding member. This is called terminal funding.

## Surplus

The actuary can leave out surplus up to 25% of liabilities, as for any plan. See [[Allowable Surplus]]. In a designated plan the test is run on this basis as well.

> [!example]- Can a contribution be made here? {Example}
> The plan's assets are $\$700{,}000$. Its liability is $\$520{,}000$ on the maximum funding basis and $\$640{,}000$ on the going-concern basis. The current service cost is about $\$40{,}000$ on each.
>
> > [!answer]-
> > - Going-concern surplus is $\$60{,}000$, under 25% of $\$640{,}000$, so the current service cost would be allowed.
> > - On the maximum funding basis the excess is $700{,}000 - 1.25(520{,}000) = \$50{,}000$, more than the current service cost.
> > - No contribution is eligible this year.

> [!trap] Calling it a target
> The valuation sets a ceiling for tax purposes. It says nothing about whether the plan can meet its promises, and it doesn't replace the going-concern valuation.
