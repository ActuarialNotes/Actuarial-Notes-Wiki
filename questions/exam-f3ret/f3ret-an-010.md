---
id: "f3ret-an-010"
exam: "Exam F3RET"
topic: "Financial Time Series"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Financial+Time+Series
  - Concepts/Stochastic+Processes
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:8a5f6449d5dc2f8808be9ab8a0fb6b8e1e45410c1c0cf576d89f7bd76e812ec5
  sources:
    - "NYU Stern V-Lab, GARCH Model Documentation (long-run variance, mean reversion, half-life), sha256:c99a03db1a70d063687a62c3809f4de92372518f6c49a8af762ea6fe340f5f40 — https://vlab.stern.nyu.edu/docs/volatility/GARCH"
    - "Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-010.md
---

A pension fund models the daily return of its share portfolio, in percent, with a mean of zero and a variance that follows

$$\sigma_t^2 = 0.03 + 0.10\, r_{t-1}^2 + 0.85\, \sigma_{t-1}^2$$

Yesterday's variance was equal to its long-run value, and yesterday's return was $-3.5\%$.

## Part a (2 points)

Calculate today's volatility, in percent to two decimal places.

### Answer

1.33

### Explanation

The long-run variance is ${}0.03/(1 - 0.10 - 0.85) = 0.60$. Today's variance is

$$0.03 + 0.10 \times 3.5^2 + 0.85 \times 0.60 = 1.765$$

The volatility is $\sqrt{1.765} = \mathbf{1.33\%}$, against a long-run volatility of $\sqrt{0.60} = 0.77\%$.

## Part b (2 points)

The expected gap between the variance and its long-run value shrinks by a factor of 0.95 each day. Calculate the variance expected 20 days from today, and the number of days for the gap to halve.

### Explanation

$$0.60 + 0.95^{20} \times (1.765 - 0.60) = 0.60 + 0.3585 \times 1.165 = 1.018$$

The gap halves in $\ln 0.5 / \ln 0.95 = 13.5$ days. After about a month of trading the volatility is still expected to be about 1.0%, well above normal.

## Part c (2 points)

The fund's daily value at risk limit is based on the long-run volatility. Explain what the model says about the limit today, and give one feature of real returns that this model still misses.

### Explanation

Today's volatility is ${}1.33/0.77 = 1.7$ times the long-run figure. If returns were normal on the day, the true 95% loss would be about 2.2% of the portfolio, and the limit assumes about 1.3%. Losses beyond the limit's estimate should be expected more often than 1 day in 20 until the volatility settles.

The model depends on the square of the return, so a rise of 3.5% would have the same effect. Many studies of stock markets have found that a fall raises volatility more than a rise of the same size does. The model can't show this leverage effect. The evidence isn't unanimous: a study of returns within the day on recent U.S. stock data found no support for it. The model also has thin tails on any one day, while real returns often have heavier ones.

Source: Actuarial Notes, *Financial Time Series*, *ARCH Model* and *Stochastic Processes*.
