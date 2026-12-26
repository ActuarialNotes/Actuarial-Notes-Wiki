---
id: "capstone-an-131"
exam: "Exam ACIA-CAPSTONE"
topic: "Creating New Distributions"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Creating+New+Distributions
  - Concepts/Mixture+Distribution
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:f3b6b505893c274ec60564c6204552dd31957355bb48d81eeed5eaf94beffab1
  sources:
    - "Actuarial Community, Loss Data Analytics, section 3.3, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-131.md
---

An actuary builds severity models from simple distributions. Amounts are in thousands of dollars.

## Part a (3 points)

The natural logarithm of a claim, measured in dollars, is normal with ${}\mu = 6$ and ${}\sigma = 0.8$. Inflation of 10% applies to every claim. Calculate the probability that a claim exceeds \$1,000 after inflation, to three decimal places.

### Answer

0.155

### Explanation

- Exponentiating a normal variable gives a lognormal claim with ${}\mu = 6$ and ${}\sigma = 0.8$.
- Multiplying by 1.10 adds ${}\ln 1.10 = 0.0953$ to $\mu$ and leaves $\sigma$ alone.
- ${}z = (\ln 1{,}000 - 6.0953)/0.8 = 1.0156$, so the probability is ${}1 - \Phi(1.0156) = 0.155$.

Before inflation it is 0.128. The share of claims above a fixed amount rises by much more than 10%.

## Part b (2 points)

In another line, 70% of claims are exponential with mean 0.5 and 30% are exponential with mean 2. Calculate the probability that a claim exceeds 1, to three decimal places.

### Answer

0.277

### Explanation

${}0.70e^{-1/0.5} + 0.30e^{-1/2} = 0.0947 + 0.1820 = 0.277$.

An exponential with the same overall mean, 0.95, gives ${}e^{-1/0.95} = 0.349$. A mixture averages probabilities, not means.

## Part c (3 points)

Compare multiplying by a constant with mixing, as ways of building a severity model. State when each is suitable.

### Explanation

**Sample answer**

- Multiplying by a constant changes the scale and keeps the shape. It suits uniform inflation or a change of currency, where every claim changes by the same factor.
- Mixing combines different distributions, so the shape changes. It suits a portfolio made up of different kinds of claim, such as minor and serious injuries, when the kind isn't recorded in the data.
- A mixture of exponentials has a heavier tail than a single exponential with the same mean. It also has more parameters, so it needs more data.

Source: Actuarial Community, [*Loss Data Analytics*](https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html), section 3.3, on creating new distributions. The figures are the solution's own.
