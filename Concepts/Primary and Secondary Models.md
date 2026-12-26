---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2dadf30151354309ef2b3956fd230c43b2dcd4993f5f2c91b8c510ca7843ce34
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Primary and Secondary Models.md
---

A **Primary Model** solves an actuarial problem directly, by finding the price, the reserve or the funding required. A **Secondary Model** supplies a value that the primary model needs, such as a mortality rate, a trend or an expected claim cost. The terms come from the SOA's Fundamentals of Actuarial Practice module, which uses "secondary" models and methods to define the parameters of pricing, reserving and funding models.

| Problem | Primary model | Secondary models that supply its inputs |
| :--- | :--- | :--- |
| [[Insurance Pricing\|Pricing]] a term life policy | [[Equivalence Principle\|Equivalence principle]] or a profit test | Mortality and lapse studies, an expense analysis |
| Pricing a group health plan | Expected claims plus a loading | [[Experience Rating]], a claim cost [[Trend\|trend]] |
| [[Reserve\|Reserving]] for unpaid claims | A development method | Selection of development factors, a tail factor |
| [[Funding]] a pension plan | A projection of benefits and contributions | Mortality, salary and investment return models |

The two are linked by the [[Fundamental Actuarial Formula|fundamental actuarial formula]]. The primary model solves it for one unknown, and secondary models fill in the rest.

> [!example]- Which is primary and which is secondary in this group premium? {Example}
> An [[Experience Study|experience study]] and a credibility formula give an expected claim cost of $\$420$ a member a month. The premium is claims divided by the target loss ratio of 84%.
>
> > [!answer]-
> > - The primary model is the premium formula: $420/0.84 = \$500$ a member a month.
> > - The experience study and the credibility formula are secondary, because they supply the $\$420$.

## Classifying by use

A model is primary or secondary because of how its result is used in a given problem. The same model can be either one. An experience-rating formula is primary when it sets a group's renewal premium. It is secondary when it supplies the expected claims in a larger pricing model.

## Errors from a secondary model

An error in a secondary model passes into the primary model's answer, even if the primary model is correct. Its effect is found by changing the input and running the primary model again.

> [!example]- In the example above, the study understated claims by 5%. How far is the premium from what it should be? {Example}
> - Claims should be $420 \times 1.05 = \$441$.
> - The premium should be $441/0.84 = \$525$.
> - The premium is $\$25$ too low, although the premium formula was right.

> [!trap] Validating only the primary model
> A pricing model can pass every test of its arithmetic with a poor assumption inside it. The secondary models need their own review ([[Model Validation]]).
