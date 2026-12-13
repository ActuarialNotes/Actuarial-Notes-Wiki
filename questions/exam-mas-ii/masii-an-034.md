---
id: "masii-an-034"
exam: "Exam MAS-II"
topic: "Bühlmann Credibility"
learning_objective: "Introduction to Credibility"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Bühlmann+Credibility
  - Concepts/Expected+Value+of+Process+Variance
  - Concepts/Variance+of+Hypothetical+Means
answer: "16|0.20|324"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e9f5d252ca38cc2ef2e95e1babbfc92c765b193914d1a40e85c8de2e924f3f75
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-034.md
---
For a portfolio of risks, the expected value of the process variance of annual aggregate losses is 8,000 and the variance of the hypothetical means is 500. The overall mean is 300. One risk has 4 years of experience with average annual aggregate losses of 420.

Bühlmann's $k$ is {{1}}, the risk's credibility is {{2}}, to two decimal places, and its Bühlmann credibility estimate of next year's aggregate losses is {{3}}.

## Explanation

$$
\begin{align*}
k &= \frac{\text{EPV}}{\text{VHM}} = \frac{8{,}000}{500} = \mathbf{16} \\
Z &= \frac{n}{n + k} = \frac{4}{4 + 16} = \mathbf{0.20} \\
\text{Estimate} &= Z\bar{X} + (1 - Z)\mu = 0.20(420) + 0.80(300) = \mathbf{324}
\end{align*}
$$

**Common wrong entries**

- **0.0625** for $k$ inverts the ratio (VHM over EPV), which gives $Z = 0.98$ and an estimate near the risk's own 420.
- **0.80** for $Z$ is the weight on the overall mean, not on the risk's experience.
