---
id: "gi301-giadv-2023s-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Stochastic Reserving"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Growth+Curve
  - Concepts/Unpaid+Claims
  - Concepts/Over-Dispersed+Poisson+Model
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9c99ea1ff47b764ddb5fdbb12e8aa3bc343ff95e5d947c3db7a8a9a897f88077
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q3, pp. 20-21, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q3, pp. 24-25, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S23ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses.

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2019 | 0 | 12 | 3,100 | 48 | 7,100 |
| 2019 | 12 | 24 | 2,400 | 48 | 7,100 |
| 2019 | 24 | 36 | 1,100 | 48 | 7,100 |
| 2019 | 36 | 48 | 500 | 48 | 7,100 |
| 2020 | 0 | 12 | 2,300 | 36 | 3,800 |
| 2020 | 12 | 24 | 600 | 36 | 3,800 |
| 2020 | 24 | 36 | 900 | 36 | 3,800 |
| 2021 | 0 | 12 | 3,200 | 24 | 6,000 |
| 2021 | 12 | 24 | 2,800 | 24 | 6,000 |
| 2022 | 0 | 12 | 3,600 | 12 | 3,600 |

You are also given the following onlevel premiums:

| Accident Year | Onlevel Premium |
|---|---|
| 2019 | 10,000 |
| 2020 | 12,000 |
| 2021 | 15,000 |
| 2022 | 18,000 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023s-q3-1.png)

in months.

Clark assumes that the incremental loss emergence follows an overdispersed Poisson distribution.

## Part a (1 point)

State two advantages of using the overdispersed Poisson distribution as opposed to the Poisson distribution.

### Explanation

- Can match two moments instead of one.
- Maximum likelihood estimation matches the usual Cape Cod estimate.

### Examiner Report

This question required the candidate to respond in Excel for parts (d) to (f). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (d) to (f) is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S23ADVQ3*.

## Part b (0.5 points)

Clark also assumes that the incremental losses are independent and identically distributed.

Describe a situation where incremental losses may not be independent.

### Explanation

All periods are equally affected by a change in loss inflation.

### Examiner Report

There are two situations provided in the source reading. Only one was required for full credit. The model solution is an example of a full credit solution.

## Part c (0.5 points)

Describe a situation where incremental losses may not be identically distributed.

### Explanation

There are different risks and mix of business in each period.

## Part d (1 point)

The maximum likelihood estimate (MLE) of θ is 12.3549.

Demonstrate that the MLE of ELR is 0.5251.

### Explanation

1. For each row of data provided, calculate G(at the end of the interval) and G(at the beginning of the interval).

- The end of the interval is "To" months minus 6.
- The beginning of the interval is "From" months minus 6 if "From" months >=12 and 0 if "From" months is 0.

2. The MLE of ELR is the total of losses divided by the total of subject premium times [G(at the end of the interval) minus G(at the beginning of the interval)].

### Examiner Report

Refer to the Excel solutions spreadsheet.

## Part e (1 point)

Estimate the scale factor, $\sigma ^{2}$.

### Explanation

1. For each row of data provided, calculate the expected increment as subject premium times [G(at the end of the interval) minus G(at the beginning of the interval)] times the MLE of ELR.

2. For each row of data provided, calculate the square of [the increment minus the expected increment] divided by the expected increment.

3. Then, the scale factor equals the sum of the amounts in 2 divided by [the number of data points minus the number of parameters estimated] which is equal to 294.0381.

### Examiner Report

Refer to the Excel solutions spreadsheet.

## Part f (1 point)

Estimate the process standard deviation of the loss reserve for all accident years combined.

### Explanation

The ultimate loss estimate for all accident years (AYs) combined is the total subject premium times the MLE of ELR. The loss reserve estimate for all AYs combined is the ultimate loss estimate for all AYs combined minus the sum of incremental payments. The estimate of the process standard deviation of the loss reserve for all AYs combined is the square root of [loss reserve estimate for all AYs combined times the estimate of the scale factor] which is equal to 1,569.93.

### Examiner Report

Refer to the Excel solutions spreadsheet.
