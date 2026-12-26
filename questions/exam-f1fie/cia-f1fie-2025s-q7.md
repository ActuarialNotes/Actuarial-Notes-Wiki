---
id: "cia-f1fie-2025s-q7"
exam: "Exam F1FIE"
topic: "Interest Rate Model"
learning_objective: "Fixed-income securities"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Model
  - Concepts/Interest+Rate+Derivative
  - Concepts/Model+Calibration
  - Concepts/Interest+Rate+Risk
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:90249d95fab0fd42752476572edad789d80621f67adb2cf3e34aa46c47890f06
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.13; sample solutions p.11; sample solutions workbook, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q7.md
---

Interest rates are anticipated to decline more than 1% in the coming year. FIE Life, which holds a substantial portfolio of bonds, is seeking to hedge its exposure to interest rate risk because they expect that the bond assets will rise slower than the liabilities. Your team is assisting FIE Life in calculating zero-coupon bond prices and pricing bond options on Treasury securities, as well as in designing a hedging strategy. The current spot rate is flat at 3.5% across all maturities. Your team has gathered market data and estimated the following parameters for use in the Vasicek bond pricing model:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1fie-2025s-q7-1.png)

You are given the following table for calculating the zero-coupon bond prices under the Vasicek model:

| T | A(0,T) | B(0,T) | Z(0,T) |
|---|---|---|---|
| 0.5 | | | |
| 1.0 | | | |
| 1.5 | | | |
| 2.0 | | | |
| 2.5 | | | |
| 3.0 | | | |

## Part a (2 points)

Calculate the appropriate values and complete this table. Please use the "F1FIE Q7a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

T Bond 1: 1.1041

| r0 | 3.50% |
|---|---|
| gamma* | 0.4524 |
| r bar * | 5% |
| sigma | 0.0325 |

| T | A(0,T) | B(0,T) | Z(0,T) |
|---|---|---|---|
| 0.5 | -0.002607200817 | 0.4474832582 | 0.9818967538 |
| 1.0 | -0.009654004216 | 0.8043773675 | 0.9628985582 |
| 1.5 | -0.02018067376 | 1.089021324 | 0.9433702721 |
| 2.0 | -0.03344395294 | 1.316041553 | 0.9235730259 |
| 2.5 | -0.04886516595 | 1.497103482 | 0.9036946178 |
| 3.0 | -0.06599176331 | 1.641510977 | 0.8838705643 |

> [!note] The first line
>
> *Added by Actuarial Notes.* "T Bond 1: 1.1041" is on the CIA's own workbook. Nothing in the table uses it, and it isn't part of the answer.

## Part b (3 points)

Estimate the values of one-year call and put options on a two-year zero coupon bond with strike K = \$90 out of a \$100 principal. Please use the "F1FIE 7b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | Inputs |
|---|---|
| Option maturity | 1 |
| Bond maturity | 3 |
| r0 (overnight) | 3.500% |
| gamma* | 0.4524 |
| r bar * | 5% |
| sigma | 3.25% |
| Strike | 0.9 |
|  | ^ Out of face value of 1 |

| Option maturity: |  |
|---|---|
| B | 0.80438 |
| A | -0.00965 |
| Price | 0.96290 |

| Bond maturity: |  |
|---|---|
| B | 1.64151 |
| A | -0.06599 |
| Price | 0.88387 |

| SD of log return: |  |
|---|---|
| B | 1.316041553 |
| S_Z | 0.03469546928 |

| d1 | 0.5858104376 |
|---|---|
| d2 | 0.5511149683 |
| Call price *100 | 2.26509425 |
| Put price *100 | 0.5389080546 |

> [!note] Two readings of the bond's term
>
> *Added by Actuarial Notes.* This is a choice of reading, not an error in the answer. The answer takes the bond to have two years left when the options expire, so it matures three years from today. The table in part a, which runs to three years, supports that. If the bond matures two years from today, it has one year left when the options expire, and the same formulas give a call of 5.70 and a put of 0.0007 per \$100 of principal.

## Part c (1 point)

Suggest which type of bond option FIE Life should choose in this case. Explain your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Since FIE Life is expecting interest rate to decline, i.e., bond price to increase, they should choose the bond call option. The call option will protect the company in case the bond value increases slower than the liability because the payoff (and call value) will increase when the bond price increases. This is assuming the increase in call value will get the firm closer to the increase in the liabilities.

## Part d (1 point)

Your manager reviews your calculations and compares the zero-coupon bond prices and option prices against market data. Your manager expresses concern about the noticeable difference between the model prices and the market prices.

Explain why there is a difference and suggest a method to better align model prices with market prices. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

This is one disadvantage of using the Vasicek model. The ZCB prices are used to calibrate the parameter by selecting values of parameter that minimizes the difference between the model price and actual price. Therefore, the Vasicek model price does not always match the market price of zero-coupon bonds.

A method to better align the model with market price might be by changing the model into one of the no-arbitrage models, which match the market price exactly. One suggestion is to use the Hull-White model instead.
