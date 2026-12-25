---
id: "cia-f1fie-2025s-q12"
exam: "Exam F1FIE"
topic: "Interest Rate Model"
learning_objective: "Introduction to option pricing theory"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Model
  - Concepts/Model+Calibration
  - Concepts/Bond+Price
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:da4f1cb7495c0344c4252d3368256408f4394a63d7b9966160ea83dadb4e07db
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.19-20; sample solutions p.16; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
  open_findings: 2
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

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**A similarity.** Both are one-factor models with a closed formula for the price of a zero-coupon bond, of the form $Z(0,T) = e^{A(0,T) - B(0,T)\,r_0}$. Prices of coupon bonds, and the estimates of the parameters, can therefore be calculated without simulation. In both, the drift pulls the rate back to its long-term mean.

**A difference.** The volatility term. In the Vasicek model it is the constant $\sigma$, whatever the level of the rate. In the CIR model it is $\sqrt{\alpha r_t}$, which shrinks as the rate falls. As a result:

- The Vasicek rate is normally distributed and can become negative.
- The CIR rate can't become negative, and it stays strictly positive when $2\gamma\bar{r} \ge \alpha$.

Sources: [Privault, Short Rates and Bond Pricing (lecture notes)](https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf), section 17.1, the Vasicek and Cox-Ingersoll-Ross models.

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
