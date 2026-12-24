---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:903bce5dbf75780d38ac8e97d7ec78ef1efe9d7fc603f7e50e6aae5af3ddeba9
  sources:
    - "New Brunswick Regulation 2012-75, Shared Risk Plans, ss. 2, 5, 7-9, 11, 12, 14, current to January 1, 2024, sha256:417ecd0734d04421209eebd204ee455bde64c9469543fda675190550dac47c2e — https://laws.gnb.ca/en/document/cr/2012-75"
    - "Exam RET 101 curated past exam solutions, RETDAC/U Fall 2020 Q8, Fall 2023 Q1, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
    - "SOA RET 101 March 2026 model solutions, Q6, sha256:8c81cfcf5e69d2e634aa675b85798ee3a843c5711a5be1471bd9e11100467c73 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Shared-Risk Pension Plan.md
---

A **Shared-Risk Pension Plan** is a [[Pension Plan|pension plan]] that pays a lifetime pension from a formula, but lets contributions and benefits move within set rules when the plan's experience is better or worse than expected. Employers and members share the risks that a [[Defined Benefit Plan|defined benefit plan]] leaves with the sponsor and a [[Defined Contribution Plan|defined contribution plan]] leaves with each member. It is a form of [[Target Benefit Plan|target benefit plan]], and in New Brunswick the name *shared risk plan* is a legal one.

What makes the sharing work is a written [[Funding Policy|funding policy]] that sets, before anything happens:

1. The benefits the plan aims to protect, and how surely.
2. The test that measures the plan's health, and how often it is run.
3. The levels that trigger an action.
4. The actions, in order, when the plan is short of money.
5. The actions, in order, when it has more than it needs.

## Base and ancillary benefits

The plan splits its promise in two. **Base benefits** are the pension earned to date. They are cut only as a last resort. **Ancillary benefits**, such as indexation, are paid when the plan can afford them.

Under New Brunswick's Shared Risk Plans Regulation (Regulation 2012-75, as consolidated to January 1, 2024), indexation that has been granted becomes part of the base benefits, so each increase is protected from then on.

## Security test

The New Brunswick regulation sets the primary goal in terms of probability. Over 20 years, there must be at least a 97.5% probability that base benefits already earned are never reduced. A secondary goal covers the ancillary benefits, which are expected to average more than 75% of the level stated in the plan. For a converted final average plan, for instance, that means indexation of more than 75% of inflation on the pensions earned before conversion.

An asset-liability model with random economic scenarios tests the goals. If 1,000 scenarios are run, base benefits may be cut in at most 25 of them.

The plan must meet the primary goal when it starts or converts, and at events such as a permanent benefit change, and it checks its position against the goal every year. The goal limits how much investment risk the plan can take for a given contribution.

## Open group funded ratio

Each year's valuation produces the open group funded ratio, which counts future contributions as well as assets:

> $$FR = \frac{A + PV^{\text{exc}}}{L}$$

- $A$ is the market value of the plan's assets.
- $L$ is the present value of the benefits earned to date.
- $PV^{\text{exc}}$ is the present value of excess contributions over the next 15 years, where a year's excess is the contributions expected less the normal cost.

Under the regulation the ratio leads to these actions:

| Funded ratio | Action |
| :--- | :--- |
| Below 100% in two successive valuations | A deficit recovery plan starts. |
| 100% to 105% | No action is required. |
| Above 105% | Part of the excess may pay for improvements. The limit is 20% of the excess between 105% and 140%, unless the plan shows the regulator that a larger share still meets the security test. |

A recovery plan can use these actions. The funding policy sets the order of the first three, and all of them come before the fourth:

1. Raise contributions, as far as the funding policy allows.
2. Reduce or remove ancillary benefits that have not vested.
3. Reduce base benefits for future service, by no more than 5%.
4. If the ratio is still below 100%, reduce base benefits for past and future service by the same percentage, so that the ratio reaches 105%.

When the plan recovers, the first use of new money is to reverse earlier cuts to base benefits, and then cuts to ancillary benefits.

> [!example]- What does the funding policy require for this plan? {Example}
> A shared risk plan has assets of $\$930$ million, excess contributions worth $\$20$ million and liabilities of $\$1{,}000$ million, for the second valuation in a row in this position. The figures already include the largest contribution increase, the removal of ancillary benefits and a 5% cut to future accruals. Assume a further cut leaves the value of excess contributions unchanged.
>
> > [!answer]-
> > - The funded ratio is $(930 + 20)/1{,}000 = 95\%$, which is below 100%.
> > - The first three actions are used up, so base benefits must be cut until the ratio is 105%.
> > - The liability that $\$950$ million supports at 105% is $950/1.05 = \$904.76$ million.
> > - The cut is $1 - 904.76/1{,}000 = 9.52\%$ for retirees, former members and active members alike. A pension of $\$24{,}000$ falls to $\$21{,}714$.

> [!example]- How much can this plan spend on indexation? {Example}
> The same plan later has assets of $\$1{,}180$ million, excess contributions worth $\$30$ million and liabilities of $\$1{,}000$ million. All past cuts have been reversed.
>
> > [!answer]-
> > - The funded ratio is $(1{,}180 + 30)/1{,}000 = 121\%$.
> > - The excess over 105% is $1{,}210 - 1{,}050 = \$160$ million.
> > - The plan may use 20% of it, which is $\$32$ million, or 3.2% of liabilities.
> > - That would pay for an increase of up to about 3.2% on all pensions earned to date.

## Hurdle rate design

Another way to share risk is to adjust pensions every year by the fund's return against a **hurdle rate**, as in a U.S. variable annuity plan. The pension moves to

> $$B_t = B_{t-1}\,\frac{1 + i_t}{1 + h}$$

- $i_t$ is the fund's return in year $t$.
- $h$ is the hurdle rate.

Some plans use the simpler increase $i_t - h$. If the hurdle is close to the fund's average real return, increases average out close to inflation. A low hurdle gives larger increases but supports a smaller starting pension for the same money. Benefits fall whenever the return is below the hurdle, so plans soften the changes by averaging them over several years, holding a reserve, or setting a floor and a ceiling.

Here the employer is freed from investment risk but keeps longevity risk, unless the plan also adjusts pensions for mortality.

> [!example]- How does this pension move over three years? {Example}
> A pension starts at $\$30{,}000$ a year under a 4% hurdle. The fund earns 9%, $-2\%$ and 5%.
>
> > [!answer]-
> > - Year 1: $30{,}000 \times 1.09/1.04 = \$31{,}442$, up 4.81%.
> > - Year 2: $31{,}442 \times 0.98/1.04 = \$29{,}628$, down 5.77%.
> > - Year 3: $29{,}628 \times 1.05/1.04 = \$29{,}913$, up 0.96%.
> > - After three years the pension is slightly below where it started, because the fund's average return was just under 4%.

## Who bears which risk

| Risk | Defined benefit | Shared risk | Defined contribution |
| :--- | :--- | :--- | :--- |
| Investment | Sponsor | Members as a group, and the employer within the contribution limits | Each member |
| Longevity | Sponsor | Pooled among members | Each member |
| Inflation | Sponsor if indexed, else the retiree | Mostly members, through conditional indexation | Each member |
| Contribution changes | Sponsor | Limited to a stated range | None |

The sponsor gets a stable, predictable cost. In return it takes on more complex governance and communication, and it may meet resentment if benefits are cut. Members get a pooled lifetime pension and professional investment without having to manage an account, but no guarantee. They also have less control over investments than in a defined contribution plan.

Generations share risk too. Cuts to future accruals fall on active members alone, while cuts to indexation and past benefits also reach retirees. The order of the actions decides who pays first.

> [!trap] Reading 97.5% as a guarantee
> The test covers cuts to base benefits only, over 20 years, in a model. Indexation can be missed far more often, and a base benefit can still be cut if experience is bad enough.
