---
id: "gi301-giadv-2020f-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Mack Chain Ladder Model"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Mack+Chain+Ladder+Model
  - Concepts/Chain+Ladder+Assumptions
  - Concepts/Chain+Ladder+Method
  - Concepts/Unpaid+Claims
points: 7.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6486be432a5a817986e6369679e5bcc05930c9f1d3836c786ac95f92bdeda196
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q4.md
---

You are interested in determining the variability of unpaid claim estimates. The triangle of paid claims data you are working with, by accident year (AY) and development year, is presented below. It is assumed that all claims are fully developed after seven years.

Mack's method of estimating reserve variability is to be applied to this triangle.

| | Development Year | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| AY | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Standard Error |
| 1 | 5,012 | 8,269 | 10,907 | 11,805 | 13,539 | 16,181 | 18,009 | 0 |
| 2 | 106 | 4,285 | 5,396 | 10,666 | 13,782 | 15,599 | | 559 |
| 3 | 3,410 | 8,992 | 13,873 | 16,141 | 18,735 | | | |
| 4 | 5,655 | 11,555 | 15,766 | 21,266 | | | | |
| 5 | 1,092 | 9,565 | 15,836 | | | | | 7,865 |
| 6 | 1,513 | 6,445 | | | | | | 6,234 |
| 7 | 557 | 1,629 | | | | | | 14,344 |
| | Age-to-Age Factors | | | | | | | |
| 1 | 1.650 | | | | | | | |
| 2 | 40.425 | | | | | | | |
| 3 | 2.637 | | | | | | | |
| 4 | 2.043 | | | | | | | |
| 5 | 8.759 | | | | | | | |
| 6 | 4.260 | | | | | | | |
| $f_{k}$ | 2.925 | | | | | | | |
| $\alpha ^{2}$ k | 40,350 | | | | | | | |

## Part a (1.5 points)

State the three statistical assumptions underlying the chain ladder model.

### Explanation

- The conditional expected accumulated total claims amount at a given development year is the accumulated total claims amount at the previous development year times a development factor that does not vary by accident year.
- The accumulated total claims amounts of different accident years are independent.
- The conditional variance of the accumulated total claims amount at a given development year is the accumulated total claims amount at the previous development year times a proportionality constant that does not vary by accident year.

### Examiner Report

This question required the candidate to respond in Excel for parts (b) through (e). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (b) through (e) are for explanatory purposes only. In Excel, the candidate was provided with data from the question with response cells color coded as indicated in the Excel version of the question, parts (b) through (e).

## Part b (1 point)

Complete the triangle of age-to-age factors.

### Explanation

The factors are calculated for each accident year as the paid claims at development year x+1 divided by the paid claims at development year x. The values are as follows:

**Age-to-Age Factors**

| | 1 | 1.650 | 1.319 | 1.082 | 1.147 | 1.195 | 1.113 |
|---|---|---|---|---|---|---|---|
| | 2 | 40.425 | 1.259 | 1.977 | 1.292 | 1.132 | |
| | 3 | 2.637 | 1.543 | 1.163 | 1.161 | | |
| (b) | 4 | 2.043 | 1.364 | 1.349 | | | |
| | 5 | 8.759 | 1.656 | | | | |
| | 6 | 4.260 | | | | | |

### Examiner Report

The color-coded cells from C32 to H37 were indicated as the response cells for part (b). Cells C32 to C37 were already prefilled with factors.

## Part c

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q4-1.png)

### Explanation

The $f_{k}$ values are calculated as follows:

- For k = 2, it equals the sum of paid claims at development year 3 divided by the sum of paid claims at development year 2, for accident years 1 through 5.
- For k = 3, it equals the sum of paid claims at development year 4 divided by the sum of paid claims at development year 3, for accident years 1 through 4.
- The pattern continues for k = 4 through 6.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q4-2.png)

where the $c_{j,k}$ are the paid losses in which j is the accident year and k is the development year.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q4-3.png)

The values are as follows:

| (c) | $f_{k}$ | 2.925 | 1.448 | 1.303 | 1.193 | 1.163 | 1.113 |
|---|---|---|---|---|---|---|---|
| | $\alpha _{k}^{2}$ | 40,350 | 216 | 1,094 | 73 | 27 | 10 |

### Examiner Report

The color-coded cells from C39 to H40 were indicated as the response cells for part (c). Cells C39 and C40 were already prefilled with values.

## Part d (1 point)

Square the development triangle by completing the remaining shaded cells, where one calculated value is provided.

### Explanation

The remaining c values to square the development triangle are calculated as follows:

$c_{j,k}$ = $c_{j,k-1}$ × $f_{k-1}$

The completed squared triangle is as follows:

| | AY | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| | 1 | 5,012 | 8,269 | 10,907 | 11,805 | 13,539 | 16,181 | 18,009 |
| | 2 | 106 | 4,285 | 5,396 | 10,666 | 13,782 | 15,599 | 17,361 |
| | 3 | 3,410 | 8,992 | 13,873 | 16,141 | 18,735 | 21,793 | 24,255 |
| (d) | 4 | 5,655 | 11,555 | 15,766 | 21,266 | 25,366 | 29,506 | 32,839 |
| | 5 | 1,092 | 9,565 | 15,836 | 20,640 | 24,619 | 28,637 | 31,872 |
| | 6 | 1,513 | 6,445 | 9,332 | 12,163 | 14,508 | 16,875 | 18,782 |
| | 7 | 557 | 1,629 | 2,359 | 3,074 | 3,667 | 4,265 | 4,747 |

### Examiner Report

The color-coded cells from D25 to I30 were indicated as the response cells for part (d). Cell D30 was already prefilled with the value for $c_{7,2}$.

## Part e (3 points)

Calculate the remaining standard errors of the reserve estimators for the individual accident years.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q4-4.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q4-5.png)

### Examiner Report

The color-coded cells from J24 to J30 were indicated as the response cells for part (e). Cells J24, J25, J28, J29 and J30 were already prefilled with the standard error (SE) values. The candidate was required to fill in cells J26 (SE for AY 3) and J27 (SE for AY 4).

## Part f (1 point)

An alternative to the chain ladder model is the parameterized BF model.

Describe how expected future emergence differs between the two models.

### Explanation

The chain ladder model assumes that expected future emergence for an accident year is proportional to losses emerged to date. The parameterized BF model assumes that expected future emergence for an accident year is proportional to expected ultimate losses.
