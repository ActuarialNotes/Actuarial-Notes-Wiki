---
id: "cia-f1fie-2025s-q10"
exam: "Exam F1FIE"
topic: "Interest Rate Model"
learning_objective: "Introduction to option pricing theory"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Model
  - Concepts/Bond+Price
  - Concepts/Duration
  - Concepts/Interest+Rate+Risk
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b9fc13dabe1aea6fa35b95a44d6a478858baa5c2f8a4247fe82926d77c0627dc
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q10.md
---

You are an investment actuary at Small Bank, and you are currently pricing a series of fixed income securities. You collect the market data and develop the following estimates of the parameters for the Vasicek bond pricing formula:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q10-1.png)

The current rate is flat at 3% for all maturities.

Your associate uses the Vasicek bond pricing formula and your estimates of the parameters to calculate the zero-coupon bond prices at different maturities. Here are the results of your associate's calculations:

| | T=0.5 | T=1 | T=1.5 | T=2 | T=2.5 | T=3 | T=3.5 | T=4 |
|---|---|---|---|---|---|---|---|---|
| A(0,T) | 0.1490 | 0.1613 | 0.1744 | 0.1884 | 0.2031 | 0.2185 | 0.2345 | 0.2511 |
| B(0,T) | 4.5468 | 4.1758 | 3.8720 | 3.6233 | 3.4197 | 3.2530 | 3.1165 | 3.0047 |
| Z(0,T) | 1.0127 | 1.0367 | 1.0600 | 1.0829 | 1.1057 | 1.1285 | 1.1515 | 1.1747 |

After reviewing these numbers, you comment: "These results are questionable. How can zero-coupon bond prices have values that exceed 1?"

## Part a (3 points)

Recalculate the numbers in the table. Please use the "F1FIE Q10a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | Inputs |
|---|---|
| r0 | 3% |
| gamma* | 0.4 |
| r bar * | 5% |
| "sigma" | 6% |

| Time | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 | 4.0 |
|---|---|---|---|---|---|---|---|---|
| A(0,T) | -0.002276614921 | -0.008340691723 | -0.01727884359 | -0.02841803607 | -0.041257364 | -0.05542032329 | -0.07062118278 | -0.08664110411 |
| B(0,T) | 0.4531731173 | 0.8241998849 | 1.12797091 | 1.37667759 | 1.580301397 | 1.74701447 | 1.88350759 | 1.995258705 |
| Z(0,T) | 0.984253485 | 0.9674740383 | 0.9501665719 | 0.9326564528 | 0.9151508116 | 0.8977795261 | 0.8806223457 | 0.8637267124 |

## Part b (1 point)

Calculate the value of a four-year 4% coupon payment bond, paid twice a year, with a face value of \$100 million. Please use the "F1FIE Q10b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  |  | Face amount | 100,000,000 |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|
|  |  | Semi-annual pmt | 2,000,000 |  |  |  |  |  |
| The table below is from Q10a |  |  |  |  |  |  |  |  |
| Time | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 | 4.0 |
| A(0,T) | -0.002276614921 | -0.008340691723 | -0.01727884359 | -0.02841803607 | -0.041257364 | -0.05542032329 | -0.07062118278 | -0.08664110411 |
| B(0,T) | 0.4531731173 | 0.8241998849 | 1.12797091 | 1.37667759 | 1.580301397 | 1.74701447 | 1.88350759 | 1.995258705 |
| Z(0,T) | 0.984253485 | 0.9674740383 | 0.9501665719 | 0.9326564528 | 0.9151508116 | 0.8977795261 | 0.8806223457 | 0.8637267124 |

| Cash flow | 2,000,000 | 2,000,000 | 2,000,000 | 2,000,000 | 2,000,000 | 2,000,000 | 2,000,000 | 102,000,000 |
|---|---|---|---|---|---|---|---|---|
| Discounted cash flow | 1,968,506.97 | 1,934,948.08 | 1,900,333.14 | 1,865,312.91 | 1,830,301.62 | 1,795,559.05 | 1,761,244.69 | 88,100,124.67 |
| Bond value | 101,156,331.13 |  |  |  |  |  |  |  |

## Part c (2 points)

Suppose Small Bank holds only the bond (in part b) in its portfolio and would like to hedge its interest rate exposure by shorting a bond to match its duration. You are given the following four bonds with four different durations:

| | Duration |
|---|---|
| Bond A | 1.70 |
| Bond B | 1.90 |
| Bond C | 2.10 |
| Bond D | 2.30 |

Determine which bond Small Bank should use. Explain your answer. Please use the "F1FIE Q10c" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part d (1 point)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q10-2.png)

Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The spot rate duration decreases as the parameter increases. This is because the parameter is the mean-reverting "speed". When the parameter is large, the spot rate gets back to the mean faster. Therefore, with a large parameter, any deviation from the mean will quickly return to the mean. The bond price will not be impacted much from an interest rate change (i.e., small duration) because the interest rate will return faster.
