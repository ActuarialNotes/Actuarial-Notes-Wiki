---
id: "capstone-an-006"
exam: "Exam ACIA-CAPSTONE"
topic: "Moment Generating Function"
learning_objective: "A1. Probability"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Moment+Generating+Function
  - Concepts/Joint+Probability+Function
  - Concepts/Covariance
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:574c4c091b97fd9520c193eb23898dc84b0eed14f657b8cccf4ce23f651c904d
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Generating Functions, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-006.md
---

Let $X$ be a household's number of auto claims in a year and $Y$ its number of home claims. Their joint moment generating function is

$$
M_{X,Y}(s,t) = 0.35 + 0.15e^{s} + 0.10e^{t} + 0.25e^{s+2t} + 0.15e^{2s+t}
$$

## Part a (1 point)

Calculate $P(X = 1)$. Give your answer to two decimal places.

### Answer
0.40

### Explanation

Each term $e^{sx + ty}$ is multiplied by $P(X = x, Y = y)$. The terms with $x = 1$ are ${}0.15e^{s}$ and ${}0.25e^{s + 2t}$:

$$
P(X = 1) = 0.15 + 0.25 = \mathbf{0.40}
$$

- An answer of 0.15 is $P(X = 1, Y = 0)$ only.

## Part b (2 points)

Calculate the covariance of $X$ and $Y$. Give your answer to three decimal places.

### Answer
0.275

### Explanation

The mixed derivative at $(0,0)$ gives $E[XY]$, and the first derivatives give the means:

$$
\begin{align*}
E[XY] &= (1)(2)(0.25) + (2)(1)(0.15) \\
&= 0.80 \\
E[X] &= 0.15 + 0.25 + 2(0.15) \\
&= 0.70 \\
E[Y] &= 0.10 + 2(0.25) + 0.15 \\
&= 0.75 \\
\text{Cov}(X, Y) &= 0.80 - (0.70)(0.75) \\
&= \mathbf{0.275}
\end{align*}
$$

- An answer of 0.800 stops at $E[XY]$.

## Part c (1 point)

Which statement about $X$ and $Y$ is correct?

- A) They are independent, because the joint function is finite for all $s$ and $t$.
- B) They are independent, because the joint function at $(0,0)$ is 1.
- C) They are not independent, because $M_{X,Y}(s,t)$ is not $M_X(s)\,M_Y(t)$.
- D) Independence can't be judged without the joint probability function.

### Answer
C

### Explanation

$X$ and $Y$ are independent exactly when the joint function is the product $M_{X,Y}(s,0)\,M_{X,Y}(0,t)$. The covariance of 0.275 shows that it isn't, since independent variables have covariance 0. The answer is **C**.

- **A** is true of any joint distribution on finitely many points, independent or not.
- **B** is true of every joint moment generating function.
- **D** is wrong because the joint moment generating function determines the joint probability function. Here the probabilities are its coefficients.
