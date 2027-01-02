---
id: "masi-an-180"
exam: "Exam MAS-I"
topic: "Maximum Likelihood Estimation"
learning_objective: "Statistics"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Maximum+Likelihood+Estimation
  - Concepts/Exponential+Distribution
answer: "1250|0.2019"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7b8f439360a9a2e4a7de0e0ee3893412ee78698a80a4cdfe2270f76b2ded722b
  sources:
    - "Siegrist, Random, Maximum Likelihood, gamma with known shape k: the MLE of the scale is M/k, so the sample mean for k = 1, the exponential, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-180.md
---
Four claim amounts, 400, 900, 1,300 and 2,400, are modelled as a sample from an exponential distribution with mean $\theta$.

The maximum likelihood estimate of $\theta$ is {{1}}. Under the fitted distribution, the probability that a claim exceeds 2,000 is {{2}}, to four decimal places.

## Explanation

For an exponential sample the log-likelihood is $\ell(\theta) = -n\ln\theta - \dfrac{\sum x_i}{\theta}$. Setting its derivative to zero gives the sample mean:

$$
\begin{align*}
\hat\theta &= \bar{x} = \frac{400 + 900 + 1{,}300 + 2{,}400}{4} = \mathbf{1{,}250} \\
P(X > 2{,}000) &= e^{-2{,}000/1{,}250} = e^{-1.6} = \mathbf{0.2019}
\end{align*}
$$

**Common wrong entries**

- **1,100** is the sample median. The exponential's maximum likelihood estimate is the mean, which uses every claim's size.
- **0.7981** is the probability that a claim is *at most* 2,000.
