---
id: "cp312-ilalam-2020f-q4"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Equity-Linked Insurance"
learning_objective: "Cash Flow Models for Long-Term Insurance Business"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Equity-Linked+Insurance
  - Concepts/Economic+Scenario+Generator
  - Concepts/Dynamic+Policyholder+Behavior
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d22ca0a93c7acf23cbfbf0891bdb591f3e79248a1881ee4f3c68d4869a2badbe
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 9–11, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 11–15, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab F2020 ILA LAM 4c Question and Solution, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2020f-q4.md
---

YYG Life, a US based insurer, offers a single premium variable annuity product with a Guaranteed Minimum Accumulation Benefit (GMAB) rider. Returns track the Nikkei 225, a weighted stock-market index in Japan.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *F2020 ILA LAM 4c Question*.

*Parts (b), (e) are no longer on this exam and left out.*

## Part a (2 points)

You are developing an Economic Scenario Generator (ESG) suitable for this product.

(i) Identify the key market variables required for the ESG.

(ii) Justify why these variables are important for determining the liability of this product.

### Explanation

- Sovereign Interest Rates
  - Interest rates are used to discount the liability cash flows. Liabilities will increase as interest rates decrease
- Nikkei Equity Returns
  - The company credits the policyholders with the Nikkei return. Decreases in the Nikkei index will increase the guaranteed benefit payout and increase the liability
- Foreign Exchange Rates
  - ABC Life is a U.S. based company and its reserves are based in U.S. dollars. Even if the Nikkei index does not change the change in the foreign-exchange rate will impact the how much reserve ABC Life will need to hold

### Examiner Report

This question tested the candidate's understanding of Economic Scenario Generators and products with various forms of financial guarantees

Most Candidates identified at least two relevant variables with the foreign exchange rate being the most common one missed.

## Part c (5 points)

You are given the following information on the product:

| Premium | 50,000 |
|---|---|
| M&E Fee (% of fund value, charged at BoY) | 1% per annum |
| Lapse Assumption (lapses occur at EoY) | 4% per annum |
| Expected Nikkei 225 Index Return (years 1 – 6) | 6% per annum |
| Expected Nikkei 225 Index Return (year 7) | X% |
| GMAB Rider | |
| Guaranteed: | 100% of premium |
| Maturity | End of year 7 |
| Rider Fee (% of fund value, charged at BoY) | 1% per annum |
| Expenses (incurred at BoY) | |
| 1st Year Acquisition expense (% of premium) | 5% |
| Maintenance Expense per year | 200 per annum |

Assume an interest rate of 0%

Calculate the Expected Nikkei 225 Index Return in year 7 if the present value of future profit YYG expects to earn for this product is 0. Show all work, including writing out relevant formulas used in any calculations

The response for this part is to be provided in either the ANSWER box below or in the Excel document

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *F2020 ILA LAM 4c Solution*.

### Examiner Report

Overall most candidates did and adequate job projecting fund values and decrements. Common mistakes included, reflecting company expenses as a charge against the fund value, excluding the rider fee as a charge against the fund and not including the M&E fee in the company profit calculations.

## Part d (2 points)

To improve competitiveness, the Marketing Officer has proposed a new voluntary reset feature for the GMAB rider:

"Policyholders are allowed a one-time reset of the GMAB guarantee to the current fund level at any time prior to maturity. If the reset is exercised, the maturity date of the Variable Annuity policy is reset to 7 years from the exercise date."

(i) Describe the additional risks YYG may face by adding this feature.

(ii) Recommend possible ways to mitigate these risks.

### Explanation

(i)

- ABC would need policyholder behavior assumptions for how policyholders will choose to exercise this option. If ABC does not have the data to establish this assumption it would present a significant modelling risk
- Usually GMAB does not appear very valuable but adding a reset can significantly increase tail risk as policyholder will reset when account values are higher than the guarantee increasing the change of a payout at a higher guarantee level
- Increases the effect of concentrating risk across cohorts. Policyholders tend to reset when markets are good. In an extreme case all policyholders would have the same maturity date. If following returns are poor there will be a significant loss to fulfill the GMAB. Time diversification is lost
- It would create liquidity issues. Without the reset feature the maturity benefit is due at dates set at issue. With the reset the maturity date could extend at any time which makes liquidity planning more difficult.

(ii)

- Run full simulations to assess policyholder behavior under several possible responses to capture a range of possible reset option possibilities.
- Incorporate restrictions on the timing of the exercise the reset option.
- Establish frequent liquidity forecasts and conduct minimum liquidity access tests

### Examiner Report

While most candidates identified the risks inherent in introducing the feature, very few provided recommendations on ways to mitigate the risks for all of the risks identified
