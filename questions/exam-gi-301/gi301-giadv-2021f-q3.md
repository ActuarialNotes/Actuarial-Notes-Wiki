---
id: "gi301-giadv-2021f-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Growth Curve"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Growth+Curve
  - Concepts/Ultimate+Loss
  - Concepts/Model+Diagnostics
  - Concepts/Stochastic+Reserving
  - Concepts/Unpaid+Claims
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e3a8b6dfe4df4c0d94734a06f881a0cc7defcb2f33cf842d8ad6bcc21917983a
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2021, Q3, pp. 10-11, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2021, Q3, pp. 12-13, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F21ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F21ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q3.md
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

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q3-1.png)

The maximum likelihood estimate of θ is 8.15473.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F21ADVQ3*.

## Part a (2 points)

Calculate the maximum likelihood estimate of ultimate losses (ULT) for each of the four accident years.

### Explanation

For each accident year, the ultimate is the accident year total loss divided by the cumulative distribution function value at year-end 2020.

ULT2017 = 5,000 / 0.9942028 = 5,029

ULT2018 = 7,000 / 0.9747479 = 7,181

ULT2019 = 6,800 / 0.8900036 = 7,640

ULT2020 = 5,300 / 0.5208633 = 10,175

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F21ADVQ3*.

## Part b (1 point)

Estimate the scale factor, $\sigma ^{2}$ .

### Explanation

For each row in the table, the expected increment (Col H) is the ULT (Col K) times [G(x) at the end of the interval (Col J) minus G(x) at the beginning of the interval (Col I)].

For each row in the table, the sigma-squared value (Col G) is (increment (Col D) minus expected increment (Col H))^2 divided by expected increment (Col H).

The scale factor, $\sigma ^{2}$ , is the sum of Col G in the table divided by five degrees of freedom which is 138.745.

## Part c (1 point)

Estimate the process standard deviation of the loss reserve for all accident years combined.

### Explanation

The process standard deviation of the loss reserve for all accident years is the square root of (the scale factor, $\sigma ^{2}$ , times the total reserve).

Reserves for each accident year equal the ULT for each accident year minus the accident year total loss at year-end 2020.

Total Reserve = (5,029 – 5,000) + (7,181 – 7,000) + (7,640 – 6,800) + (10,175 – 5,300) = 5,926

Process standard deviation of the loss reserve for all accident years combined =

(138.745 × 5,926)^0.5 = 906.78

## Part d (0.5 points)

In the Excel spreadsheet, there is a graph that shows the normalized residuals plotted against the increment age. It will be automatically populated with values once the work in parts (a) and (b) is completed.

Describe how the graph should appear if the model assumptions are satisfied.

### Explanation

We would expect that the residuals would be randomly scattered around the zero line for all of the ages, and that the amount of variability would be roughly constant.

## Part e (0.5 points)

Determine if the model assumptions are satisfied, based on this graph.

### Explanation

While the variability is fairly constant from age to age, the residuals do not appear to be randomly scattered about zero, with more positive values at 12 months and more negative at 24 months.
