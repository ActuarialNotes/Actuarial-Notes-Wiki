---
id: "gi301-giadv-2023f-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Growth Curve"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Growth+Curve
  - Concepts/Stochastic+Reserving
  - Concepts/Unpaid+Claims
  - Concepts/Ultimate+Loss
  - Concepts/Likelihood+Ratio+Test
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b84015246b5af70ed2055402b9349877866c955b318bb1eadd3ea75420005f55
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q3, p. 24, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q3, pp. 28-29, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses:

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2019 | 0 | 12 | 2,500 | 48 | 5,000 |
| 2019 | 12 | 24 | 1,800 | 48 | 5,000 |
| 2019 | 24 | 36 | 500 | 48 | 5,000 |
| 2019 | 36 | 48 | 200 | 48 | 5,000 |
| 2020 | 0 | 12 | 4,100 | 36 | 7,000 |
| 2020 | 12 | 24 | 2,000 | 36 | 7,000 |
| 2020 | 24 | 36 | 900 | 36 | 7,000 |
| 2021 | 0 | 12 | 4,600 | 24 | 6,800 |
| 2021 | 12 | 24 | 2,200 | 24 | 6,800 |
| 2022 | 0 | 12 | 5,300 | 12 | 5,300 |

You apply Clark's stochastic reserving model using the LDF method and a loglogistic

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023f-q3-1.png)

Clark states "The Cape Cod method ... will usually produce a significantly smaller estimation error [than the LDF method]."

## Part a (1 point)

State two reasons why this is the case.

### Explanation

The Cape Cod method requires that fewer parameters be estimated. The Cape Cod method uses the information in the exposure base.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ3*.

## Part b (2 points)

The maximum likelihood estimate (MLE) of θ is 6.8410 and of ω is 0.9804.

Calculate the maximum likelihood estimates of ULT for each of the four accident years.

### Explanation

For each row of data provided, calculate G(at the end of the interval). The end of the interval is "To" months minus 6. The MLE for each accident year is the accident year total divided by G(at the end of the interval) from the row showing the accident year valued at the end of 2022.

- $\mathrm{ULT}_{2019}$ = 5,000 / G(42) = 5,843.894
- $\mathrm{ULT}_{2020}$ = 7,000 / G(30) = 8,643.159
- $\mathrm{ULT}_{2021}$ = 6,800 / G(18) = 9,433.850
- $\mathrm{ULT}_{2022}$ = 5,300 / G(6) = 11,327.367

## Part c (1 point)

Calculate $\hat{\sigma}^{2}$, the estimate of the scale factor.

### Explanation

1. For each row of data provided, calculate G(at the start of the interval) and G(at the end of the interval).

2. For each row of data provided, calculate the expected increment as the MLE of $\mathrm{ULT}_{\mathrm{AY}}$ times [G(at the end of the interval) minus G(at the start of the interval)].

3. For each row of data provided, calculate the square of [the increment minus the expected increment] divided by the expected increment.

4. Then, the scale factor equals the sum of the amounts in step 3 divided by [the number of data points minus the number of parameters estimated]. This equals 42.198.

### Examiner Report

AY = Accident Year

## Part d (1 point)

Estimate the process standard deviation of the loss reserve for all accident years combined.

### Explanation

1. The total ultimate loss estimate equals $\mathrm{ULT}_{2019}$ + $\mathrm{ULT}_{2020}$ + $\mathrm{ULT}_{2021}$ +$\mathrm{ULT}_{2022}$.

2. The total loss reserve estimate equals the total ultimate estimate minus the total paid.

3. The estimate of the process standard deviation of the loss reserve for all AYs combined is the square root of [the total loss reserve estimate times the estimate of the scale factor]. This equals 685.883.

## Part e (1 point)

A likelihood ratio test indicates that ω=1 is a plausible value. Using this value and re-estimating the other parameters leads to a significant reduction in the estimated scale factor.

Explain why this reduction is to be expected.

### Explanation

The slight change in this parameter will lead to small changes in the MLEs of the other parameters. As a result, the numerator of the scale factor will be similar. However, the denominator will change from 4 to 5, leading to a significant reduction.
