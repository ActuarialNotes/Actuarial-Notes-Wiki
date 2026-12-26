---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:2f730cbf8c89914587aadd23c421f8f460aa545780cb6afe8831d346273b672b
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), pp. 8-10; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "ASB, ASOP No. 56, Modeling (2019), §§3.1.5-3.1.6, 3.6.1; sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS), Ch. 7-8, PDF pp. 151-155; sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch. 3, PDF p. 34; sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Fuhrer, A Practical Approach to Assigning Credibility for Group Medical Insurance Pricing (SOA, 2015), pp. 3-4; sha256:b2c41c7aa7f14d066c0a81990dca632d7e87ed8e8895cffd6b56070303ca3e67 — https://www.soa.org/globalassets/assets/Files/Research/research-2015-practical-approach-assigning-credibility-group-medical.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Primary and Secondary Models.md
---

A **Primary Model** solves an actuarial problem directly, by finding the price, the reserve or the funding required. A **Secondary Model** supplies a value that the primary model needs, such as a mortality rate, a trend or an expected claim cost. The terms come from the SOA's Fundamentals of Actuarial Practice (FAP) module.

The module's public outline doesn't define either term. It says only that "secondary" models and methods define the parameters of pricing, reserving and funding models. The definitions here follow from that, and the table gives this page's own examples:

| Problem | Primary model | Secondary models that supply its inputs |
| :--- | :--- | :--- |
| [[Insurance Pricing\|Pricing]] a term life policy | [[Equivalence Principle\|Equivalence principle]] | A mortality table, a lapse study |
| Pricing a group health plan | Expected claims divided by a target loss ratio | [[Experience Rating]], a claim cost [[Trend\|trend]] |
| [[Reserve\|Reserving]] for unpaid claims | A development method | Selected development factors, a tail factor |
| [[Funding]] a pension plan | A projection of benefits and contributions | Mortality, salary and investment return models |

The [[Fundamental Actuarial Formula|fundamental actuarial formula]] links the two. The primary model solves it for one unknown, and secondary models fill in the rest.

> [!example]- Which is primary and which is secondary in this group premium? {Example}
> An [[Experience Study|experience study]] and a credibility formula give an expected claim cost of $\$420$ a member a month. The premium is claims divided by the target loss ratio of 84%.
>
> > [!answer]-
> > - The primary model is the premium formula: $420/0.84 = \$500$ a member a month.
> > - The experience study and the credibility formula are secondary, because they supply the $\$420$.

## Classifying by use

On this reading, a model is primary or secondary because of how its result is used, so the same model can be either one. A credibility formula that blends a group's own experience with a manual rate is primary if its result is the rate charged. It is secondary if its result is one input to a larger pricing model.

## Errors from a secondary model

An error in a secondary model passes into the primary model's answer, even if the primary model is correct. Changing the input and running the primary model again shows the effect. This is a sensitivity test.

> [!example]- In the example above, the study understated claims by 5% of its estimate. How far is the premium from what it should be? {Example}
> - Claims should be $420 \times 1.05 = \$441$.
> - The premium should be $441/0.84 = \$525$.
> - The premium is $\$25$ too low, although the premium formula was right.

> [!trap] Checking only the primary model
> Testing a model's formulas doesn't show that its inputs are right. In U.S. practice, [[ASOP 56 - Modeling (ASB - 2019)|ASOP No. 56]] asks for data and assumptions that suit the model's purpose as well as for testing of the model ([[Model Validation]]).
