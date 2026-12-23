---
id: "gi301-giadv-2022f-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Growth Curve"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Growth+Curve
  - Concepts/Stochastic+Reserving
  - Concepts/Unpaid+Claims
  - Concepts/Ultimate+Loss
  - Concepts/Maximum+Likelihood+Estimation
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2da3428060f150d057390b7a8c2d75a190a36cfb9d4cda056e43a9b78986882f
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2022, Q3, pp. 16-17, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2022, Q3, pp. 19-20, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F22ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F22ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses:

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2018 | 0 | 12 | 2,500 | 48 | 5,000 |
| 2018 | 12 | 24 | 1,800 | 48 | 5,000 |
| 2018 | 24 | 36 | 500 | 48 | 5,000 |
| 2018 | 36 | 48 | 200 | 48 | 5,000 |
| 2019 | 0 | 12 | 4,100 | 36 | 7,000 |
| 2019 | 12 | 24 | 2,000 | 36 | 7,000 |
| 2019 | 24 | 36 | 900 | 36 | 7,000 |
| 2020 | 0 | 12 | 4,600 | 24 | 6,800 |
| 2020 | 12 | 24 | 2,200 | 24 | 6,800 |
| 2021 | 0 | 12 | 5,300 | 12 | 5,300 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022f-q3-1.png)

The maximum likelihood estimate (MLE) of θ is 8.1547.

## Part a (1 point)

Calculate the MLEs of ULT for each accident year.

### Explanation

1. For each row of data provided, calculate G(at the end of the interval) and G(at the beginning of the interval).

- The end of the interval is "To" months minus 6.
- The beginning of the interval is "From" months minus 6 if "From" months >=12 and 0 if "From" months is 0.

2. The MLE\_ULT for each accident year (AY) is the AY total divided by G(at the end of the interval in which the AY is as of year-end 2021).

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F22ADVQ3*.

## Part b (0.5 points)

Calculate the value of the loglikelihood function at its maximum.

### Explanation

1. For each row of data provided, calculate the expected increment which is equal to the MLE\_ULT of the accident year times [G(at the end of the interval) minus G(at the beginning of the interval)].

2. Then, for each row of data provided, calculate the incremental payment times the natural log of the expected increment minus the expected increment.

3. The value of the loglikelihood function at its maximum is the sum of the amounts in 2 which is equal to 169,391.727.

## Part c (0.5 points)

Estimate $\sigma ^{2}$, the scale factor.

### Explanation

1. For each row of data provided, calculate [the square of the increment minus the expected increment] divided by the expected increment.

2. Then, the scale factor equals the sum of the amounts in 1 divided by [the number of data points minus the number of parameters estimated] which is equal to 138.7457.

## Part d (1 point)

The contribution for accident year 2021 to the estimate of $\sigma ^{2}$ is zero.

Explain why an accident year with a single incremental value will always contribute zero to the estimate.

### Explanation

Let c be the incremental loss and G be the value of the distribution function at the end of the interval. The estimate of ULT is c/G. The estimated expected increment, mu, is ULT × G = c. Hence, the estimate always matches the observed increment and the difference must be zero.

### Examiner Report

The model solution is an example of a full credit solution.

## Part e (0.5 points)

Estimate the process variance of the reserve for accident year 2020.

### Explanation

Process variance of the reserve for accident year 2020 equals scale factor from part (c) times MLE\_ULT for AY 2020 times

[1 - G(at the end of the interval in which AY 2020 is as of year-end 2021, i.e., at 18 months)] which equals 116,603.341.

## Part f (1.5 points)

Estimate the parameter variance of the reserve for accident year 2020.

### Explanation

- The formula for the reserve is MLE\_ULT times (1- G). The derivative with respect to MLE\_ULT is (1 - G) and the derivative with respect to theta is - MLE\_ULT times G'. G' = - (1 - G(at the end of the interval)) times ("To" months - 6) divided by the square of the MLE of theta.
- Let COV(x,y) be the covariance matrix (provided in the Excel file).
- For AY 2020:
  - (1 - G(AY 2020 at 18 months)) = 0.11.
  - - MLE\_ULT2020 times G' = - 7,640.411 × - 0.02977 = 227.4825.
  - Parameter variance of the reserve for AY 2020 equals

[(1 - G$)^{2}$ × COV(ULT2020, ULT2020)]

+ [2 × (1 - G) × (- MLE\_ULT2020 × G') × COV(theta, ULT2020)] + [(- MLE\_ULT2020 × G'$)^{2}$ × COV(theta, theta)]

= 80,094.703.
