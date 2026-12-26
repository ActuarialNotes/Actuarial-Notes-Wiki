---
id: "capstone-an-010"
exam: "Exam ACIA-CAPSTONE"
topic: "Transformations of Random Variables"
learning_objective: "A1. Probability"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Transformations+of+Random+Variables
  - Concepts/Exponential+Distribution
  - Concepts/Probability+Density+Function+(PDF)
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:ae760bab455b6046b3fca49e8d0c5d975f03d00bb013802f7edee9226d5abd8d
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed.), Theorem 5.1 and Corollary 5.1, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Tables for Exam C (Fall 2009), A.3.3.1, exponential, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-010.md
---

A random variable $X$ is exponential with mean $\frac{1}{3}$. A claim amount, in thousands of dollars, is modeled as $Y = 100e^{X}$.

## Part a (1 point)

Calculate the probability that a claim exceeds \$200,000. Give your answer to three decimal places.

### Answer
0.125

### Explanation

Rewrite the event about $Y$ as an event about $X$:

$$
\begin{align*}
P(Y > 200) &= P(e^{X} > 2) \\
&= P(X > \ln 2) \\
&= e^{-3\ln 2} \\
&= \mathbf{0.125}
\end{align*}
$$

- An answer of 0.794 uses the mean as the rate: $e^{-(\ln 2)/3}$. An exponential with mean $\frac{1}{3}$ has rate 3.

## Part b (2 points)

Which is the density of $Y$ for $y > 100$?

- A) ${}3e^{-3y}$
- B) $\dfrac{3(100)^3}{y^4}$
- C) $\dfrac{3(100)^3}{y^3}$
- D) $\dfrac{100^3}{y^3}$

### Answer
B

### Explanation

The transformation is increasing, with inverse $x = \ln(y/100)$ and $\frac{dx}{dy} = \frac{1}{y}$:

$$
\begin{align*}
f_Y(y) &= f_X\!\left(\ln\frac{y}{100}\right)\left|\frac{dx}{dy}\right| \\
&= 3\left(\frac{100}{y}\right)^{3}\frac{1}{y} \\
&= \frac{3(100)^3}{y^4}
\end{align*}
$$

The answer is **B**.

- **A** replaces $x$ with $y$ in the density of $X$ and doesn't invert the transformation.
- **C** inverts the transformation but leaves out the factor $\frac{1}{y}$. It doesn't integrate to 1.
- **D** is the survival function $P(Y > y)$. The density is the negative of its derivative.
