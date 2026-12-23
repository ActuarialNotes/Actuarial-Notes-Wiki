---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ed4d0f19e89a32757e1fa67fa108c1d9b565eadbf0c0d269cebcb425f96b6519
  sources:
    - "Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy, SOA, 2007, sections 5–8, pp. 12–31, and Appendix C, pp. 40–41, sha256:818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Adequacy.md
---

**Capital Adequacy** is the sufficiency of an insurer's [[Capital|capital]] for a stated purpose, such as paying claims, keeping a rating or supporting growth. A test of it needs a measure, a time horizon and a tolerance for failure. Capital is adequate for that purpose if

> $$P\left(R_T < c\right) \leq \alpha$$

- $R_T$ is the measure at the end of the horizon $T$, such as a risk-based capital ratio.
- $c$ is the level it should not fall below.
- $\alpha$ is the greatest acceptable probability that it does.

> [!example]- Is this insurer's capital adequate for its target? {Example}
> An insurer wants no more than a $5\%$ chance that its capital ratio is below $200\%$ in one year. In $1{,}000$ simulated years the ratio ends below $200\%$ in $38$.
>
> - The estimated probability is $38/1{,}000 = 3.8\%$.
> - It is below $5\%$, so capital is adequate for this purpose.
> - The same capital may not be adequate for a higher threshold, such as the one its rating requires, or over three years.

## What each stakeholder wants

| Stakeholder | Main concern | Preferred level |
| --- | --- | --- |
| Policyholders | Claims are paid when due | High |
| Regulators | Policyholders are protected, and the market is stable | Enough to pass their minimum with a margin |
| Debtholders | Interest and principal are repaid | High |
| Rating agencies | Obligations are met over a long horizon | High for a high rating |
| Shareholders | A return above the cost of capital | Enough to absorb shocks and fund growth, but no more |
| Management | The business continues, with its rating | Often above what shareholders want |

Policyholders and debtholders don't pay for extra capital, so they have no reason to want less. Shareholders do pay for it, through a lower [[Return on Equity|return on equity]]. Management has to choose a level that satisfies all of them. A mutual insurer has no shareholders. Its owners are its policyholders, so there is less pressure for return, but it also can't sell shares when it needs capital.

> [!example]- Who would support each proposal? {Example}
> A stock insurer's capital is well above every requirement.
>
> - A special dividend suits shareholders. Debtholders and policyholders lose protection and gain nothing.
> - Keeping the excess to buy a competitor can suit shareholders if the return is above the cost of capital.
> - Keeping it with no plan suits debtholders and perhaps management. Shareholders earn less on their investment.

## What happens when capital falls short

The result depends on the measure that is breached.

1. **Regulatory capital.** The supervisor's powers increase as the ratio falls, from asking for a plan to taking control. The U.S. levels are at [[Regulatory Capital#U.S. risk-based capital|U.S. risk-based capital]].
2. **Rating capital.** A [[Rating Agency|rating agency]] may downgrade the insurer. Agents and customers then place business elsewhere, premium falls, and new capital costs more. This can lead to a run-off even though the insurer is still solvent.
3. **[[Economic Capital|Economic capital]].** The measure is internal, so no outside action follows. It is an early sign that the insurer has more risk than it wants.

A downgrade is usually far more likely than insolvency, so management's target often rests on the rating.

> [!example]- Which threshold does this insurer reach first? {Example}
> Required capital is measured on three bases, in $\$$ millions. Available capital is $\$650$ million on each.
>
> | Basis | Capital needed |
> | --- | ---: |
> | Supervisor's first action level | 400 |
> | Current rating | 600 |
> | Economic capital | 480 |
>
> - A loss of $\$50$ million would put the rating at risk.
> - A loss of $\$170$ million would take capital below economic capital.
> - It would take a loss of $\$250$ million before the supervisor acts.
> - The rating is the binding constraint.

## Setting one target for several objectives

Each objective gives its own answer. The capital the insurer could release today and still meet objective $j$ is

> $$\text{Release}_j = \frac{(q_j - c_j)\,\bar M_j}{(1+r)^{T_j}}$$

- $q_j$ is the ratio at the chosen percentile of its simulated distribution at time $T_j$.
- $c_j$ is the threshold ratio.
- $\bar M_j$ is the average required capital at that time.
- $r$ is the discount rate, taken as the projected return on the assets.

A negative amount is capital the insurer needs to raise. If all the objectives count equally, the smallest release is binding.

> [!example]- Can this insurer pay a special dividend? {Example}
> The discount rate is $5\%$. The ratios are at the 5th percentile, and required capital is in $\$$ millions.
>
> | Objective | Year | Ratio | Threshold | Required capital |
> | --- | ---: | ---: | ---: | ---: |
> | Avoid regulatory action | 1 | 260% | 200% | 100 |
> | Keep the rating | 3 | 132% | 125% | 500 |
> | Avoid regulatory action | 4 | 190% | 200% | 110 |
>
> > [!answer]-
> > - Year 1: $0.60 \times 100/1.05 = 57.1$.
> > - Year 3: $0.07 \times 500/1.05^3 = 30.2$.
> > - Year 4: $-0.10 \times 110/1.05^4 = -9.0$.
> > - The smallest is $-9.0$, so the insurer is short by about $\$9$ million and shouldn't pay the dividend.
> > - The one-year view alone would have allowed $\$57$ million. Risk builds up over time, and growth raises required capital.
> > - The insurer has time to retain earnings before year 4. An insurer that can't raise capital easily should act sooner.

## Standard formulas and an insurer's own model

A regulator's or rating agency's formula applies the same charges to every insurer. It is comparable and hard to manipulate, but it can miss a risk that is particular to one insurer. An economic capital model fits the insurer's own risks. It has weaknesses of its own:

- the result depends on the horizon and the percentile chosen,
- extreme percentiles rest on little data,
- it tests insolvency, although a downgrade may come much sooner,
- a run-off view leaves out new business and the insurer's future growth.

An insurer therefore uses both. Its [[ORSA]] compares its own view with the formula, and its [[Internal Target Capital Ratio|internal target]] is above the supervisor's. In Canada, [[FCT|financial condition testing]] then checks whether capital stays adequate in adverse scenarios.

> [!example]- Which measure should the insurer give more weight here? {Example}
> An insurer sells nearly all its policies in one region exposed to a pandemic and to a fall in property values. The standard formula shows a ratio of $210\%$. Its own model shows that a 1-in-200 year would use all its capital.
>
> - The formula assumes a typical spread of business, so it understates the concentration.
> - The insurer should set its target from its own model, and keep reporting the formula's ratio.
> - It should also test the model, since a 1-in-200 result is uncertain.

> [!trap] Meeting the regulatory minimum and calling capital adequate
> The minimum protects policyholders. An insurer just above it may already have lost its rating and its ability to sell.
