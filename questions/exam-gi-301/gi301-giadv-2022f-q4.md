---
id: "gi301-giadv-2022f-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Mack Chain Ladder Model"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Mack+Chain+Ladder+Model
  - Concepts/Chain+Ladder+Assumptions
  - Concepts/Model+Diagnostics
  - Concepts/Unpaid+Claims
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:4c5109a79bd61733f6ac0faaf2934b13c2849a77119ac48d8828f44918a17c11
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q4.md
---

You are interested in determining the variability of unpaid claim estimates. The triangle of paid claims data you are working with, by accident year (AY) and development year, is presented below. It is assumed that all claims are fully developed after seven years.

Mack's method of estimating reserve variability is applied to this triangle.

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022f-q4-1.png)

*Parts (c), (d), (e), (f) are no longer on this exam and left out.*

## Part a (2.5 points)

Demonstrate that the reserve and standard error for accident year 5 have been correctly calculated.

### Explanation

Reserve for accident year (AY) 5:

- Given as 7,221.
- Need to estimate the projected payments for AY5. Use the appropriate value of $f_{k}$ and the preceding cumulative payment to get a projected payment. We then get the cumulative projected payments at development years 4 through 7 as follows: 12,962, 14,649, 16,167 and 16,879. The reserve for AY5 is 16,879 minus 9,658 which equals 7,221.

Standard error for AY5:

- Given as 1,592.
- Estimate as the square root of:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022f-q4-2.png)

- This equals 1,592.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (0.5 points)

Estimate the coefficient of variation of the unpaid claims for each of accident years 2-7 and overall.

### Explanation

The coefficient of variation (CoV) estimate is given by the standard error estimate divided by the reserve estimate. This is done for AYs 2 to 7 and overall.

## Part g (1 point)

Create a scatter plot to check the assumption that the expected losses at age 2 are proportional to the losses at age 1.

### Explanation

For AYs 1 to 6, select the x-values to be the AY payments at development year 1 and the y-values to be the AY payments at development year 2.

## Part h (1 point)

Interpret the scatter plot in part (g) with regard to determining whether the assumption is correct. If it is not, recommend an alternative model.

### Explanation

The intercept of a line through the points is well above zero, so the assumption does not appear to be correct. A constant term should be added to the model.

### Examiner Report

The model solution is an example of a full credit solution.
