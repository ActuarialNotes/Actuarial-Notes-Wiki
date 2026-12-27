---
id: "f2pc-an-105"
exam: "Exam F2PC"
topic: "Markov Chain Monte Carlo"
learning_objective: "Estimation of unpaid claims – advanced topics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Markov+Chain+Monte+Carlo
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:816edca81a562ea7f6f66806df053b7e20c5d744cfb56a9aadc9be9bcd1ae455
  sources:
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 7-18, 31, 37 and 78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-105.md
---

You fit a Bayesian model of ultimate claims for one accident year with Markov chain Monte Carlo (MCMC). To check the software by hand, you take five sets of parameters from the posterior sample. For each set, the model gives the mean and standard deviation of ultimate claims, in millions of dollars.

| Parameter set | Mean | Standard deviation |
| --- | ---: | ---: |
| 1 | 38.0 | 2.0 |
| 2 | 40.0 | 3.0 |
| 3 | 42.0 | 2.5 |
| 4 | 37.0 | 3.5 |
| 5 | 43.0 | 3.0 |

Treat the five sets as the whole posterior distribution, each with probability 0.2. Claims paid to date are \$28.0 million.

## Part a (2.5 points)

Calculate the process standard deviation, the parameter standard deviation and the total standard deviation of ultimate claims.

### Explanation

The mean is ${}(38 + 40 + 42 + 37 + 43)/5 = 40.0$.

- Process variance is the average of the variances: ${}(4 + 9 + 6.25 + 12.25 + 9)/5 = 8.10$, so the process standard deviation is **\$2.85 million**.
- Parameter variance is the variance of the means: ${}(4 + 0 + 4 + 9 + 9)/5 = 5.20$, so the parameter standard deviation is **\$2.28 million**.
- Total variance is ${}8.10 + 5.20 = 13.30$, so the total standard deviation is **\$3.65 million**.

## Part b (1 point)

Calculate the mean and coefficient of variation of unpaid claims.

### Explanation

Paid claims are known, so taking them off changes the mean and leaves the standard deviation the same.

- Mean unpaid: ${}40.0 - 28.0 =$ **\$12.0 million**.
- Coefficient of variation: ${}3.65 / 12.0 =$ **30.4%**.

The same standard deviation is only 9.1% of ultimate claims, so a report should say which amount a coefficient of variation refers to.

## Part c (1.5 points)

Explain how the full posterior sample would be used to estimate the 90th percentile of ultimate claims, and what would go wrong if an analyst used only the average of the sampled parameters.

### Explanation

**Sample answer.** For each of the sampled parameter sets, often 10,000 of them, simulate one value of ultimate claims from the model with those parameters. The 10,000 results form the predictive distribution, and the 90th percentile is the value that 90% of them fall below. Meyers uses this procedure (*Stochastic Loss Reserving Using Bayesian MCMC Models*, 2nd edition, p. 18).

Using only the average parameters would treat them as known. The spread would then include process risk alone, about \$2.85 million here in place of \$3.65 million, and the 90th percentile would be too low.
