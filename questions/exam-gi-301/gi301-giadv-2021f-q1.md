---
id: "gi301-giadv-2021f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Aggregate Loss Model"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Aggregate+Loss+Model
  - Concepts/Panjer+Recursion
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:746bf2080ab4d0cfcc47d906016a7ad1007b90756ca916a292dc2e389c45e4a3
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2021, Q1, pp. 132-133, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2021, Q1, pp. 172-173, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F21ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F21ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q1.md
---

You are modeling catastrophe losses.

The number of catastrophe losses, n, follows a negative binomial distribution with parameters α= 1 and p = 0.5. This results in a distribution with:

- Mean 1
- Variance 2

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q1-1.png)

The loss size distribution is:

| Loss Size (billions) | Probability |
|---|---|
| 1 | 0.6 |
| 2 | 0.3 |
| 3 | 0.1 |

Loss sizes are independent of one another and independent of the number of losses.

Aggregate catastrophe losses have the following probability distribution for amounts below 5 billion:

| Aggregate Losses (billions) | Probability |
|---|---|
| 0 | 0.50000 |
| 1 | 0.15000 |
| 2 | 0.12000 |
| 3 | 0.08350 |
| 4 | 0.05055 |

## Part a (2 points)

Calculate the probability that aggregate losses will be 5 billion.

### Explanation

Recursion:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q1-2.png)

Let L be the loss size and A the aggregate losses. The probability (Pr) that A will be 5 billion (B) is equal to:

1/2 × [Pr (L = 1B) × Pr (A = 4B) + Pr (L = 2B) × Pr (A = 3B) +

Pr (L = 3B) × Pr (A = 2B)]

= 0.5 × [0.6 × 0.05055 + 0.3 × 0.08350 + 0.1 × 0.12000]

= 0.03369

First principles:

The probability of aggregate losses equal to 5 billion is the sum of the probabilities for the following events:

- 2 losses with 1 loss of 2B and 1 loss of 3B
- 3 losses with 2 losses of 1B and 1 loss of 3B
- 3 losses with 1 loss of 1B and 2 losses of 2B
- 4 losses with 3 losses of 1B and 1 loss of 2B
- 5 losses with all losses equal to 1B

= (0.5^3 × 2 × 0.3 × 0.1)

+ (0.5^4 × 3 × 0.6^2 × 0.1)

+ (0.5^4 × 3 × 0.6 × 0.3^2)

+ (0.5^5 × 4 × 0.6^3 × 0.3)

+ (0.5^6 × 0.6^5)

= 0.03369

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F21ADVQ1*.

This question could be answered using recursion or first principles. Both approaches were acceptable for full credit. Both solutions are presented.

## Part b (1.5 points)

Calculate the mean and coefficient of variation of aggregate catastrophe losses.

### Explanation

E(n) = 1

E(L) = 0.6 × 1 + 0.3 × 2 + 0.1 × 3 = 1.5

Var(L) = E(L^2) – E(L)^2

E(L)^2 = 0.6 × 1^2 + 0.3 × 2^2 + 0.1× 3^2 = 2.7

Var(L) = 2.7 – 1.5^2 = 0.45

E(A) = E(n) × E(L) = 1.5

Var(A) = E(n) × Var(L) + Var(n) × E(L)^2 = 4.95

Coefficient of variation of A = Std Dev(A) / E(A) = 4.95^0.5 / 1.5 = 1.48324

## Part c (0.5 points)

Identify one disadvantage of using a recursive formula to calculate aggregate distribution probabilities.

### Explanation

The calculation is inconvenient when E(n) is large.

Only a single severity distribution can be used.

### Examiner Report

Only one disadvantage was required for full credit.
