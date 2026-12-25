---
id: "f2fie-an-222"
exam: "Exam F2FIE"
topic: "Black's Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Black's+Model
  - Concepts/Caplet+Volatility
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:94c223dc159528460e83bb0f849523c5192fce214af865e18e58285d9cd2d980
  sources:
    - "A guide to the Bachelier model, sha256:25ce7efaf7af655f1cebed8d76d7966db84911efcc8646c9edbeadc74ed7d448 — https://arxiv.org/pdf/2104.08686"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-222.md
---

A six-month forward rate is -0.35%. A caplet on it has a strike of -0.10%, a notional of \$25 million and two years until the rate is set. The payment period is 0.5 of a year. The discount factor to the payment date is 1.008, above one because rates are negative.

The market quotes a volatility of 28% for a shifted lognormal model with a shift of 2.00%.

## Part a (3 points)

Calculate the price of the caplet.

### Answer

About \$21,500

### Explanation

Add the shift to both rates: $F' = 1.65\%$ and $K' = 1.90\%$.

- $d_1 = \dfrac{\ln(1.65/1.90) + 0.28^2(2)/2}{0.28\sqrt2} = -0.1583$ and $d_2 = -0.1583 - 0.3960 = -0.5543$
- $N(d_1) = 0.4371$ and $N(d_2) = 0.2897$
- Value per unit: ${}0.0165(0.4371) - 0.0190(0.2897) = 0.001708$
- Price: ${}25{,}000{,}000 \times 0.5 \times 1.008 \times 0.001708 = \$21{,}523$

## Part b (2 points)

A trader puts the quoted 28% into a system that uses a shift of 3.00% and gets \$40,523. Explain the difference.

### Explanation

**Sample answer**

A shifted lognormal volatility has a meaning only with its own shift. The absolute size of the rate's moves is about the volatility times the shifted rate. With a 2% shift that is ${}28\% \times 1.65\% = 0.46\%$ a year. With a 3% shift it is ${}28\% \times 2.65\% = 0.74\%$. The system has priced a rate that moves far more.

The volatility must be converted, so that both models give the same price. Here the 3% shift needs a volatility of about 17.8%.

**What earns credit:** the volatility belongs to its shift, and an argument from the absolute size of moves or from matching the price.

## Part c (2 points)

Compare the shifted lognormal model with a normal model for a market in which rates may fall further.

### Explanation

**Sample answer**

The shifted model needs a shift chosen in advance. It can't give a rate below -2.00% here, and if the market gets close to that limit every quote has to be restated with a larger shift. The normal model has no lower limit, so the quotes stay valid as rates fall. Its weakness is that the size of moves doesn't depend on the level of rates, and it gives some chance to very negative rates.

**What earns credit:** the lower limit and restating of the shift, against the normal model's freedom and its fixed size of moves.

Source: [*A Black–Scholes user's guide to the Bachelier model*](https://arxiv.org/pdf/2104.08686), on displaced lognormal and normal models. The figures are the solution's own.
