---
id: "ila101-ilalpm-2021f-q8"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Interest Rate Risk"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Annuity+Contract
  - Concepts/Spot+Rates+and+Forward+Rates
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a4fe427d93acd9037066af62fc6a7636300be5f0a57139017cdc1f286b66cf73
  sources:
    - "ILA101 Questions, Fall 2021 LPM Question 8, p.54-56, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2021 LPM Question 8, p.102-107, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021f-q8.md
---

JPB Life is expanding its annuity portfolio and developing a new Fixed Deferred Annuity. The Chief Actuary proposes using asset portfolio yield as a basis for the crediting strategy would be optimal in the current low interest rate environment.

*Part (b) is no longer on this exam and left out.*

## Part a (3 points)

Describe risks JPB Life could face if interest rate rises rapidly.

### Explanation

- During a rising interest rate environment, the net yield of the asset portfolio underlying a block of existing deferred Annuities will lag the net new money rate being used to price new issue. Therefore, the crediting rate will lag the rates being offered by competitors on new issues. The crediting rate will be uncompetitive.
- If the crediting rate is uncompetitive, excess lapses will occur. If the excess lapses are high, in an extreme case, ABC Life may be forced to liquidate assets and probably incur realized losses on the sale of assets in order to meet the surrender demands.
- Excess lapses will result in the profit margin not being met. That will cause lower-than-expected profitability.

### Examiner Report

Commentary listed underneath question component.

The question asked candidates to evaluate the crediting strategy on the pricing consideration of a new deferred annuity product. Candidates needed to clearly explain why new rate will be uncompetitive in the rapid rising interest rate environment if using asset portfolio yield as a basis to receive full credit. Most of candidates did well in explaining the excess lapse risk and liquidity risk, but very few commented on the profitability.

## Part c (2 points)

Recommend a financial instrument for JPB Life to hedge against any increases in the cost of borrowing in a rising interest rate environment. Justify your answer.

### Explanation

ABC Life can use a Forward Rate Agreement (FRA) to hedge against the increase in the cost of borrowing

In a FRA, payment is based on the reference rate; i.e. borrower is paid if the reference rate is above the FRA, and the borrower pays if the reference rate is below the FRA rate.

OR

ABC Life can use an interest rate swaps to hedge against the increase in the cost of borrowing

Interest rate swaps are agreements in which the parties exchange fixed-rate interest payments for floating-rate interest payments. ABC Life can benefit from this instrument in a rising interest rate environment because the value of the incoming SOFR-based payments is now higher, even though the cost of the fixed-rate payments to the counterparty remains the same.

### Examiner Report

This question asked candidate to describe how derivatives instruments can work to hedge against the cost of borrowing. Full credit was awarded to candidates who provided with either one of the two answers below, however, candidates had to clearly demonstrate an understanding of how the interest rate risk is mitigated in a rising interest rate environment through each instrument to receive full credit.

Most candidates did well in this question.

## Part d (6 points)

You are given the following information:

| Days to Maturity | Zero Coupon Bond Price |
|---|---|
| 90 | 0.99009 |
| 180 | 0.97943 |
| 270 | 0.96525 |
| 360 | 0.95328 |

(i) (2 points) Calculate the difference between the implied forward rate of a 270-day loan commencing on day 90 and the implied forward rate of a 90-day loan commencing on day 90.

(ii) (4 points) Identify a strategy to replicate the cash flows of a 10 million 90-day loan commencing on day 180 using zero coupon bonds.

### Explanation

(i) Implied forward rate of 270-day loan commencing on day 90

Starting day t=90

Maturity length s=270

Zero Coupon Bond Price

P(0, t) = P(0,90) =0.99009

P(0, t+s) = P(0, 90+270) = P(0, 360) = 0.95328

Implied forward rate: $r_{0}$ (t, t+s) = P(0,t)/P(0, t+s) -1

$r_{0}$ (90, 90+270) = P(0,90)/P(0, 360) -1 =0.99009/0.95328-1 = 3.86%

Implied forward rate of 90-day loan commencing on day 90

Starting day t=90

Maturity length s=90

Zero Coupon Bond Price

P(0, t) = P(0,90) =0.99009

P(0, t+s) = P(0, 90+90) = P(0, 180) = 0.97943

Implied forward rate: $r_{0}$ (t, t+s) = P(0,t)/P(0, t+s) -1

$r_{0}$ (90, 90+90) = P(0,90)/P(0, 180) -1 =0.99009/0.97943-1 = 1.088%

Difference = $r_{0}$ (90, 90+270) - $r_{0}$ (90, 90+90) = 3.86% -1.088%=2.77%

(ii) Implied forward rate of 90-day loan commencing on day 180

Starting day t=180

Maturity length s=90

Zero Coupon Bond Price

P(0, t) = P(0,180) =0.97943

P(0, t+s) = P(0, 180+90) = P(0, 270) = 0.96525

Implied forward rate: $r_{0}$ (t, t+s) = P(0,t)/P(0, t+s) -1

$r_{0}$ (180, 180+90) = P(0,180)/P(0, 270) -1 =0.97943/0.96525-1 = 1.469%

For a 10 million 90-day loan commencing on day 180, the cashflows are as follows:

- on day 180, we receive \$10M loan
- on day 270, we pay back \$10M loan with interest

\$10M\*(1+1.469%)=\$10.1469M

We need to have cashflows net out to zero on day 0, 180 and 270 using the strategy.

To accomplish this, on day 0,

- we buy a \$10M zero coupon bond with maturity at day 180.

Price of bond = face amount \* P (0, 180) = \$10M \* 0.97943 =\$9.7943M

- we short sell a \$10.469M zero coupon with maturity at day 270

Price of bond = face amount \* P (0, 270) = \$10.1469M \* 0.96525 =\$9.7943M

| | Day 0 | Day 180 | Day 270 |
|---|---|---|---|
| Loan amount worth 10M on day 180 | | 10.000 | -10.1469 |
| Buy 0.9794 \*\$10M zero coupon bonds maturing on day 180 | 9.7943 | -10.000 | |
| Short-sell 1.01469\*(-10M)\*0.9653 zero couple bonds maturing on day 270 | -9.7943 | | 10.1469 |
| Total | 0.0000 | 0.000 | 0.000 |

### Examiner Report

This question tested candidate's understanding about how to construct a synthetic portfolio using zero-coupon bonds. Most candidates did well in part (i) about calculating implied forward rate, but didn't do well in part (ii), not many candidates were able to synthetically create same effect of required cashflows using zero-coupon bonds.
