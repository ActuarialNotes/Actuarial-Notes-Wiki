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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b6a2dbb550a40701f6f4fd4d9469e2d41e16d6f4b795402a703e69b93a7f1c6f
  sources: []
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
