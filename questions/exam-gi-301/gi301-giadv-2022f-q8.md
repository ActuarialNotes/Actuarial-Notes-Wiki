---
id: "gi301-giadv-2022f-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Aggregate Loss Model"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Aggregate+Loss+Model
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8bc233465fbe6e36b2068d103d45422bf869466ec9d1314e5d6dbe11416e6b10
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2022, Q8, p. 140, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2022, Q8, pp. 182-183, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F22ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F22ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q8.md
---

## Part a (0.5 points)

Describe what is meant by "collective risk model."

### Explanation

Separate modeling of the claim frequency distribution and the severity distribution and then they are combined to produce the aggregate loss distribution.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only. This solution uses "B" to denote billion.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F22ADVQ8*.

## Part b (1.5 points)

You are assessing your company's reinsurance program for the management of catastrophe risk. The annual number of catastrophe losses has a Poisson distribution with mean 1.5. The loss size distribution for catastrophes is as follows:

| Loss Size (billions) | Probability |
|---|---|
| 1 | 0.6 |
| 2 | 0.3 |
| 3 | 0.1 |

Loss sizes are independent of one another and independent of the number of losses.

Calculate the mean and coefficient of variation for the aggregate losses.

### Explanation

Mean

= count mean × severity mean

= 1.5 × [1B × 0.6 + 2B × 0.3 + 3B × 0.1] = 2.25B

Coefficient of variation

= [1$B^{2}$ × 0.6 + 2$B^{2}$ × 0.3 + 3$B^{2}$ × 0.1]${}^{0.5}$ / Mean

= 0.8944

> [!note] Editor's note
> The bracket should be multiplied by the Poisson mean of 1.5, since the variance of the total is $\lambda E[X^2] = 1.5 \times 2.7 = 4.05$. Then $\frac{\sqrt{4.05}}{2.25} = 0.8944$, the figure given.

## Part c (3 points)

Complete the following aggregate loss probability table:

| Aggregate Losses (billions) | Probability |
|---|---|
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |
| 7 | |
| 8 | |
| 9 | |
| 10 | |
| 11 | |
| 12 | |
| 13 | |
| 14 | |
| 15 | |

### Explanation

At 0 aggregate losses, the probability is given by the Poisson formula with mean 1.5 for 0 losses. P(0) = $1.5^{0}$ × $e^{-1.5}$ / 0! = 0.2231

For amounts of aggregate losses (where values are integer amounts in B), we use the recursion formula for the remaining values of X in the table. The recursion formula is as follows:

P(X) = 1.5 × (P(X - 1) × 0.6 + 2 × P(X - 2) × 0.3 + 3 × P(X - 3) × 0.1) / X

So, we have:

P(1) = 1.5(0.2231 × 0.6)/1 = 0.2008

P(2) = 1.5(0.2008 × 0.6 + 2 × 0.2231 × 0.3) / 2 = 0.1908

P(3) = 1.5(0.1908 × 0.6 + 2 × 0.2008 × 0.3 + 3 × 0.2231 × 0.1) / 3 = 0.1509

P(4) = 1.5(0.1509 × 0.6 + 2 × 0.1908 × 0.3 + 3 × 0.2008 × 0.1) / 4 = 0.0995 And so on, to complete the table.

| Aggregate Losses (billions) | Probability |
|---|---|
| 0 | 0.2231 |
| 1 | 0.2008 |
| 2 | 0.1908 |
| 3 | 0.1509 |
| 4 | 0.0995 |
| 5 | 0.0622 |
| 6 | 0.0356 |
| 7 | 0.0190 |
| 8 | 0.0096 |
| 9 | 0.0046 |
| 10 | 0.0021 |
| 11 | 0.0009 |
| 12 | 0.0004 |
| 13 | 0.0002 |
| 14 | 0.0001 |
| 15 | 0.0000 |
