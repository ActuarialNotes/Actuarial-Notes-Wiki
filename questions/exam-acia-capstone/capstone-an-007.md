---
id: "capstone-an-007"
exam: "Exam ACIA-CAPSTONE"
topic: "Joint Probability Density Function"
learning_objective: "A1. Probability"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Joint+Probability+Density+Function
  - Concepts/Conditional+and+Marginal+Probability+Functions
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:61d52e6ce85ad9dfced7ebfa854bf7b1b44b99126e16fbe7a19656b267b3cf8e
  sources:
    - "Siegrist (randomservices.org), Joint Distributions, sha256:2192ffa7b60a3d5e969c74398a7c539483ce8d4e484febd66b251b19897f1f98 — https://www.randomservices.org/random/dist/Joint.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-007.md
---

Let $X$ and $Y$ be the losses, in millions, on two layers of a property program. Their joint density is

$$
f(x,y) = c(2x + y), \quad 0 < x < 1,\ 0 < y < 2
$$

and 0 elsewhere.

## Part a (1 point)

Calculate $c$. Give your answer to two decimal places.

### Answer
0.25

### Explanation

The density integrates to 1 over the rectangle:

$$
\begin{align*}
\int_0^1 \int_0^2 (2x + y)\,dy\,dx &= \int_0^1 (4x + 2)\,dx \\
&= 4 \\
c &= \frac{1}{4} \\
&= \mathbf{0.25}
\end{align*}
$$

## Part b (2 points)

Calculate the probability that the total loss $X + Y$ is less than 1. Give your answer to three decimal places.

### Answer
0.125

### Explanation

The region is the triangle below the line $x + y = 1$. With $x$ outside, $y$ runs from 0 to ${}1 - x$:

$$
\begin{align*}
P(X + Y < 1) &= \frac{1}{4}\int_0^1 \int_0^{1-x} (2x + y)\,dy\,dx \\
&= \frac{1}{4}\int_0^1 \left[2x(1 - x) + \frac{(1 - x)^2}{2}\right]dx \\
&= \frac{1}{4}\left(\frac{1}{3} + \frac{1}{6}\right) \\
&= \mathbf{0.125}
\end{align*}
$$

- An answer of 0.375 integrates over the square ${}0 < x < 1$, ${}0 < y < 1$. That is the probability that each loss is below 1, not their total.

## Part c (1 point)

Which is the marginal density of $X$ for ${}0 < x < 1$?

- A) $\dfrac{2x + y}{4}$
- B) $\dfrac{2x + 1}{2}$
- C) $\dfrac{1 + y}{4}$
- D) $\dfrac{4x + 1}{8}$

### Answer
B

### Explanation

Integrate the joint density over every value of $y$, from 0 to 2:

$$
\begin{align*}
f_X(x) &= \int_0^2 \frac{2x + y}{4}\,dy \\
&= \frac{4x + 2}{4} \\
&= \frac{2x + 1}{2}
\end{align*}
$$

The answer is **B**.

- **A** is the joint density. The marginal density of $X$ has no $y$ in it.
- **C** integrates over $x$, which gives the marginal density of $Y$.
- **D** integrates $y$ from 0 to 1 only, which is half of its range.
