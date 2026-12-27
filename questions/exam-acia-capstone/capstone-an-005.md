---
id: "capstone-an-005"
exam: "Exam ACIA-CAPSTONE"
topic: "Probability Generating Function"
learning_objective: "A1. Probability"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Probability+Generating+Function
  - Concepts/Poisson+Distribution
  - Concepts/Independent+Random+Variables
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:194d2d2c5622cc14006076d74ca65ca0495650de29ded92ef8d4ab43874a9a60
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Generating Functions, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html"
    - "SOA, Tables for Exam C (Fall 2009), B.2.1.1, Poisson, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-005.md
---

The number of losses on a policy in a year is Poisson with mean 2. Each loss exceeds the deductible with probability 0.3, independently of the other losses and of the number of losses. Let $K$ be the number of losses that exceed the deductible.

Which is the probability generating function of $K$?

- A) $e^{0.6(z - 1)}$
- B) $e^{2(0.3z - 1)}$
- C) ${}0.3\,e^{2(z - 1)}$
- D) ${}0.7 + 0.3\,e^{2(z - 1)}$
- E) $e^{2(z - 1)}\,(0.7 + 0.3z)$

## Explanation

Each loss adds 1 to $K$ with probability 0.3 and 0 with probability 0.7, so the generating function for one loss is ${}0.7 + 0.3z$. $K$ is the sum over a Poisson number of losses, so substitute it into the Poisson's function:

$$
\begin{align*}
P_K(z) &= e^{2\left[(0.7 + 0.3z) - 1\right]} \\
&= e^{2(0.3z - 0.3)} \\
&= \mathbf{e^{0.6(z - 1)}}
\end{align*}
$$

This is the function of a Poisson with mean 0.6. The answer is **A**.

**Why not the others**

A generating function equals 1 at $z = 1$, because the probabilities add to 1. That rules out two options at once.

- **B** uses ${}0.3z$ for one loss and leaves out the 0.7 for a loss below the deductible. At $z = 1$ it is $e^{-1.4}$, not 1.
- **C** multiplies the function by 0.3. At $z = 1$ it is 0.3, not 1.
- **D** nests the two the wrong way round. It is the function for a policy that has a Poisson number of losses with probability 0.3 and none otherwise.
- **E** multiplies the two functions. A product is the function of the sum of two independent counts, here the 2-a-year Poisson count plus one more possible loss.
