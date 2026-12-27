---
id: "f1pc-an-006"
exam: "Exam F1PC"
topic: "Elasticity"
learning_objective: "Portfolio analytics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Elasticity
  - Concepts/Logistic+Regression
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:50dab24b9050fec1c5f8cdc91087bf9323a0656ee567311e8a95aa0ae2615974
  sources:
    - "Guven and McPhail, Beyond the Cost Model, CAS E-Forum, Spring 2013, pp. 1-7, 13-17, https://www.casact.org/pubs/forum/13spforum/Guven_McPhail.pdf, sha256:bad9c9dcb47c30c293a9633a94fbc4c3138f9a52e4ccf009217a5b4a8b0dc3b0"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 258-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-006.md
---

An insurer's retention model for tenant insurance gives the log-odds of renewal as $\eta = 1.8 - 6r$, where $r$ is the rate change offered at renewal. The average premium is \$400 before any change. Expected claims and expenses are \$340 for each policy renewed.

## Part a (2 points)

Calculate the price elasticity of renewal demand for a 5% rate increase, measured from no rate change.

### Explanation

With no change, $\eta = 1.8$ and the renewal probability is

$$\frac{1}{1 + e^{-1.8}} = 0.8581$$

With a 5% increase, $\eta = 1.5$ and the probability is

$$\frac{1}{1 + e^{-1.5}} = 0.8176$$

Demand changes by the ratio of the two probabilities, less 1:

$$\frac{0.8176}{0.8581} - 1 = -4.73\%$$

The elasticity is

$$\frac{-4.73\%}{5\%} = -0.95$$

It is usually quoted without the sign, as 0.95.

## Part b (1.5 points)

Calculate the expected premium and the expected profit for each policy up for renewal, with and without the 5% increase.

### Explanation

| | No change | 5% increase |
|---|---|---|
| Premium if renewed | \$400 | \$420 |
| Expected premium | 0.8581 × 400 = \$343.26 | 0.8176 × 420 = \$343.38 |
| Profit if renewed | \$60 | \$80 |
| Expected profit | 0.8581 × 60 = \$51.49 | 0.8176 × 80 = \$65.41 |

Demand is slightly inelastic, so expected premium is almost unchanged. Expected profit rises by about 27%, because fewer policies carry claims and expenses.

## Part c (1 point)

Give two reasons why the calculation in part b might mislead the insurer.

### Explanation

Any two of these are acceptable:

- The customers who leave may not be average. If those with low expected claims are more likely to leave, the cost of the remaining policies will be above \$340.
- The model was fitted to past offers. Competitors' prices and shopping habits may have changed since.
- One renewal is too short a horizon. A lost customer also takes the profit from later renewals.
- Fixed expenses do not fall when policies are lost, so the expense for each remaining policy rises.

Source for the method: Werner and Modlin, *Basic Ratemaking*, Chapter 13, pp. 258–260; Guven and McPhail, "Beyond the Cost Model", CAS *E-Forum*, Spring 2013.
