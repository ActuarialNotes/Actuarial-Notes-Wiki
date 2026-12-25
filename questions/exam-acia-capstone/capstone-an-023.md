---
id: "capstone-an-023"
exam: "Exam ACIA-CAPSTONE"
topic: "Median"
learning_objective: "A1. Probability"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Median
  - Concepts/Cumulative+Distribution+Function+(CDF)
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:cdc71937efad2ac89ea61d156c6925e0cc7b4468707d35893324f7fd0c63f8c4
  sources:
    - "Siegrist (randomservices.org), Distribution and Quantile Functions, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-023.md
---

Losses under a dental plan have the cumulative distribution function

$$
F(x) = 1 - e^{-\sqrt{x/1000}}, \quad x > 0
$$

For each loss, the plan pays 80% of the amount above a deductible of \$200, and nothing if the loss is below the deductible.

## Part a (1 point)

Calculate the median loss. Give your answer to the nearest dollar.

### Answer
480

### Explanation

Set the distribution function to one half and solve for $m$:

$$
\begin{align*}
e^{-\sqrt{m/1000}} &= 0.5 \\
m &= 1000(\ln 2)^2 \\
&= \mathbf{480.45}
\end{align*}
$$

- An answer of 693 is ${}1000 \ln 2$, the median of an exponential loss with mean 1,000. It leaves out the square root.

## Part b (2 points)

Calculate the median of the amount the plan pays for a loss, counting a loss below the deductible as a payment of 0. Give your answer to the nearest dollar.

### Answer
224

### Explanation

The payment never falls as the loss rises, so the median loss gives the median payment:

$$
0.8(480.45 - 200) = \mathbf{224.36}
$$

- An answer of 184 is ${}0.8(480.45) - 200$, which takes the deductible off after the 80% share.

## Part c (1 point)

The deductible is raised to \$500. Calculate the new median payment, on the same basis as in part b. Give your answer to the nearest dollar.

### Answer
0

### Explanation

The median loss of 480.45 is now below the deductible, so the median payment is **0**. As a check, $F(500) = 1 - e^{-\sqrt{0.5}} = 0.507$, so slightly more than half of all losses pay nothing.

- A negative answer comes from ${}0.8(480.45 - 500)$. The plan never pays less than 0.
