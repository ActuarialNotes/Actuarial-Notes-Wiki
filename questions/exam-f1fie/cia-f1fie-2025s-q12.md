---
id: "cia-f1fie-2025s-q12"
exam: "Exam F1FIE"
topic: "Model Calibration"
learning_objective: "Introduction to option pricing theory"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Model+Calibration
  - Concepts/Interest+Rate+Model
  - Concepts/Bond+Price
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b548292bce7cdf9663d92eaaf542342b113b137343ad2fe66d215751b2f58b3e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q12.md
---

You are given the following models of interest rate:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q12-1.png)

Your associate states, "Both the Vasicek and CIR models are short-rate models with the same

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q12-2.png)

## Part a (1 point)

Besides the information listed in your associate's statement, compare one similarity and one difference between these two models. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part b (2 points)

You are calibrating the market data (Treasury separate trading of registered interest and principal of securities, or STRIPS, data) into the CIR model to develop the

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q12-3.png)

textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

First, we come up with hypothesized values of the two parameters. Calculate the STRIPS prices using the CIR model. Then, find the squared difference of the CIR price and the market price of the STRIPS.

Try with different combination of values of the parameters and find which combination results in the smallest squared difference. This can be done systematically using a grid of gamma and r-bar values, incrementing each of the values by a certain amount and finding the result.

## Part c (3 points)

After calibrating the market data into the CIR model, you get the estimates of the following

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q12-4.png)

| | T=1 | T=2 | T=3 |
|---|---|---|---|
| A(0,T) | - 0.0173 | - 0.0578 | E |
| B(0,T) | C | 1.1385 | 1.3394 |
| Z(0,T) | 0.9540 | D | 0.8489 |

Calculate the missing numbers (C, D and E). Please use the "F1FIE Q12c" tab in the Excel sheet to provide your answer.

After calibrating the market data into the CIR model, you get the estimates of the following parameters:

=  0.6

= 7%

= 6.25 %

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| r (input) | 4% |  |  |
|---|---|---|---|
| From the question: |  |  |  |
|  | T=1 | T=2 | T=3 |
| A(0,T) | -0.0173 | -0.0578 | E |
| B(0,T) | C | 1.1385 | 1.3394 |
| Z(0,T) | 0.9540 | D | 0.8489 |

| Z = exp(A - B*r) |  |
|---|---|
|  | Result: |
| C = | 0.7447901883 |
| D = | 0.9018203024 |
| E = | -0.1102378852 |

## Part d (1 point)

You are required to price a special bond that pays \$10 million twice a year in the first year, \$20 million twice a year in the second year and \$30 million twice a year in the third year. The bond will pay back the principal amount of \$250 million at the end of the third year. Assume the credit rating of this bond has the same credit rating as the Treasury bills. The following graph shows the coupon interests.

0.50 1.00 1.50 2.00 2.50 3.00

Time

Explain how to use the CIR model to price this special bond. Please use the "F1FIE Q12d tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The best way to calculate it will be to calculate Z(0,T) for all coupon and principal payment times (T = 0.5, 1, ..., 3).

Then, multiply each cash flow with their corresponding Z(0,T) and summing up the result to get the price.
