---
id: "f3pc-an-030"
exam: "Exam F3PC"
topic: "Extreme Value Theory"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Extreme+Value+Theory
  - Concepts/Generalized+Pareto+Distribution
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:962ccf76446c31aa9372412bde990573ddb2ce05a50e406e620070ac86fb06e4
  sources:
    - "McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory (ASTIN Bulletin 27, 1997), section 3.4 and pp. 13, 16, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-030.md
---

An actuary has 1,500 liability losses. Of these, 75 are above a threshold of $\$2$ million. A generalized Pareto distribution fitted to the 75 excesses has shape $\xi = 0.40$ and scale $\sigma = \$1.5$ million, so that for an excess $y$

$$\Pr(\text{excess} > y) = \left(1 + \frac{\xi y}{\sigma}\right)^{-1/\xi}$$

## Part a (3 points)

Estimate the probability that a loss exceeds $\$8$ million.

### Explanation

- Share of losses above the threshold: $75/1{,}500 = 0.05$.
- Given a loss above $\$2$ million, the excess must pass $8 - 2 = \$6$ million: $\left(1 + \dfrac{0.40(6)}{1.5}\right)^{-2.5} = 2.6^{-2.5} = 0.0917$.
- $\Pr(X > 8) = 0.05(0.0917) = \mathbf{0.0046}$, about one loss in 220.

Using 0.0917 as the answer is a common slip. It is the probability for a loss already known to be above the threshold.

## Part b (3 points)

Estimate the 99.9th percentile of the losses.

### Explanation

Set the probability of a larger loss equal to 0.001:

$$0.05\left(1 + \frac{0.40(x - 2)}{1.5}\right)^{-2.5} = 0.001$$

$$1 + \frac{0.40(x - 2)}{1.5} = 0.02^{-0.4} = 4.782$$

$$x = 2 + \frac{1.5}{0.40}(4.782 - 1) = \mathbf{\$16.2\text{ million}}$$

## Part c (2 points)

Explain why the actuary uses the data for the 0.05 and a fitted distribution for the rest.

### Explanation

There are 1,500 losses, so the share above $\$2$ million is well estimated by counting. Far above the threshold there may be only one or two losses, or none, so counting gives a poor estimate or zero. The generalized Pareto distribution is the limiting form of the excesses over a high threshold for a wide class of distributions, which gives a reason to extend it beyond the largest loss seen.
