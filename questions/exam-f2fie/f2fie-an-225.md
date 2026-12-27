---
id: "f2fie-an-225"
exam: "Exam F2FIE"
topic: "Variance Gamma Model"
learning_objective: "Advanced option pricing"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Variance+Gamma+Model
answer: "B"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:87fc8bd024bb10a176d2cf509adf80e1704e67b680a1a64b8ac4e19e8ccc107d
  sources:
    - "Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf"
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-225.md
---

In a symmetric variance gamma model, with $\theta = 0$, the kurtosis of the log return over $t$ years is ${}3(1 + \nu/t)$. The one-month returns of a stock have a kurtosis of 6. What does the model give for six-month returns, and what does this imply for option prices?

- A) 3.0, so the smile disappears for every option longer than a month
- B) 3.5, so the smile is much flatter for six-month options than for one-month options
- C) 4.5, so the smile is about half as steep at six months
- D) 6.0, so the smile is the same for all expiries
- E) 21.0, so the smile grows steeper with the time to expiry

## Explanation

From one month, ${}3(1 + 12\nu) = 6$ gives $\nu = 1/12$. At six months the kurtosis is ${}3[1 + (1/12)/0.5] = 3.5$. The return gets close to normal as independent steps add up, so the implied volatilities flatten.

**Why not the others**

- **A** — The kurtosis falls towards 3 and doesn't reach it at a fixed date.
- **C** — Halves the excess kurtosis. It falls in proportion to ${}1/t$, so it is a sixth of its one-month value.
- **D** — Treats kurtosis as the same over every period.
- **E** — Multiplies the excess by six instead of dividing.

Quoted smiles for long options are often steeper than this model allows, which is a known weakness of models with independent steps.

Source: Madan, Carr and Chang, [*The Variance Gamma Process and Option Pricing*](https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf) (1998), on kurtosis; Haugh, [*The Black-Scholes Model*](http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf) (2016), on how the smile changes with expiry.
