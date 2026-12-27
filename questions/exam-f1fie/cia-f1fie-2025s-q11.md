---
id: "cia-f1fie-2025s-q11"
exam: "Exam F1FIE"
topic: "Government Bond"
learning_objective: "Fixed-income securities"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Government+Bond
  - Concepts/Inflation
  - Concepts/Real+Rate+of+Interest
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3701091a61fa8a9cf8117b478c2e9df4b27b3dbbd3ca19dc8a9562b3ad35065e
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.18; sample solutions p.15, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q11.md
---

Your company is worried about inflation deteriorating asset returns and has consulted you, the investment actuary, to recommend approaches to mitigate inflation risk. After discussion with your team, a potential option could be to acquire Treasury Inflation-Protected Securities (TIPS) to protect against inflation. You have tasked the team with finding more information on TIPS for consideration in the asset portfolio.

Your associate makes the following four statements:

1. The main difference between TIPS and regular Treasury bonds is that the coupons of TIPS vary, while the coupons of Treasury bonds are fixed.

2. The nominal yield of a TIPS bond represents the annualized growth rate of purchasing power earned by holding the security to maturity.

3. TIPS offer a hedge against inflation. They do not help on any long-term objectives.

4. TIPS are subject to deflation risk. If the consumer price index (CPI) falls below the base, both coupons and principal will fall. If it happens at maturity, the principal will be deflated.

## Part a (2 points)

Verify each statement. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

None of the four statements is fully correct.

1. **Partly correct.** The dollar amount of a TIPS coupon does vary and a Treasury bond's doesn't. But the coupon rate of a TIPS is fixed. The main difference is the principal: it is adjusted for the CPI, and the coupon varies because the fixed rate is applied to the adjusted principal.
2. **Incorrect.** This describes the *real* yield, which is the growth in purchasing power from holding the TIPS to maturity. The nominal yield is the growth in dollars and includes inflation. Roughly, (1 + nominal yield) = (1 + real yield) × (1 + inflation).
3. **Incorrect.** The first sentence is right: principal and coupons rise with the CPI. The second is wrong. TIPS are issued for up to 30 years, so they suit long-term goals that grow with prices, such as indexed pensions or benefits. A holder to maturity knows the real return on the bond, apart from the rate at which the coupons are reinvested. The company should check that its own liabilities follow the U.S. CPI, which TIPS track.
4. **Partly correct.** If the CPI falls below its base, the adjusted principal falls below the original amount and the coupons fall with it. At maturity, though, the holder is paid the higher of the adjusted principal and the original principal. Deflation can't reduce the final payment below the original amount.

Sources: [TreasuryDirect, Treasury Inflation-Protected Securities (TIPS)](https://www.treasurydirect.gov/marketable-securities/tips/), terms of 5, 10 or 30 years; how TIPS protects you against inflation.

## Part b (2 points)

You extracted the following market data for the 10-year TIPS:

- Principal (original face amount) = \$1,000
- Annual coupon (real) = 2.5%
- Annual inflation rate = 4%
- Consumer price index = 200 (base)

Your associate estimated the following cash flows in the first five years of this TIPS:

| Year | Real cash flow | Nominal cash flow |
|---|---|---|
| 1 | 25 | 26.00 |
| 2 | 25 | 27.04 |
| 3 | 25 | 28.52 |
| 4 | 25 | 29.75 |
| 5 | 25 | 30.92 |

Verify your associate's estimation. Please use the "F1FIE Q11b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | Inputs |
|---|---|
| Principal | 1000 |
| Annual coupon | 2.50% |
| Annual inflation | 4% |

| Year | Real cash flow | Inflation-linked principal | Coupon/Cash Flow |
|---|---|---|---|
| 1 | 25 | 1040.00 | 26.00 |
| 2 | 25 | 1081.60 | 27.04 |
| 3 | 25 | 1124.86 | 28.12 |
| 4 | 25 | 1169.86 | 29.25 |
| 5 | 25 | 1216.65 | 30.42 |

The associate's estimation is incorrect on years 3-5.

## Part c (1.5 points)

Calculate cash flows from year 6 to year 10. Please use the "F1FIE Q11c" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

|  | Inputs |
|---|---|
| Principal | 1000 |
| Annual coupon | 2.50% |
| Annual inflation | 4% |

| Year | Real cash flow | Inflation-linked principal | Coupon/Cash Flow |
|---|---|---|---|
| 1 | 25 | 1040.00 | 26.00 |
| 2 | 25 | 1081.60 | 27.04 |
| 3 | 25 | 1124.86 | 28.12 |
| 4 | 25 | 1169.86 | 29.25 |
| 5 | 25 | 1216.65 | 30.42 |
| 6 | 25 | 1265.32 | 31.63 |
| 7 | 25 | 1315.93 | 32.90 |
| 8 | 25 | 1368.57 | 34.21 |
| 9 | 25 | 1423.31 | 35.58 |
| 10 | 1025 | 1480.24 | 1517.25 |

| Total return | 1792.40 |
|---|---|
| Annual yield | 6.0092% |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The annual yield of 6.0092% is not the yield of these cash flows. It takes the tenth root of the total received, as if no coupon were reinvested. The rate that discounts the ten cash flows back to the \$1,000 paid is 6.60% (part d).

## Part d (0.5 points)

Calculate the TIPS realized nominal yield. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The TIPS is bought at its principal of \$1,000, so its real yield is its coupon rate. Every nominal cash flow is the real one grown at the inflation rate, so

$$1 + \text{nominal yield} = 1.025 \times 1.04 = 1.066$$

**The realized nominal yield is 6.60%.** This is the rate at which the ten nominal cash flows, ending with 1,517.25, have a present value of \$1,000. Adding the two rates gives 6.5%, a close approximation that leaves out their product of 0.1%.

The yield assumes that the TIPS is held to maturity, that inflation is the same every year, and that coupons are reinvested at the same yield.
