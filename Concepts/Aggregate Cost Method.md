---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:61aa11e19dd0016bd212325798f8456eca7c49b280e7c0cb69298ae15022247a
  sources:
    - "SOA, Exam RET 201 curated past exam solutions, aggregate cost method, pp. 9-10 and 38-40, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, p. 147, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf"
    - "Ontario Regulation 909 under the Pension Benefits Act, subsection 14(8.1), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Aggregate Cost Method.md
---

The **Aggregate Cost Method** is an [[Actuarial Cost Method|actuarial cost method]] that spreads all of a plan's unfunded future benefits over the future pay of its current members as one group. It has no separate accrued liability, so it never shows an unfunded liability. The [[Normal Cost|normal cost]] rate is

> $$k = \frac{PVFB - F}{PVFS}$$

- $PVFB$ is the present value of the projected benefits of all members, including pensions in payment.
- $F$ is the plan's assets.
- $PVFS$ is the present value of the future pay of the active members.

The year's contribution is $k$ times the payroll. If the benefit doesn't depend on pay, divide by the present value of 1 a year of future service for each active member instead, and multiply by the number of active members.

> [!example]- What does this plan contribute, and what happens after a year of poor returns? {Example}
> A plan's projected benefits are worth $\$75$ million, its assets are $\$45$ million and its members' future pay is worth $\$300$ million. Payroll is $\$28$ million. Compare the case where assets are $\$39$ million.
>
> > [!answer]-
> > - The rate is $(75 - 45)/300 = 10\%$, and the contribution is $0.10(28) = \$2.80$ million.
> > - With assets of $\$39$ million, the rate is $(75 - 39)/300 = 12\%$ and the contribution is $\$3.36$ million.
> > - The loss of $\$6$ million is spread over the members' remaining careers. No deficit is reported.

## Gains and losses

Every [[Actuarial Gain and Loss|gain or loss]] goes into the next year's rate. So does the cost of a plan improvement and any past service at the start of the plan. There is nothing to amortize separately, so the contribution moves smoothly.

The rate still changes when the group changes. A new member whose own cost is below the group's rate, as is usual for a young member, brings the rate down. Closing the plan doesn't change the rate by itself. As the members near retirement, each later loss is spread over less future pay, so the same loss raises the rate by more each year.

## Comparison with other methods

| | Aggregate | [[Entry Age Normal Cost Method\|Entry age normal]] | [[Projected Unit Credit Method\|Projected unit credit]] |
|:--|:--|:--|:--|
| Costs are worked out for | The group | Each member | Each member |
| Unfunded liability | Never shown | Shown and amortized | Shown and amortized |
| Period over which a loss is recovered | The members' average remaining career | The amortization period | The amortization period |
| Suits | A sponsor that wants one smooth contribution rate | A sponsor that wants a level rate and a visible liability | A sponsor that wants the cost to follow the benefits earned |

Canadian minimum funding rules require special payments for a [[Going-Concern Valuation|going-concern]] unfunded liability, so a plan needs a method that shows one. Ontario's Regulation 909, subsection 14(8.1), makes a plan that sets its contributions another way report the normal cost and liability under a benefit allocation method, such as unit credit, as well.

> [!trap] Adding an amortization payment
> The aggregate normal cost already pays for the whole shortfall. A special payment on top of it charges the members' past service twice.
