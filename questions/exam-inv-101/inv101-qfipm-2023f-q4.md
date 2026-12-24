---
id: "inv101-qfipm-2023f-q4"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Real Estate"
learning_objective: "Asset Classes"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Real+Estate
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:890315d933db2be1792b46a14d32232f82fdb07f72e0d28fd57b6f37a908f656
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 21, pp. 44-46, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 21, p. 74, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
    - "SOA, INV 101 Guided Examples with Solutions, sheet A1.3, sha256:fbbc939ea1899e9b63a9cd1e660b115188fe8a8d85a061082c91c11b28dbea3e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/guided-examples/2025-11-inv-101-guided-examples.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q4.md
---

You are the chief investment officer for a pension fund in Country A, where the pension plan is tax-exempt. You are considering commercial real estate for the pension fund investment portfolio.

Your team has prepared the following information for you on property:

- The property is available for sale for \$10,810,532.
- The property's expected pre-tax annual Net Operating Income (NOI) is given below. All NOIs are assumed to occur at the end of the year. The cash flow projection is illustrated below:

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Pre- tax NOI | 700,000 | 710,500 | 721,158 | 731,975 | 742,954 | 754,099 | 765,410 | 776,891 | 788,545 | 800,373 |

Your team is aware that a marginal investor is also interested in buying the property. Your team makes the following assumptions about both investors, the pension fund and the marginal investor:

- Both investors plan to sell the property at the end of year 10.
- The property's selling price is expected to be \$11,000,000 at the end of year 10.
- Both investors will take out a \$8,000,000 loan to finance the property purchase under the provisions below:
  - The loan's annual interest rate is 6.75%.
  - The loan's annual interest amount is due at the end of each year, assuming the loan is taken at the beginning of the year (at the time of property purchase).
  - Annual loan principal repayment is \$30,000 per year, also due at the end of each year.

Any outstanding loan principal is to be repaid when the property is sold. Additional information is given below based on country A's tax law which the marginal investor is subject to:

- The interest payment on a property loan is tax deductible.
- The tax rate is 25% for all income and capital gains, where the capital gain tax is paid on the difference between the sales price and the purchase price.
- The property's land value, currently estimated to be \$3,000,000, is not depreciable.
- The marginal investor has the option to claim the depreciation expenses of the property's structure value for income tax filing.
- If annual depreciation expense is claimed:
  - The straight-line depreciation method over 50 years must be used.
  - The sum of claimed depreciation expenses is subject to a 35% tax at the time of the property sale (known as the recapture tax).

To prepare a competitive bid, your team at the pension fund considers two scenarios to analyze the potential purchase by the marginal investor:

a. The marginal investor claims annual depreciation expenses.

b. The marginal investor does not claim annual depreciation expenses.

## Part a

Calculate total tax payment in each of the next 10 years for the marginal investor under the two scenarios.

ANSWER IN EXCEL

### Explanation

*Solution by Actuarial Notes (not yet checked by a person). The SOA's solutions point to an Excel file it doesn't publish.*

Yearly depreciation is $(10{,}810{,}532 - 3{,}000{,}000)/50 = 156{,}211$. Interest in year $t$ is $6.75\%$ of $8{,}000{,}000 - 30{,}000(t-1)$.

Tax in year $t$ is $25\% \times (\text{NOI} - \text{interest} - \text{depreciation, if claimed})$.

| Year | Depreciation claimed | Not claimed |
|---|---|---|
| 1 | 947 | 40,000 |
| 2 | 4,079 | 43,131 |
| 3 | 7,249 | 46,302 |
| 4 | 10,460 | 49,512 |
| 5 | 13,711 | 52,764 |
| 6 | 17,003 | 56,056 |
| 7 | 20,337 | 59,390 |
| 8 | 23,714 | 62,766 |
| 9 | 27,134 | 66,186 |
| 10, on income | 30,597 | 69,649 |
| 10, on the sale | 594,104 | 47,367 |
| 10, total | 624,701 | 117,016 |

The tax on the sale is $25\% \times (11{,}000{,}000 - 10{,}810{,}532) = 47{,}367$ on the capital gain. If depreciation was claimed, the recapture tax of $35\% \times 1{,}562{,}106 = 546{,}737$ is added.

## Part b

Calculate the after-tax IRR for the marginal investor under the two scenarios.

ANSWER IN EXCEL

### Explanation

*Solution by Actuarial Notes (not yet checked by a person). The SOA's solutions point to an Excel file it doesn't publish.*

The investor puts in $10{,}810{,}532 - 8{,}000{,}000 = 2{,}810{,}532$ at the start. Each year's cash flow is NOI less interest, less the 30,000 of principal, less the tax in part (a). In year 10, add the selling price of 11,000,000 less the tax on the sale and the remaining loan of 7,700,000.

| | Depreciation claimed | Not claimed |
|---|---|---|
| After-tax IRR on equity | 5.70% | 5.80% |

## Part c

Calculate the maximum price the pension fund should be willing to pay for this property considering the marginal investor's IRR.

ANSWER IN EXCEL

### Explanation

*Solution by Actuarial Notes (not yet checked by a person). The SOA's solutions point to an Excel file it doesn't publish.*

The marginal investor's best after-tax IRR is 5.80%, without claiming depreciation. The pension fund pays no tax, so it can discount its pre-tax cash flows to equity at 5.80% and still match that return. The most it should pay is the loan plus that present value:

$$8{,}000{,}000 + \sum_{t=1}^{10} \frac{\text{NOI}_t - \text{interest}_t - 30{,}000}{1.0580^t} + \frac{11{,}000{,}000 - 7{,}700{,}000}{1.0580^{10}} \approx 11{,}230{,}000$$

This is about \$420,000 above the asking price of \$10,810,532.
