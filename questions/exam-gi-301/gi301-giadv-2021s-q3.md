---
id: "gi301-giadv-2021s-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Growth Curve"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Growth+Curve
  - Concepts/Stochastic+Reserving
  - Concepts/Unpaid+Claims
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0af5f1279a49d71743310b439cd75d2b369ccfefc7243fbc196da657f8fb62f1
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2021, Q3, pp. 8-9, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2021, Q3, pp. 10-11, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S21ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S21ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021s-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses:

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2017 | 0 | 12 | 2,500 | 48 | 5,000 |
| 2017 | 12 | 24 | 1,800 | 48 | 5,000 |
| 2017 | 24 | 36 | 500 | 48 | 5,000 |
| 2017 | 36 | 48 | 200 | 48 | 5,000 |
| 2018 | 0 | 12 | 4,100 | 36 | 7,000 |
| 2018 | 12 | 24 | 2,000 | 36 | 7,000 |
| 2018 | 24 | 36 | 900 | 36 | 7,000 |
| 2019 | 0 | 12 | 4,600 | 24 | 6,800 |
| 2019 | 12 | 24 | 2,200 | 24 | 6,800 |
| 2020 | 0 | 12 | 5,300 | 12 | 5,300 |

You are also given the following onlevel premiums:

| Accident Year | Onlevel Premium |
|---|---|
| 2017 | 10,000 |
| 2018 | 12,000 |
| 2019 | 15,000 |
| 2020 | 18,000 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021s-q3-1.png)

in months.

The maximum likelihood estimate of ELR is 0.5424 and of θ is 8.104.

## Part a (1 point)

Estimate the scale factor, $\sigma ^{2}$ .

### Explanation

For each row in the table, the expected increment (Col I) is calculated as the onlevel premium times the ELR times [G at the end of the interval minus G at the beginning of the interval].

Then, for each row, sigma-squared (Col H) is calculated as the square of the difference between the increment and the expected increment divided by the expected increment.

The sum of Col H, sigma-squared, divided by 8 is equal to 105.066236. This is the value of the scale factor. Note that the value of 8 in the formula is the number of rows (10) less the number of estimated parameters (2).

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S21ADVQ3*.

The table of data included two columns with values for the cumulative distribution function, G, at the beginning and ending of the interval for each row (Col J and Col K). CDF values were required to calculate the scale factor. The table of data also included two empty columns, Col H for sigma-squared and Col I for the expected increment. The amounts for the expected increment were required to calculate sigma-squared in Col H.

## Part b (1.5 points)

Estimate the process standard deviation of the loss reserve for all accident years combined.

### Explanation

For each accident year, we need to compute the loss reserve at the end of calendar year 2020. The loss reserve is the onlevel premium for the year times the ELR times [1 minus G at the end of the interval].

For accident year 2017, the end of the interval is 48 months, for accident year 2018, the end of the interval is 36 months, and so on. The loss reserve for all accident years combined is 5,730.13.

The process standard deviation of the loss reserve for all accident years combined is 775.91. This is equal to the square root of [the loss reserve for all accident years combined times the scale factor].

## Part c (0.5 points)

In 2022, the premium is expected to be 20,000.

Estimate the expected loss for 2022.

### Explanation

Expected loss = expected premium times ELR.

20,000 × 0.5424 = 10,848.

## Part d (0.5 points)

Estimate the coefficient of variation due to process variance for the 2022 loss.

### Explanation

The coefficient of variation due to process variance for the 2022 loss is the standard deviation due to process variance for the 2022 loss divided by the expected loss for 2022.

The standard deviation due to process variance for the 2022 loss is 1,067.59. This is the square root of [the expected loss for 2022 times the scale factor].

The coefficient of variation due to process variance for the 2022 loss is 1,067.59 / 10,848 = 0.0984.

## Part e (0.5 points)

The covariance matrix of the estimates of ELR and θ, respectively, is:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021s-q3-2.png)

Estimate the coefficient of variation due to parameter variance for the 2022 loss.

### Explanation

The coefficient of variation due to parameter variance for the 2022 loss is the standard deviation of the ELR divided by the ELR.

The standard deviation of the ELR is the square root of the variance of the ELR which is 0.03834 (= 0.00147^0.5).

The coefficient of variation due to parameter variance for the 2022 loss is 0.07069 (= 0.03834 / 0.5424).
