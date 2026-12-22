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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fe45db16fb998ed2a2accd5059357da4eeff88e7b6659233325ed134ae673b3d
  sources: []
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

| Aggregate Losses (billions) | Probability |
|---|---|
| 0 | |
| 1 | |
| 2 | |
| 3 | |
| 4 | |
| 5 | |
| 6 | |

8 9 10 11 12 13 14 15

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
