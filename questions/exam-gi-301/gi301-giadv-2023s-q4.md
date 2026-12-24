---
id: "gi301-giadv-2023s-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Chain Ladder Assumptions"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Chain+Ladder+Assumptions
  - Concepts/Mack+Chain+Ladder+Model
  - Concepts/Unpaid+Claims
points: 8.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:93ff28c76139957f7beec062383c98e054a111c36bbd85e5c1b91cd7c3148c5d
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q4, pp. 22-23, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q4, pp. 26-27, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ4, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q4.md
---

You are interested in determining the variability of unpaid claim estimates. The triangle of paid claims data you are working with is presented below. It is assumed that all claims are fully developed after four years.

Mack's method of estimating reserve variability is applied to this triangle.

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023s-q4-1.png)

| Accident Period | Reserve | Standard Error |
|---|---|---|
| 1st Half 2019 | 0 | 0 |
| 2nd Half 2019 | 1,850 | 751 |
| 1st Half 2020 | 2,476 | 1,200 |
| 2nd Half 2020 | 3,841 | 2,693 |
| 1st Half 2021 | 10,290 | 4,862 |
| 2nd Half 2021 | 17,572 | 6,542 |
| 1st Half 2022 | 25,392 | 9,065 |
| 2nd Half 2022 | 23,883 | 10,569 |

One of the statistical assumptions underlying the chain ladder model is that the accumulated total claim amounts from different accident periods are independent.

*Part (f) is no longer on this exam and left out.*

## Part a (1 point)

State whether or not this implies that the errors in reserve estimates for different accident periods are independent. Justify your answer.

### Explanation

No. This is because the estimators for the different periods are all influenced by the same development factors, so the errors are positively correlated.

### Examiner Report

This question required the candidate to respond in Excel for parts (c) to (h). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (c) to (h) is for explanatory purposes only.

## Part b (1 point)

State the other two statistical assumptions underlying the chain ladder model.

### Explanation

- The conditional expected accumulated total claim amount at a given development period is the accumulated total claim amount at the previous development period times a development factor that does not vary by accident period.
- The conditional variance of the accumulated total claim amount at a given development period is the accumulated total claim amount at the previous development period times a proportionality constant that does not vary by accident period.

## Part c (2 points)

Demonstrate that the standard error for the first half of 2021 has been correctly calculated.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023s-q4-2.png)

### Examiner Report

Refer to the Excel solutions spreadsheet.

For the following, let j = accident period (1st Half 2019 is 1, 2nd Half 2019 is 2, 1st

Half 2020 is 3, ...) and k = development period. Then to square the development triangle, the incremental payments are calculated as $c_{j,k}$ = $c_{j,k-1}$ × $f_{k-1}$ .

## Part d (2 points)

Calculate the standard error for the full year of 2021.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023s-q4-3.png)

### Examiner Report

Refer to the Excel solutions spreadsheet.

## Part e (1 point)

Note to candidates: This test is described in the study note by M. Hardy.

Describe Mack's nonparametric test for correlations between development factors.

### Explanation

Rank the development factors in each column. Calculate Spearman's rank correlation coefficient for each pair of adjacent columns. The test statistic is a weighted average of those coefficients, which is compared to the distribution of the test statistic under the null hypothesis of no correlation.

## Part g (1 point)

Note to candidates: This test is described in the study note by M. Hardy.

Describe Mack's nonparametric test for calendar year effects.

### Explanation

Identify within each column of development factors those with rank larger than the mean rank and those with rank smaller than the mean rank. For each diagonal, record the number of ranks larger than the mean rank or the number of ranks smaller than the mean rank, whichever is smaller. The test statistic is the sum of these values over all diagonals, which is compared to the distribution of the test statistic under the null hypothesis of no calendar year effects.

## Part h (0.5 points)

Note to candidates: This model is described in the study note by the SOA.

Describe a model that Venter suggests could account for calendar year effects.

### Explanation

Use a multiplicative model with factors for accident period, development period and diagonal.
