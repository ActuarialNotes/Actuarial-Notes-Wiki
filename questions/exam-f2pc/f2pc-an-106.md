---
id: "f2pc-an-106"
exam: "Exam F2PC"
topic: "Markov Chain Monte Carlo"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Markov+Chain+Monte+Carlo
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:f085e3c3144aebbae15db1913d5cc995ba2045c7c088c7abb05b6c8336d79483
  sources:
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 7-18, 31, 37 and 78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-106.md
---

You test a Mack model by fitting it to the incurred claims triangles of 20 insurers as they stood ten years ago. For each insurer you record the percentile of the model's distribution at which the actual ultimate claims fell.

$$1,\ 2,\ 3,\ 5,\ 8,\ 12,\ 31,\ 38,\ 44,\ 52,\ 57,\ 63,\ 70,\ 88,\ 91,\ 93,\ 95,\ 97,\ 98,\ 99$$

## Part a (2 points)

Calculate how many outcomes fell below the 10th percentile or above the 90th percentile, compare this with the number expected, and state what it says about the model.

### Explanation

- Below the 10th percentile: 5 outcomes (1, 2, 3, 5 and 8).
- Above the 90th percentile: 6 outcomes (91, 93, 95, 97, 98 and 99).
- Total: **11 of 20**. If the model were right, 20% of outcomes, or **4 of 20**, would be expected there.

Actual results fell in the tails far more often than the model allows, and about equally at both ends. The model isn't biased high or low overall, but its distribution is **too narrow**. A risk adjustment set at a percentile of this distribution would be too small.

## Part b (1.5 points)

Describe one feature that a Bayesian model fitted by Markov chain Monte Carlo (MCMC) can include to address this result, and explain why it helps.

### Explanation

**Sample answer.** Allow correlation between accident years. The Mack model treats accident years as independent, so high and low years partly cancel in the total. If one year's claims running above expectation makes it more likely that the next year's will too, there is less cancelling, and the distribution of the total is wider.

In a Bayesian model the correlation is another parameter with its own prior distribution, and its uncertainty flows into the results. Meyers's correlated accident year model does this for incurred claims, and in his tests its percentiles were closer to even than those of the same model without the correlation, which behaved much like the Mack model (*Stochastic Loss Reserving Using Bayesian MCMC Models*, 2nd edition, pp. 37 and 78).

## Part c (1.5 points)

On **paid** triangles for the same insurers, 15 of the 20 outcomes fell below the 40th percentile. Interpret this result, suggest a cause to investigate, and name the MCMC feature that could reflect it.

### Explanation

**Sample answer.** Only 8 of 20 outcomes would be expected below the 40th percentile. Actual claims came in lower than the model's centre too often, so the paid model is **biased high**.

One cause to investigate is claims being settled faster than before. More is then paid by each age, and applying the old development factors to those larger payments overstates the ultimate.

A Bayesian model can add a parameter that changes the payment pattern gradually by accident year. If the parameter is zero the model has a constant pattern, and the data decide how far from zero it moves. Meyers calls this the changing settlement rate model (p. 31).
