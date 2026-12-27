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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:dfee6eef7fe75d35fc97a274baa06993670dc3857fdb1f6e7b57496009f215a2
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 31, pp. 125-128, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 31, pp. 208-214, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q10.md
---

You are an actuary working in the ALM area of an insurance company.

Your manager asks you to consider the following statements with respect to ALM strategy for your company:

(i) If ABC wishes to take high levels of risk, the efficient frontier may provide useful insights into portfolios that optimize surplus risk

(ii) The duration of an asset cannot exceed its time to maturity

(iii) Modified Duration can be used to compare the relative sensitivity of two bonds to parallel changes in the yield curve

(parts c and f are no longer covered by the syllabus)

## Part a

Critique each of your manager's statements.

### Explanation

(i) This is true. At high levels of risk, the asset allocations on the surplus often resemble high-risk asset-only efficient portfolios.

(ii) This is false. This relation does not hold for inverse floaters, which exhibit leveraged behavior.

(iii) This is false. Strictly speaking, the modified duration of a bond traditionally is calculated as the price sensitivity with respect to a change in yield-to-maturity. However, the yield to maturity is bond-specific and depends on the coupon rate, which may differ between bonds. Furthermore, the yield-to-maturity may not be well-defined for bonds that have floating coupon rates or embedded options.

### Examiner Report

The candidates performed below average on this section. For (i), candidates did not recognize that high-risk portfolios on the surplus efficient frontier are driven by the risk-return tradeoff of assets only. For (ii), candidates that recognized asset duration could exceed maturity referenced inverse floaters or derivative instruments with leveraged cashflows as counterexamples. Partial credit was awarded to candidates who recognized this statement as true for plain-vanilla fixed-coupon or zero-coupon bonds. For (iii), most candidates failed to recognize that modified duration is relative to the asset's yield-to-maturity. Partial credit was awarded for candidates that noted this was true for fixed- or zero-coupon bonds where small changes in the yield curve approximated the change in yield-to-maturity.

## Part b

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

Calculate the initial dollar duration of the liability.

### Explanation

Since the liability consists of a single, fixed cashflow at time 10 its duration is 10.

$$\text{Dollar Duration} = \text{Duration} \times \text{Market Value}$$

$$\text{Market Value of Liability} = \$100M \times e^{-3.50\% \times 10} = \$70.46881M$$

$$\text{Dollar Duration} = 10 \times 70.46881M = \$704.68809M$$

### Examiner Report

The candidates performed below average on this section. Many candidates incorrectly scaled the duration by the cashflow instead of the market value.

## Part d

Calculate the initial investment in each of Bond A and Bond B that will dollar duration-match the liability.

### Explanation

By dollar-duration matching, we have

$$DD_A + DD_B = \$704.68809M$$

Because $A$ and $B$ are zero-coupon bonds, their durations are their times to maturity:

$$DD_A = 5A$$

$$DD_B = 30B$$

Putting the above together we have

$$5A + 30B = \$704.68809M \quad (1)$$

Since the premium is used to purchase the bonds, we also know

$$A + B = \$74M,$$

or, equivalently:

$$B = \$74M - A \quad (2)$$

Substituting (2) into (1):

$$5A + 30(\$74M - A) = \$704.68809M$$

Solving for $A$ we get:

$$A = \frac{30 \times \$74M - \$704.68809M}{30 - 5} = \$60.61248M$$

And

$$B = \$74M - \$60.61248M = \$13.38752M$$

We verify the dollar-duration matching:

$$DD_A + DD_B = 5 \times \$60.61248M + 30 \times \$13.38752M = \$704.68809M$$

### Examiner Report

The candidates performed as expected on this section. Many were able to identify the key conditions that needed to be satisfied to dollar-duration match the liability. Candidates that presented a method that was not tractable received little credit.

## Part e

Immediately after the bonds have been purchased, bond yields have changed to the following:

| Term (years) | Yield |
|---|---|
| 5 | 2.75% |
| 10 | 3.10% |
| 15 | 3.45% |
| 20 | 3.80% |
| 25 | 4.15% |
| 30 | 4.50% |

Calculate the new positions in each bond that will restore the dollar duration-matching.

### Explanation

We use our formulas from above to recalculate the market value and dollar duration of the liability:

$$\text{Market Value} = \$100M \times e^{-3.10\% \times 10} = \$73.34470M$$

$$\text{Dollar Duration} = 10 \times \$73.34470M = \$733.44696M$$

We also need to revalue the liabilities for the change in yield curve:

$$A = \$60.61248M \times \frac{e^{-2.75\% \times 5}}{e^{-3.25\% \times 5}} = \$62.14689M$$

Since the 30-year yields remained unchanged, the value of $B$ does not change, $B = \$13.38572M$.

To rebalance the assets so that they dollar-duration match the liabilities, we need

$$DD_A + DD_B = \$733.44696M,$$

subject to the constraint:

$$A + B = \$62.14689M + \$13.38572M = \$75.53441M$$

Solving:

$$A = \frac{30 \times \$75.53441M - \$733.44696M}{30 - 5} = \$61.30342M$$

$$B = \$75.53441M - \$61.30342M = \$14.23100M$$

We verify the dollar-duration matching:

$$DD_A + DD_B = 5 \times \$61.30342M + 30 \times \$14.23100M = \$733.44696M$$

> [!note] Editor's note
> $B$ is \$13.38752 million, as in part (d), not \$13.38572 million.

### Examiner Report

The candidates performed below average on this section with few achieving full credit. Most failed to recognize that both asset and liability market values had changed. A common error was to assume that the asset values were rebalanced to the initial premium rather than the asset values under the new yield curve.

## Part g

You are following a contingent immunization strategy, whereby you would immunize the portfolio with a bond which exactly matches the liability cash flow if the dollar safety margin falls to zero.

You are concerned about the risk that 10-year rates could decrease, with no change to the 5-year and 30-year rates.

Approximate the further decrease in 10-year rates that would require immediate immunization of the portfolio (no change to the 5-year and 30- year rates).

### Explanation

A shift in the 10-year rates will change the liability market value; if it reaches the asset market value the dollar safety margin will be reduced to \$0, triggering immediate immunization. We solve:

$$\$75.53441M = \$100M \times e^{-r \times 10} \rightarrow r = -\frac{1}{10}\ln\left(\frac{\$75.53441M}{\$100M}\right) = 2.80582\%$$

This implies a rate decrease of

$$3.10\% - 2.80582\% = 0.29855\%$$

will trigger immediate immunization.

> [!note] Editor's note
> The decrease in the rate is $3.10\% - 2.80582\% = 0.29418\%$, not 0.29855%.

### Examiner Report

The candidates performed below average on this section. A variety of reasonable approximations were used by candidates. Many left this section blank.

## Part h

You are considering including Monte Carlo simulation as an additional tool in your ALM program.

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
