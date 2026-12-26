---
id: "f2fie-an-223"
exam: "Exam F2FIE"
topic: "Black's Model"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Black's+Model
  - Concepts/Interest+Rate+Model
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:944ec96a50fc224aa75981468891532726e503c171f5c29856f66d76f6ece718
  sources:
    - "A guide to the Bachelier model, sha256:25ce7efaf7af655f1cebed8d76d7966db84911efcc8646c9edbeadc74ed7d448 — https://arxiv.org/pdf/2104.08686"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-223.md
---

A three-month forward rate is 0.10% and is quoted with a normal volatility of 0.55% a year. A caplet has a strike of -0.25%, one year until the rate is set, a payment period of 0.25 of a year and a notional of \$40 million. The discount factor to payment is 0.999.

## Part a (3 points)

Calculate the price of the caplet with the normal model, $(F - K)N(d) + \sigma\sqrt{T}\,n(d)$, where $d = (F-K)/(\sigma\sqrt T)$ and $n$ is the standard normal density.

### Answer

About \$43,700

### Explanation

- $d = 0.35/0.55 = 0.6364$, $N(d) = 0.7377$ and $n(d) = 0.3258$
- Value per unit: ${}0.0035(0.7377) + 0.0055(0.3258) = 0.002582 + 0.001792 = 0.004374$
- Price: ${}40{,}000{,}000 \times 0.25 \times 0.999 \times 0.004374 = \$43{,}697$

## Part b (2 points)

Explain what goes wrong if this caplet is put into the ordinary Black model.

### Explanation

**Sample answer**

Black's model takes the logarithm of $F/K$. The strike is negative and the forward positive, so the ratio is negative and has no logarithm. The model also assumes that the rate can never go below zero, so an option struck below zero would be certain to be exercised. The market doesn't price it that way.

**What earns credit:** the logarithm of a negative number, and the assumption of positive rates.

## Part c (1 point)

A floorlet with the same terms is also needed. Find its value per unit from Part a.

### Answer

0.00087

### Explanation

A caplet less a floorlet is worth $F - K$ per unit before discounting. The floorlet is ${}0.004374 - 0.0035 = 0.000874$.

Source: [*A Black–Scholes user's guide to the Bachelier model*](https://arxiv.org/pdf/2104.08686). The figures are the solution's own.
