---
id: "f1fie-an-022"
exam: "Exam F1FIE"
topic: "Probability"
learning_objective: "Mathematics, statistics and stochastic calculus"
difficulty: hard
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Probability
  - Concepts/Exotic+Option
answer: "0.2344"
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:00b55bfe1039c15f25e54d1f6705a8f7ef7dc15e88c12b7416df9f1f30466124
  sources:
    - "Grinstead and Snell, Introduction to Probability (authors' free edition), chapter 3, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Lorig, An Introduction to Financial Derivatives (lecture notes, posted by the author on arXiv), chapter 11, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-022.md
---

A stock is at 100. Each month its price rises by 5 or falls by 5, with equal probability, and the months are independent. A six-month down-and-out call has a strike price of 100. It ends worthless if the price is ever 95 or lower at a month's end.

Calculate the probability that the option pays something at the end of the sixth month. Give the answer to 4 decimal places (for example, 0.1234).

## Explanation

All ${}2^6 = 64$ paths are equally likely, so the probability is the number of paths that pay divided by 64.

**Paths that end above 100.** There must be at least 4 rises: $\binom{6}{4} + \binom{6}{5} + \binom{6}{6} = 15 + 6 + 1 = 22$.

**Those that touch 95 on the way.** Flip every move up to the first touch of 95. Each such path becomes one that starts from 90 and ends at the same price, and every path from 90 to that price comes from exactly one of them.

- To end at 110 from 90 takes 5 rises and 1 fall: 6 paths.
- To end at 120 from 90 takes 6 rises: 1 path.
- To end at 130 from 90 takes more than 6 rises: none.

So 7 of the 22 are knocked out, and 15 pay:

$$P(\text{pays}) = \frac{22 - 7}{64} = \mathbf{0.2344}$$

**Common wrong entries**

- **0.3438** is 22/64, which ignores the barrier.
- **0.1719** halves 22/64, on the argument that the first move is up half the time. Paths that end above 100 are more likely to have started with a rise, and some of those still fall back to 95.

Sources: Grinstead and Snell, *Introduction to Probability* ([authors' free edition](https://math.dartmouth.edu/~prob/prob/prob.pdf)), chapter 3, for counting equally likely sequences of trials; Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), chapter 11, for the knock-out option. The figures are illustrative.
