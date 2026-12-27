---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:eb16b1fd58b0d47785ddbd72e04b7df694476bc565d695d67093f91fceb9e625
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), model parameters; Appendix A, sections 1, 2, 4, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, longevity, plan sponsor and strategic risks, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Demographic Risk.md
---

A **Demographic Risk** is the risk that the people an insurer covers live, die, fall ill, retire or give up their policies in a pattern different from the one assumed, or that the mix of people who buy from it changes. The CIA's guidance on [[FCT|financial condition testing]] gives the overall trend in mortality, lapse or morbidity as the demographic parameters of a life insurer's model.

| Change in the population | Who gains and who loses |
| --- | --- |
| People live longer | [[Life Insurance|Life insurance]] pays later. [[Annuity Contract|Annuities]] pay for longer ([[Longevity Risk]]) |
| Deaths rise | Life insurance pays sooner, and annuities pay for less time ([[Mortality Risk]]) |
| More people are ill, or ill for longer | Disability, critical illness and long-term care claims rise ([[Morbidity]]) |
| Policyholders keep or drop their policies more than assumed | Depends on whether the policy's cash value is above or below its liability ([[Lapse]]) |
| Fewer young families, more retirees | Sales move from life insurance toward annuities, and the insurer's risks move with them |

## Trend risk

Demographic change is slow, and it affects a whole block at once. An error in the trend is therefore not reduced by selling more policies. Suppose, to keep the arithmetic simple, that everyone dies at the same rate $q$ each year at every age. The present value of an annuity of 1 a year, paid at each year end while the person lives, is

> $$a = \frac{1 - q}{i + q}$$

- $i$ is the interest rate.

The present value of an insurance of 1, paid at the end of the year of death, is

> $$A = \frac{q}{i + q}$$

> [!example]- What does a 20% fall in mortality do to an annuity and to an insurance? {Example}
> The death rate is assumed to be 5% a year and turns out to be 4%. The interest rate is 4%.
>
> > [!answer]-
> > - Annuity of 1: from $0.95/0.09 = 10.56$ to $0.96/0.08 = 12.00$, a rise of 13.7%.
> > - Insurance of 1: from $0.05/0.09 = 0.556$ to $0.04/0.08 = 0.500$, a fall of 10.0%.
> > - The annuity writer loses and the life insurer gains from the same change.

## Offsetting products

An insurer that sells both products has a natural hedge, because one gains when the other loses. The hedge is partial. Annuitants and life insurance customers differ in age, health and wealth, so their mortality doesn't move together exactly.

> [!example]- How much life insurance would offset the annuity loss in the example above? {Example}
> The insurer pays annuities that total $\$30$ million a year.
>
> > [!answer]-
> > - The annuity loss is $30(12.00 - 10.56) = \$43.3$ million.
> > - Each $\$1$ of insurance gains $0.5556 - 0.5000 = \$0.0556$.
> > - The insurance needed is $43.3/0.0556 = \$780$ million of face amount.
> > - This holds only if the same change in mortality reaches both groups.

## Pension plans

A pension plan carries demographic risk through its members and through its sponsor's workforce. CAPSA's [Guideline No. 10](https://www.capsa-acor.org/Documents/View/2101) describes it in several places:

| Risk in the guideline | How the people differ from what was assumed |
| --- | --- |
| Longevity | Members live longer, so a defined benefit plan has losses and needs more funding, and a target benefit plan may have to reduce benefits |
| Plan sponsor | The workforce shrinks or grows more slowly than the plan's past membership would suggest |
| Strategic | A new group joins the plan with very different ages, service or benefits |

Members' choices matter as well. If more of them retire early on a subsidized pension than assumed, the plan pays for longer and has less time to earn returns.

> [!example]- What do extra early retirements cost this plan? {Example}
> A pension from age 60 is worth $\$540{,}000$ today, and the same member's pension from age 65 is worth $\$450{,}000$. The actuary assumed that 20 of 100 members would retire at 60, and 35 did.
>
> > [!answer]-
> > - Each early retirement costs $540{,}000 - 450{,}000 = \$90{,}000$ more.
> > - The 15 extra retirements cost $15 \times 90{,}000 = \$1.35$ million.
> > - Changing the assumption for the members still working would add to the liabilities again.

## Measuring it

OSFI's capital test for life insurers splits each insurance risk into four parts:

1. **Level:** the assumption is wrong today.
2. **Trend:** it changes in future in a way that was not assumed.
3. **Volatility:** results fluctuate at random.
4. **Catastrophe:** one large event, such as a pandemic, changes the rate for a time.

The first two describe most demographic change. The usual checks are an actual-to-expected study for the level, and [[Scenario Analysis|scenarios]] for the trend, because past data may not show the turn.

> [!trap] Assuming the insured change with the population
> Census figures cover everyone. Insured lives have been underwritten, and people who choose to buy an annuity tend to be in better health. An insurer adjusts a population trend before it uses it.
