---
id: "f1fie-an-023"
exam: "Exam F1FIE"
topic: "Probability"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Probability
  - Concepts/Credit+Risk+Modeling
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:2927a46ea96631c30b3ed2a0ea9e0346799fa4f4283b9e976d7bc40e9545672d
  sources:
    - "Grinstead and Snell, Introduction to Probability (authors' free edition), section 4.1, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-023.md
---

Over the next year the economy will be in a recession with probability 20%. Every bond in a portfolio has a default probability of 8% in a recession and 2% otherwise. Once the state of the economy is known, the bonds default independently of one another.

## Part a (2 points)

Calculate the probability that a given bond defaults, and the probability that two given bonds both default.

### Explanation

Add over the two states of the economy.

$$P(D) = 0.20(0.08) + 0.80(0.02) = \mathbf{0.032}$$

$$P(D_1 \cap D_2) = 0.20(0.08)^2 + 0.80(0.02)^2 = 0.00128 + 0.00032 = \mathbf{0.0016}$$

## Part b (2 points)

One bond has defaulted. Calculate the probability that the economy is in a recession, and the probability that a second given bond defaults.

### Explanation

By Bayes' formula,

$$P(R \mid D_1) = \frac{0.20(0.08)}{0.032} = \mathbf{0.50}$$

The second bond's probability is then ${}0.50(0.08) + 0.50(0.02) = \mathbf{0.05}$. The same figure is ${}0.0016/0.032$ from part a.

## Part c (4 points)

An analyst says: "The bonds are independent, so a large number of them makes the default rate almost certain to be 3.2%." Explain what is wrong with the statement, using your results, and describe the default rate of a very large portfolio.

### Explanation

**What is wrong.** The bonds are independent only once the state of the economy is known. Seen from today they aren't. If they were, two would default together with probability ${}0.032^2 = 0.001024$, and the true figure of 0.0016 is 56% higher. A first default raises the probability of a second from 3.2% to 5%, because it makes a recession more likely.

**A very large portfolio.** Within each state the law of large numbers applies, so the default rate is close to 8% in a recession and close to 2% otherwise. It is almost never near 3.2%, which is only the average of the two.

Adding bonds removes the risk that belongs to each one. It doesn't remove the risk of the recession, which they share. Capital set for a default rate of 3.2% would fall short in the one year in five when the rate is 8%.

Source: Grinstead and Snell, *Introduction to Probability* ([authors' free edition](https://math.dartmouth.edu/~prob/prob/prob.pdf)), section 4.1, for conditional probability and Bayes' formula. The figures are illustrative.
