---
id: "ila101-ilalpm-2022s-q5"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Immunization"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Immunization
  - Concepts/Cash+Flow+Matching
  - Concepts/Redington+Immunization
  - Concepts/Interest+Rate+Risk
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:18e05c9bfe147a2ac729d4b7ee94e60d69c05d08a89a6f96684f7d5e7c7d7669
  sources:
    - "ILA101 Questions, Spring 2022 LPM Question 5, p.69-72, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2022 LPM Question 5, p.131-136, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022s-q5.md
---

HLC Life sells a 5-year level premium term product and backs the insurance liabilities with a portfolio of fixed income assets.

## Part a (2 points)

Compare and contrast the following strategies to manage the asset portfolio backing the liabilities:

- Immunization
- Cash flow matching
- Derivatives enabled

### Explanation

- It is important to realize that all three strategies are designed to protect against interest rate risk.
- Immunization attempts to build a portfolio that provides a predetermined return that is unaffected by interest rate fluctuations.
- Cash flow matching builds a portfolio that meets future liabilities by using the coupon and the yield to maturity payments of a bond. Since the bond is held to maturity, the payments are predetermined and will not change with interest rate fluctuations.
- Both immunization and cash flow matching are considered passive dedication strategies since they use fixed income assets to meet liability cash flows.
- A derivative enabled strategy (i.e. future, swaps, options) is used to protect against interest rate risk. Unlike immunization and cashflow matching, this strategy does not own the assets that back the liabilities.

### Examiner Report

Commentary listed underneath question component.

Candidates did fairly well explaining the basic ideas behind the three strategies. More credit was given if candidates identified that immunization/ cash flow matching used purchased assets while a derivative enabled strategy used derivatives to protect against interest rate exposure.

## Part b (3 points)

The company's expected liabilities as of 12/31/2021 are as follows:

| Calendar Year | Liabilities (EOY) |
|---|---|
| 2022 | 1,100 |
| 2023 | 400 |
| 2024 | 300 |
| 2025 | 200 |
| 2026 | 200 |

The following assets are available for purchase:

- 2-year zero coupon bond with a yield-to-maturity of 7%
- 4-year zero coupon bond with a yield-to-maturity of 10%

The current yield curve is:

| Maturity | Spot Rate |
|---|---|
| 1 year | 2.7% |
| 2 years | 3.1% |
| 3 years | 3.3% |
| 4 years | 3.5% |
| 5 years | 3.8% |

Calculate the amount of cash HLC Life should invest in each of the available assets to implement an immunization strategy.

### Explanation

- Calculate present value and duration of liabilities

| Year | Cash Flow | Spot Rate | Present Value of Liabilities | Present Value of Liabilities\*Year |
|---|---|---|---|---|
| 1 | 1,100 | 2.70% | 1071.08 | 1071.08 |
| 2 | 400 | 3.10% | 376.31 | 752.61 |
| 3 | 300 | 3.30% | 272.16 | 816.47 |
| 4 | 200 | 3.50% | 174.29 | 697.15 |
| 5 | 200 | 3.80% | 165.98 | 829.88 |
| | | Total | 2059.81 | 4167.20 |

Present Value of Liabilities = Σ(Cashflow/(1+Spot Rate)^Year)

= 2059.81

Macaulay duration = Σ(Present Value of Liabilities\*Year)/Σ(Present Value of Liabilities)

= 4167.20/2059.81

= 2.023

- Calculate the duration of the asset

| Asset | Maturity | Yield | Present Value of Bond | Present Value of Bond\* Maturity | Duration |
|---|---|---|---|---|---|
| 2-yr zero coupon bond with a yield of 7% | 2 | 7% | .873 | 1.746 | 2 |
| 4-yr zero coupon bond with a yield of 10% | 4 | 10% | .683 | 2.732 | 4 |

Present Value of Bond = 1/(1+ Yield)^Maturity

Duration of Bond = Present Value of Bond\*Maturity/Present Value of Bond

- Solve by setting the Present Value and Duration of Liabilities equal to the Present Value and Duration of the Assets

Solve for Present Value of 2-yr bond purchased and Present Value of 4-yr bond purchased using the following equations:

Equation #1: Present Value of Liabilities = Present Value of 2-yr bond purchased + Present Value of 4-yr bond purchased

Equation #2: Duration of Liabilities = (Present Value of 2-yr bond purchased \*Duration of 2-yr bond)/(Present Value of Liabilities) + (Present Value of 4-yr bond purchased \*Duration of 4-yr bond)/(Present Value of Liabilities)

Sample Solution

A = Present value of 2-yr bond purchased

B = Present value of 4-yr bond purchased

Equation #1: 2059.81 = A+B

Equation #2: 2.023= A\*2/2059.81 + B\*4/2059.81

A=2036.02

B=23.79

### Examiner Report

Candidates did well calculating the present value and duration of the liabilities but struggled with setting them equal to those of the assets. While some candidates used Goal Seek in Excel to determine the cash investment required, most solved two equations and with two unknown variables to determine a solution. Both methods were given full credit.

## Part c (2 points)

One year later on 12/31/2022, there was no change to the expected liabilities and the yield curve had a level shift down.

Assess the impact to the proposed immunization strategy.

### Explanation

- The present value and duration of both the asset and liability will change due to the interest rate shift.
- Since the yield shift occurred shortly after immunization started and the yield shift was level, the expected difference in present values and durations should be small.
- The duration of the liability will increase since the expected first year cashflow increased more than latter year cashflows.
- Rebalancing the immunized portfolio may be necessary when interest rates change. Too frequent rebalancing may result in increased transaction costs while infrequent rebalancing may cause durations to deviate from target.

### Examiner Report

Candidates struggled to explain how a level interest rate shift would impact the immunization strategy. Very few were able to conclude that the timing of the yield curve shift would impact the present value of asset and liabilities.

## Part d (3 points)

Critique each of the following statements made by the CEO:

A. In order to manage interest rate risk, our company needs to duration match the liabilities with a portfolio of fixed income assets at time 0, with no further action until all the liabilities are paid out, with no liquidity considerations.

B. By using fixed income assets to back the liabilities, interest rate risk is the only risk we will need to consider.

C. Our company should have a portfolio risk indicator when implementing an immunization strategy. This will allow us to compare different asset portfolio options.

### Explanation

A. False. If there are changes in the yield curve, rebalancing may be required to meet financial objectives. Liquidity concerns should be a key issue when selecting assets during rebalancing.

B. False. Risks such default risk, cap risk and contingent claim risk are other risks that should be considered. If rebalancing is required, reinvestment risk and price risk must also be addressed.

C. True. Having a risk measure for the portfolio would help track its performance and would be a good idea. Some examples of portfolio risk measures include variance, semi-variance, shortfall risk and Value at Risk (VAR).

### Examiner Report

Candidates did well on this part of the question. Critiques shared by most candidates lined up with expectations but additional credit could have been awarded with more robust justification.
