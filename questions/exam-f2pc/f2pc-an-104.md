---
id: "f2pc-an-104"
exam: "Exam F2PC"
topic: "Markov Chain Monte Carlo"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Markov+Chain+Monte+Carlo
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:08a82b770da40457bbcf863e10a53aa2a36f872f6be06497c6fc023837240e5c
  sources:
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 7-18, 31, 37 and 78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-104.md
---

Three stochastic models are fitted to the same 10-year paid claims triangle of one insurer. The table shows the estimate and standard deviation of total ultimate claims, in thousands of dollars.

| Model | Estimate | Standard deviation |
| --- | ---: | ---: |
| Mack | 39,177 | 1,442 |
| Bootstrap of an over-dispersed Poisson (ODP) model | 39,193 | 1,389 |
| Bayesian model fitted by Markov chain Monte Carlo (MCMC) | 40,121 | 2,487 |

## Part a (3 points)

For each approach, state how it produces its estimate of uncertainty and one feature or limitation that sets it apart from the other two.

### Explanation

| Approach | Where the uncertainty comes from | What sets it apart |
| --- | --- | --- |
| **Mack** | A formula for the standard deviation of chain ladder estimates, built on assumptions about the mean and variance of the next cumulative value | It assumes no distribution, so a percentile needs an added assumption, such as a lognormal with the same mean and standard deviation. |
| **Bootstrap ODP** | Simulation. New triangles are built by resampling the model's residuals, the model is refitted to each one, and future payments are simulated | It gives a full distribution. It works on incremental claims, so every column of the triangle must add up to a positive amount, and it is usually fitted to paid claims. |
| **Bayesian MCMC** | Simulation from the posterior distribution. The chain draws thousands of sets of parameters that are consistent with the data and the prior distributions, and an outcome is simulated from each set | The actuary chooses the form of the model and the priors, so it can include features such as a change in settlement speed. It takes more skill, computing and checking, and the priors must be justified. |

## Part b (2 points)

Calculate the coefficient of variation for the Mack and MCMC results. Then estimate the 75th percentile of ultimate claims for each, assuming a lognormal distribution. Use 0.674 for the 75th percentile of the standard normal distribution.

### Explanation

For a lognormal distribution with mean $m$ and coefficient of variation $c$, $\sigma^2 = \ln(1 + c^2)$ and $\mu = \ln m - \sigma^2/2$.

| | Mack | MCMC |
| --- | ---: | ---: |
| Coefficient of variation | ${}1{,}442/39{,}177 =$ **3.7%** | ${}2{,}487/40{,}121 =$ **6.2%** |
| $\sigma$ | 0.03679 | 0.06193 |
| 75th percentile, $e^{\mu + 0.674\sigma}$ | **40,134** | **41,751** |

The MCMC percentile is about 1,600 higher. A little under 1,000 of that comes from its higher mean, and the rest from its wider spread.

## Part c (1 point)

The actual ultimate claims turned out to be 40,000. A colleague concludes that the MCMC model is the best of the three because its estimate was closest. Explain why this evidence is weak, and what would be stronger.

### Explanation

**Sample answer.** The outcome is one draw from a distribution. 40,000 is within one standard deviation of all three estimates, so it doesn't contradict any of the models.

A stronger test fits each model to many triangles whose outcomes are known, and records the percentile at which each outcome fell. If a model describes the uncertainty well, those percentiles are spread evenly from 0 to 100.

The figures and this test are from Meyers, *Stochastic Loss Reserving Using Bayesian MCMC Models*, 2nd edition, Tables 4.1 and 5.2 and pp. 8–18.
