---
id: "gi301-giadv-2020f-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Aggregate Loss Model"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Aggregate+Loss+Model
  - Concepts/Risk+Transfer+Testing
  - Concepts/Reinsurance+Pricing
  - Concepts/Finite+Reinsurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aac842feb6fabb68804fa44f207c9d8e9890690431fdb4501bf867a2d3718467
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q8, pp. 126-127, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q8, pp. 165-167, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F20ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F20ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q8.md
---

Specialist Reinsurance Company is offering finite reinsurance to Ceding Insurance Company to cover its aggregate annual losses.

The annual number of losses has a Poisson distribution with mean 1.5.

The loss size distribution is:

| Loss Size (millions) | Probability |
|---|---|
| 1 | 0.5 |
| 2 | 0.4 |
| 3 | 0.1 |

Loss sizes are independent of one another and independent of the number of losses.

## Part a (2 points)

Complete the following aggregate loss probability table:

| Aggregate Losses (millions) | Probability |
|---|---|
| 0 | |
| 1 | 0.1673 |
| 2 | 0.1966 |
| 3 | 0.1496 |
| 4 | |
| 5 | |
| 6 | 0.0411 |
| 7 | |
| 8 | |
| 9 | |
| 10 | |
| 11 | |
| 12 | |
| 13 | |
| 14 | 0.0001 |
| 15 | 0.0000 |

### Explanation

Let $p_{y}$ = probability of loss size of y million.

The annual number of losses is Poisson with mean 1.5. That is, λ = 1.5.

For aggregate losses of 0, the probability is $e^{-\lambda}$ = 0.2231.

For aggregate losses of x, in millions, the probability is given by the formula:

(λ/x) × [(x -1) × $p_{1}$ + 2 × (x -2) × $p_{2}$ + 3 × (x -3) × $p_{3}$]

The table of values is then given by:

| Aggregate Losses (million) | Probability |
|---|---|
| 0 | 0.2231 |
| 1 | 0.1673 |
| 2 | 0.1966 |
| 3 | 0.1496 |
| 4 | 0.1059 |
| 5 | 0.0695 |
| 6 | 0.0411 |
| 7 | 0.0231 |
| 8 | 0.0122 |
| 9 | 0.0062 |
| 10 | 0.0030 |
| 11 | 0.0014 |
| 12 | 0.0006 |
| 13 | 0.0003 |
| 14 | 0.0001 |
| 15 | 0.0000 |

> [!note] Editor's note
> $(x - 1)$, $(x - 2)$ and $(x - 3)$ stand for the probabilities that aggregate losses are $x - 1$, $x - 2$ and $x - 3$. They are not numbers to multiply by. For $x = 1$, $1.5 \times 0.5 \times 0.2231 = 0.1673$.

### Examiner Report

This question required the candidate to respond in Excel for parts (a) and (b). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (a) and (b) are for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F20ADVQ8*.

Note that the calculation of the probability of 0 for aggregate losses is from the Poisson distribution and is equal to $e^{-\lambda}$. The probability of 0 for aggregate losses could have been estimated as 1 minus the sum of the probabilities for aggregate losses from 1 to 15 million. This is not exact because aggregate losses could exceed 15 million. There was a minor deduction for using this approximation.

## Part b (2 points)

The finite risk cover has the following terms:

- Annual Premium: 2.5 million
- Limit: 10 million
- Profit Commission: 80% after 10% margin on Annual Premium
- Additional Premium: 50% of (Loss + Margin – Annual Premium)

The underwriting results for different aggregate losses are:

| Aggregate Losses (millions) | Underwriting Result (millions) |
|---|---|
| 0 | 0.700 |
| 1 | 0.500 |
| 2 | 0.300 |
| 3 | (0.125) |
| 4 | (0.625) |
| 5 | (1.125) |
| 6 | (1.625) |
| 7 | (2.125) |
| 8 | (2.625) |
| 9 | (3.125) |
| 10 + | (3.625) |

Verify the following underwriting results for Specialist:

(i) A profit of 0.3 million if aggregate losses are 2 million.

(ii) A loss of 1.125 million if aggregate losses are 5 million.

### Explanation

Profit is premium less the losses and margin.

- For (i) this is 0.25
- For (ii) this is -2.75

When profit is greater than zero, there is a profit commission of 80% of the profit.

- For (i) this is 0.2
- For (ii) this is 0

When profit is less than zero (i.e., a loss), there is additional premium of 50% of (losses plus the margin minus the annual premium).

- For (i) this is 0
- For (ii) this is 1.375

The underwriting result is premium plus additional premium less losses less profit commission.

- For (i) this is 2.5 + 0 – 2 – 0.2 = 0.3
- For (ii) this is 2.5 + 1.375 – 5 – 0 = -1.125

## Part c (0.5 points)

State the two conditions that a finite reinsurance arrangement must fulfill for a ceding company to consider it insurance.

### Explanation

- The reinsurer must assume significant insurance risk.
- It must be reasonably possible that the reinsurer will realize a significant loss.

## Part d (0.5 points)

Explain whether the finite reinsurance can be considered insurance by Ceding Insurance Company.

### Explanation

We may consider that a significant loss is one that is at least 25% of the premium. This level of loss has a probability of over 25% which can be considered reasonably possible. As such, it can be considered as insurance.

### Examiner Report

There is no single correct answer to this question. However, an explanation for this should consider loss sizes relative to the premium and their probabilities. The model solution is an example of a full credit solution.
