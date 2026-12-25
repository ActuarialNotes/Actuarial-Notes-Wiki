---
id: "capstone-an-004"
exam: "Exam ACIA-CAPSTONE"
topic: "Probability Generating Function"
learning_objective: "A1. Probability"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Probability+Generating+Function
  - Concepts/Variance
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:72672a6e4ba78843ac71ca1d2dea3c9f7119f968cbc4b9dda02f2fdc61516a64
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-004.md
---

The number of claims on a policy in a year, $N$, has probability generating function

$$
P_N(z) = (1.25 - 0.25z)^{-3}
$$

## Part a (1 point)

Calculate the probability of exactly one claim. Give your answer to four decimal places.

### Answer
0.3072

### Explanation

The probability of one claim is the coefficient of $z$, which is the first derivative at $z = 0$:

$$
\begin{align*}
P_N'(z) &= 0.75(1.25 - 0.25z)^{-4} \\
P(N = 1) &= P_N'(0) \\
&= 0.75(1.25)^{-4} \\
&= \mathbf{0.3072}
\end{align*}
$$

- An answer of 0.75 evaluates the derivative at $z = 1$. That gives the mean.
- An answer of 0.5120 is $P_N(0)$, the probability of no claims.

## Part b (2 points)

Calculate the variance of $N$. Give your answer to four decimal places.

### Answer
0.9375

### Explanation

Derivatives at $z = 1$ give the factorial moments:

$$
\begin{align*}
E[N] &= P_N'(1) \\
&= 0.75 \\
E[N(N-1)] &= P_N''(1) \\
&= 0.75(1) \\
&= 0.75
\end{align*}
$$

The second line uses $P_N''(z) = 0.75(1.25 - 0.25z)^{-5}$, which is 0.75 at $z = 1$. Then

$$
\begin{align*}
\text{Var}(N) &= E[N(N-1)] + E[N] - E[N]^2 \\
&= 0.75 + 0.75 - 0.75^2 \\
&= \mathbf{0.9375}
\end{align*}
$$

- An answer of 0.1875 treats the second derivative as $E[N^2]$ and leaves out the mean. The second derivative at 1 is $E[N(N-1)]$.

The function is that of a negative binomial with $r = 3$ and $\beta = 0.25$, whose variance is $r\beta(1 + \beta) = 0.9375$.
