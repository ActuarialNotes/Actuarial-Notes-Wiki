---
id: "f2fie-an-224"
exam: "Exam F2FIE"
topic: "Variance Gamma Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Variance+Gamma+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:a47aa53433ba00892e234e463c58ce8beb309b7aacd8159b030b5b4d7916c604
  sources:
    - "Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-224.md
---

An analyst models a stock that pays no dividends with a variance gamma process:

$$S_T = S_0\exp\left[(r + \omega)T + X_T\right], \quad X_T = \theta G + \sigma W(G)$$

$G$ is gamma time with mean $T$ and variance $\nu T$. The parameters are $\theta = -0.20$, $\sigma = 0.18$ and $\nu = 0.25$, and the risk-free rate is 3%.

## Part a (3 points)

Calculate $\omega = \frac{1}{\nu}\ln(1 - \theta\nu - \sigma^2\nu/2)$, and explain why the model needs it.

### Answer

0.180

### Explanation

${}1 + 0.20(0.25) - 0.0324(0.25)/2 = 1.04595$, and $\ln(1.04595)/0.25 = 0.1797$.

Under the risk-neutral measure the stock has to earn 3% on average. The expected value of $e^{X_1}$ is ${}1.04595^{-4} = 0.8355$, because the negative $\theta$ pulls the price down. The factor $e^{\omega} = 1.197$ cancels it. Without $\omega$ every call would be too cheap and put-call parity would fail against the market's forward price.

## Part b (2 points)

Calculate the standard deviation of the one-year log return.

### Answer

20.6%

### Explanation

The variance is $\sigma^2 + \nu\theta^2 = 0.0324 + 0.25(0.04) = 0.0424$, and its root is 20.6%. The random clock adds 0.01 to the variance, because with a non-zero drift $\theta$ a random amount of business time makes the return random too.

## Part c (2 points)

Describe the shape of the implied volatilities this model gives for one-month options, and name the parameter behind each feature.

### Explanation

**Sample answer**

The implied volatility is higher at low strikes than at high ones, because the negative $\theta$ makes large falls more likely than large rises. It is also higher for strikes far from the stock price on both sides than a flat line would be. That comes from $\nu$, which spreads the business time and thickens the tails.

$\sigma$ mostly sets the level.

**What earns credit:** the downward slope tied to $\theta$, and the curvature tied to $\nu$.

Source: Madan, Carr and Chang, [*The Variance Gamma Process and Option Pricing*](https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf) (1998). The figures are the solution's own.
