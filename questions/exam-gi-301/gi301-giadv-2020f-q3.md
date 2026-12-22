---
id: "gi301-giadv-2020f-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Stochastic Reserving"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Growth+Curve
  - Concepts/Model+Diagnostics
  - Concepts/Maximum+Likelihood+Estimation
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:647e3c2394055c9a1b8e6d3c7e5764e6c926ed982885d11e61fe26b9d2d55d92
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses:

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2016 | 0 | 12 | 2,500 | 48 | 5,000 |
| 2016 | 12 | 24 | 1,800 | 48 | 5,000 |
| 2016 | 24 | 36 | 500 | 48 | 5,000 |
| 2016 | 36 | 48 | 200 | 48 | 5,000 |
| 2017 | 0 | 12 | 4,100 | 36 | 7,000 |
| 2017 | 12 | 24 | 2,000 | 36 | 7,000 |
| 2017 | 24 | 36 | 900 | 36 | 7,000 |
| 2018 | 0 | 12 | 4,600 | 24 | 6,800 |
| 2018 | 12 | 24 | 2,200 | 24 | 6,800 |
| 2019 | 0 | 12 | 5,300 | 12 | 5,300 |

You are also given the following onlevel premiums:

| Accident Year | Onlevel Premium |
|---|---|
| 2016 | 10,000 |
| 2017 | 12,000 |
| 2018 | 15,000 |
| 2019 | 18,000 |

You apply Clark's stochastic reserving model using the Cape Cod method and a

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q3-1.png)

in months.

In Clark's model, the distribution of ultimate reserves is approximated by a discrete distribution.

## Part a (0.5 points)

Explain why this should not be a cause for concern.

### Explanation

- The scale factor is generally small compared to the mean, so little precision is lost.
- The use of a discrete distribution allows for a mass point at zero, representing the cases in which no change in loss is seen in a given development increment.

### Examiner Report

This question required the candidate to respond in Excel for parts (b) through (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (b) through (d) are for explanatory purposes only. In Excel, the candidate was provided with data from the question in a tabular format. This table also included four columns with missing entries. These columns were labeled and were to be completed for the responses to parts (b) through (d).

There were two reasons cited by Clark. Only one of these reasons was required for full credit. The model solution provides both reasons.

## Part b (2 points)

Maximum likelihood estimates can be obtained by maximizing the function

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2020f-q3-2.png)

and of ELR is 0.6386.

Calculate the value of ℓ at its maximum.

### Explanation

For each row in the table, calculate the expected increment x as onlevel premium times the ELR times the difference between G at the beginning of the interval and G at the end of the interval, where G is the CDF of the loglogistic distribution.

Each row of the ℓ column is the increment (in column E) times the natural logarithm of the expected increment x (calculated in column H) minus the expected increment x.

The sum of column I in the table, labeled ℓ , is equal to 169,574.4397. This the value of ℓ at its maximum.

### Examiner Report

The candidate was to complete the column in the Excel table labeled ℓ (cells I9 to I18). The sum of this column is the maximum value.

In order to complete this column, first complete the values in the column labeled "Expected increment", x (cells H9 to H18).

## Part c (1 point)

Estimate the scale factor, $\sigma ^{2}$ .

### Explanation

For each row in the table, calculate the amount in column J as the square of the difference between the increment (column E) and the expected increment (column H), divided by the expected increment.

The sum of column J, labeled $\sigma ^{2}$ , divided by 7 is equal to 43.5880387. The value of 7 is the number of rows (10) less the number of estimated parameters (3). This is the value of the scale factor $\sigma ^{2}$ .

### Examiner Report

The candidate was to complete the column in the Excel table labeled $\sigma ^{2}$ (cells J9 to J18). The sum of this column divided by 7 is the scale factor.

In order to complete this column, first complete the values in the column for expected increment x (cells H9 to H18). This was completed for the response to part (b).

## Part d (1 point)

Create a scatter plot in which the x values are the expected incremental losses and the y values are the normalized residuals.

### Explanation

For each row in the table, calculate the normalized residual y as (the increment in column E minus the expected increment in column H) divided by the square root of the scale factor, $\sigma ^{2}$ , times the expected increment.

The scatter plot was automatically created (below row 40) using the values in columns H and K in the table.

### Examiner Report

The scatter plot was already set up to plot x, the expected increment, against y, the normalized residual. The expected increment column was completed for part (b). For this part, the candidate needed to complete the column for y, the normalized residual (column K). The scatter plot would be automatically created.

## Part e (0.5 points)

Interpret the scatter plot in part (d) with regard to determining if the model assumptions are correct.

### Explanation

The residuals should be random about the zero line. That appears to be the case, providing evidence to support the assumptions.

### Examiner Report

The model solution is an example of a full credit solution. It assumes that the x and y values were calculated correctly.
