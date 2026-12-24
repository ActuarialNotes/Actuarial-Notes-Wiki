---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b81dd6e8652ffa3efccf2e17e809f9b18b92388054cf203283deeb079555bbeb
  sources: []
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

## Measuring it

OSFI's capital test for life insurers splits each insurance risk into four parts:

1. **Level:** the assumption is wrong today.
2. **Trend:** it changes in future in a way that was not assumed.
3. **Volatility:** results fluctuate at random.
4. **Catastrophe:** one large event, such as a pandemic, changes the rate for a time.

The first two describe most demographic change. The usual checks are an actual-to-expected study for the level, and [[Scenario Analysis|scenarios]] for the trend, because past data may not show the turn.

> [!trap] Assuming the insured change with the population
> Census figures cover everyone. Insured lives have been underwritten, and people who choose to buy an annuity tend to be in better health. An insurer adjusts a population trend before it uses it.
