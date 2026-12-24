---
id: "gi301-giadv-2024f-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Mack Chain Ladder Model"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Mack+Chain+Ladder+Model
  - Concepts/Chain+Ladder+Method
  - Concepts/Unpaid+Claims
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fede9900aa65407f26cb6b53e85bdce35a6479b23b8b9bb8e00564a52c802d6f
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2024, Q4, pp. 30-31, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2024, Q4, pp. 37-39, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F24ADVQ4, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F24ADVQ4, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q4.md
---

You are determining the variability of unpaid claim estimates. The triangle of cumulative paid claims data is presented below. It is assumed that all claims are fully developed after ten years.

| Accident Year (AY) | Development Year (DY) | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|
| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 1 | 30,635 | 75,918 | 103,075 | 125,164 | 141,147 | 148,303 | 156,205 | 162,274 | 162,822 | 167,371 |
| 2 | 30,486 | 83,621 | 114,168 | 133,409 | 147,859 | 156,463 | 164,248 | 164,993 | 171,679 | |
| 3 | 35,418 | 94,329 | 129,403 | 149,407 | 161,144 | 174,302 | 178,234 | 189,111 | | |
| 4 | 31,988 | 86,950 | 125,282 | 147,174 | 166,267 | 174,933 | 186,389 | | | |
| 5 | 41,863 | 108,494 | 151,006 | 170,927 | 188,961 | 201,914 | | | | |
| 6 | 69,271 | 185,534 | 231,294 | 274,553 | 293,180 | | | | | |
| 7 | 70,874 | 176,227 | 230,361 | 258,473 | | | | | | |
| 8 | 60,124 | 147,680 | 193,988 | | | | | | | |
| 9 | 61,571 | 146,296 | | | | | | | | |
| 10 | 48,754 | | | | | | | | | |

*Parts (d), (g), (h) are no longer on this exam and left out.*

## Part a (1.5 points)

Calculate the development factors ( $f_{k}$ ) and complete the triangle using Mack's chain ladder approach.

### Explanation

The development factors ( $f_{k}$ ) are calculated as follows:

- For k = 1, it equals the sum of paid claims at development year 2 divided by the sum of paid claims at development year 1, for accident years 1 through 9.
- For k = 2, it equals the sum of paid claims at development year 3 divided by the sum of paid claims at development year 2, for accident years 1 through 8.
- For k = 3, it equals the sum of paid claims at development year 4 divided by the sum of paid claims at development year 3, for accident years 1 through 7.

The pattern continues for k = 4 through 9.

The values in the triangle are represented by $c_{j,k}$ where j is the AY. To complete the triangle, the remaining $c_{j,k}$ values are calculated as follows:

$c_{j,k}$ = $c_{j,k-1}$ × $f_{k-1}$

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F24ADVQ4*.

## Part b (1 point)

Calculate the values of $\alpha_{8}^{2}$ and $\alpha_{9}^{2}$.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q4-2.png)

## Part c (1 point)

Calculate the standard error of the reserve estimator for AYs 2 and 3.

### Explanation

$\mathrm{VAR}_{k}$ = variance of the AY k reserve estimator

$\mathrm{SE}_{k}$ = standard error of the AY k reserve estimator

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q4-3.png)

So we get $\mathrm{SE}_{2} = \sqrt{\mathrm{VAR}_{2}}$ and $\mathrm{SE}_{3} = \sqrt{\mathrm{VAR}_{3}}$.

## Part e (0.5 points)

Your assistant has suggested that the variance of the overall reserve estimator can be calculated by summing the individual AY variances.

Explain why your assistant's approach is incorrect.

### Explanation

The variance of the sum of random variables is only the sum of the variances when the variables are uncorrelated. The individual estimators are correlated because they rely on the same estimates of the age-to-age factors.

## Part f (0.5 points)

Explain why the correct value is larger than that obtained via your assistant's approach.

### Explanation

The correct value is larger because the correlations are positive, the variance of the sum will exceed the sum of the variances.
