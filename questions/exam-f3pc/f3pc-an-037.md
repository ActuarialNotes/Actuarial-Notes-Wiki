---
id: "f3pc-an-037"
exam: "Exam F3PC"
topic: "Probability of Ruin"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Probability+of+Ruin
  - Concepts/Poisson+Process
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:32a015ebdf867c7bebc79814e34411f26ef1f4bfd519660bb56c09a75d6c13f2
  sources:
    - "arXiv 2112.07405, p. 14, section 4.1, sha256:421e9618e458ed0460621d83f119c49b331a299e11e0bc9c0934532496b86402 — https://arxiv.org/pdf/2112.07405"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-037.md
---

An insurer models its surplus as $U(t) = u + ct - S(t)$, where claims arrive as a Poisson process and claim sizes are exponential with a mean of $\$0.5$ million. The premium loading is $\theta = 20\%$. The probability that the surplus ever falls below zero is

$$\psi(u) = \frac{1}{1 + \theta}\exp\left(-\frac{\theta u}{(1 + \theta)m}\right)$$

where $m$ is the mean claim.

## Part a (2 points)

Calculate the probability of ruin with initial surplus of $\$6$ million.

### Explanation

$$\frac{\theta}{(1 + \theta)m} = \frac{0.20}{1.20(0.5)} = \frac{1}{3}$$

$$\psi(6) = \frac{1}{1.2}e^{-6/3} = 0.8333(0.1353) = \mathbf{11.3\%}$$

## Part b (3 points)

Calculate the initial surplus that reduces the probability to 1%, and compare it with raising the loading to 40% while keeping $\$6$ million.

### Explanation

**More surplus:** $\dfrac{1}{1.2}e^{-u/3} = 0.01$, so $u = 3\ln(83.33) = \mathbf{\$13.3\text{ million}}$, more than twice the present amount.

**Higher loading:** the exponent is $\dfrac{0.40(6)}{1.40(0.5)} = 3.429$, so

$$\psi(6) = \frac{1}{1.4}e^{-3.429} = \mathbf{2.3\%}$$

Doubling the loading removes most of the risk but does not reach 1%. It also assumes that customers accept the higher price.

## Part c (2 points)

State two reasons why this probability should not be compared directly with a one-year probability of ruin.

### Explanation

- It covers **all future time**. A one-year figure counts only ruin within the year, so it is lower for the same insurer.
- It assumes that **nothing changes**: the same premium rate, claim process and capital for ever. A real insurer would raise rates, buy reinsurance or raise capital long before ruin.

It is also a poor guide to one-year capital because it says nothing about when ruin occurs.
