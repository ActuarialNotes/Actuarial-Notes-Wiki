---
id: "inv101-qfipm-2023f-q10"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Immunization"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Immunization
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Asset+Allocation
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3b63b1b6e3ed67a7b972dedbff7ce2d76b9e030d54dddc6a17996208ca660a19
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q10.md
---

You are an actuary working in the ALM area of an insurance company.

Your manager asks you to consider the following statements with respect to ALM strategy for your company:

(i) If ABC wishes to take high levels of risk, the efficient frontier may provide useful insights into portfolios that optimize surplus risk

(ii) The duration of an asset cannot exceed its time to maturity

(iii) Modified Duration can be used to compare the relative sensitivity of two bonds to parallel changes in the yield curve

## Part a

Critique each of your manager's statements.

You receive an up-front premium of \$74M for a single, fixed liability cash flow of \$100M due ten years from now.

Your available investment universe consists only of zero-coupon government bonds.

You plan to invest the premium in the following two government bonds, with proportions determined so as to match the dollar duration of the liability.

All rates are annualized and continuously compounded. There are no transaction costs or other expenses.

| Bond | Term (yrs) |
|---|---|
| A | 5 |
| B | 30 |

Initial yields for government bonds are given as follows:

| Term (yrs) | Yield |
|---|---|
| 5 | 3.25% |
| 10 | 3.50% |
| 15 | 3.75% |
| 20 | 4.00% |
| 25 | 4.25% |
| 30 | 4.50% |

### Explanation

Your manager asks you to consider the following statements with respect to ALM strategy for your company:

(i) If ABC wishes to take high levels of risk, the efficient frontier may provide useful insights into portfolios that optimize surplus risk

(ii) The duration of an asset cannot exceed its time to maturity

(iii) Modified Duration can be used to compare the relative sensitivity of two bonds to parallel changes in the yield curve

Critique each of your manager's statements.

**Commentary on Question:**

The candidates performed below average on this section. For (i), candidates did not recognize that high-risk portfolios on the surplus efficient frontier are driven by the risk-return tradeoff of assets only. For (ii), candidates that recognized asset duration could exceed maturity referenced inverse floaters or derivative instruments with leveraged cashflows as counterexamples. Partial credit was awarded to candidates who recognized this statement as true for plain-vanilla fixed-coupon or zero-coupon bonds. For (iii), most candidates failed to recognize that modified duration is relative to the asset's yield-to-maturity. Partial credit was awarded for candidates that noted this was true for fixed- or zero-coupon bonds where small changes in the yield curve approximated the change in yield-to-maturity.

(i) This is true. At high levels of risk, the asset allocations on the surplus often resemble high-risk asset-only efficient portfolios.

(ii) This is false. This relation does not hold for inverse floaters, which exhibit leveraged behavior.

(iii) This is false. Strictly speaking, the modified duration of a bond traditionally is calculated as the price sensitivity with respect to a change in yield-to-maturity. However, the yield to maturity is bond-specific and depends on the coupon rate, which may differ between bonds. Furthermore, the yield-to-maturity may not be well-defined for bonds that have floating coupon rates or embedded options.

### Examiner Report

This question tests the candidate's understanding of duration and contingent immunization techniques and practical considerations for optimization of portfolios that support liabilities.

The candidates performed below average on this section. For (i), candidates did not recognize that high-risk portfolios on the surplus efficient frontier are driven by the risk-return tradeoff of assets only. For (ii), candidates that recognized asset duration could exceed maturity referenced inverse floaters or derivative instruments with leveraged cashflows as counterexamples. Partial credit was awarded to candidates who recognized this statement as true for plain-vanilla fixed-coupon or zero-coupon bonds. For (iii), most candidates failed to recognize that modified duration is relative to the asset's yield-to-maturity. Partial credit was awarded for candidates that noted this was true for fixed- or zero-coupon bonds where small changes in the yield curve approximated the change in yield-to-maturity.

## Part b

Calculate the initial dollar duration of the liability.

### Explanation

Since the liability consists of a single, fixed cashflow at time 10 its duration is

10.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-1.png)

### Examiner Report

The candidates performed below average on this section. Many candidates incorrectly scaled the duration by the cashflow instead of the market value.

## Part c

Calculate the initial dollar safety margin.

### Explanation

The initial dollar safety margin is the excess premiums over the market value of the liability.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-2.png)

### Examiner Report

The candidates performed as expected on this section.

## Part d

Calculate the initial investment in each of Bond A and Bond B that will dollar duration-match the liability.

Immediately after the bonds have been purchased, bond yields have changed to the following:

| Term (years) | Yield |
|---|---|
| 5 | 2.75% |
| 10 | 3.10% |
| 15 | 3.45% |
| 20 | 3.80% |
| 25 | 4.15% |
| 30 | 4.50% |

### Explanation

By dollar-duration matching, we have

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-4.png)

### Examiner Report

The candidates performed as expected on this section. Many were able to identify the key conditions that needed to be satisfied to dollar-duration match the liability. Candidates that presented a method that was not tractable received little credit.

## Part e

Calculate the new positions in each bond that will restore the dollar duration-matching.

### Explanation

We use our formulas from above to recalculate the market value and dollar duration of the liability:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-6.png)

### Examiner Report

The candidates performed below average on this section with few achieving full credit. Most failed to recognize that both asset and liability market values had changed. A common error was to assume that the asset values were rebalanced to the initial premium rather than the asset values under the new yield curve.

## Part f

Calculate the new dollar safety margin.

You are following a contingent immunization strategy, whereby you would immunize the portfolio with a bond which exactly matches the liability cash flow if the dollar safety margin falls to zero.

You are concerned about the risk that 10-year rates could decrease, with no change to the 5-year and 30-year rates.

### Explanation

The dollar safety margin has reduced to:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-7.png)

### Examiner Report

The candidates performed below average on this section. Many candidates did not use the market value of the asset they had previously calculated in part (e).

## Part g

Approximate the further decrease in 10-year rates that would require immediate immunization of the portfolio (no change to the 5-year and 30- year rates).

You are considering including Monte Carlo simulation as an additional tool in your ALM program.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023f-q10-8.png)

### Examiner Report

The candidates performed below average on this section. A variety of reasonable approximations were used by candidates. Many left this section blank.

## Part h

Describe the advantages of adding Monte Carlo simulation to your ALM program.

### Explanation

Surplus optimization (e.g. mean-variance optimization) is essentially a one-period model. Advantages of Monte Carlo simulation over surplus optimization include:

- Monte Carlo simulation is a multi-period model, making it particularly useful for investors with long time horizons
- Can help confirm that recommended allocations provide sufficient diversification
- Can help evaluate the probability of funding shortfalls (requiring contributions)
- Can help evaluate the probability of breaching thresholds
- Can help evaluate the growth of assets with and without disbursements from the portfolio

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to earn partial credit with a few earning full credit. The ability of Monte Carlo simulation to provide information on the risk distribution was commonly cited.
