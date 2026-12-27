---
id: "cfe201-cfefd-2021f-q1"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Capital Budgeting"
learning_objective: "Corporate Finance"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Capital+Budgeting
  - Concepts/Cost+of+Capital
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:733395de893e37cb7bb1c275abb4863204131490057e0fe6a10c3adec0a925c8
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 108-112, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 152-155, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs F21 Q1a(i), F21 Sol Q1a(i), F21 Q1a(ii), F21 Sol Q1a(ii), sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021f-q1.md
---

You work for Company X, a major U.S. medical device manufacturing company. Company X is considering entering a new market in Country Y, a developing country with a large population. Country Y has had fast but unstable economic growth and overall costs have been increasing in recent years. Country Y's local currency is Tatl. There are two possibilities you have been asked to consider:

A. Manufacture devices in the home country (U.S.) and ship to Country Y for distribution and sales

B. Manufacture devices in Country Y and distribute in Country Y

Company X has never utilized before the type of strategy in proposal B. You are given the following information about the two proposals and relevant financials. These are considered the most accurate estimates by the finance department, but because Country Y is a new market some of these assumptions are based on limited information.

| | Proposal A | Proposal B |
|---|---|---|
| Sales | \$200 M Tatl in Year 1, grows at 5% each year | \$200 M Tatl in Year 1, grows at 5% each year |
| Cost of goods sold (% of sales) | 50% | 30% |
| Operating Expenses (% of sales) | 20% | 10% |
| Initial Investment | \$20M USD | \$120 M Tatl |
| Equipment | \$16M USD | \$100 M Tatl |
| Depreciation | Straight line over 10 years | Straight line over 10 years |
| Tax Rate | 21% | 34% |

Company X expects the project will last 10 years after which a new generation of devices will replace it. There will be no salvage value.

You are also given following financial information:

| Risk Free Rate (U.S.) | Risk Free Rate (Country Y) | Current Spot Exchange Rate |
|---|---|---|
| 2.50% | 7.50% | \$5 Tatl to \$1 USD |

Company X Current Financials:

| Assets | USD(\$M) | Liabilities | USD(\$M) | Cost of Capital |
|---|---|---|---|---|
| Cash | \$100,000 | Debt | \$300,000 | 5% |
| Other Assets | \$500,000 | Equity | \$300,000 | 12% |

*Parts (c), (d) and (e) are no longer on this exam and left out.*

## Part a (3 points)

(i) Calculate Company X's Weighted Average Cost of Capital (WACC). Show your work.

(ii) Recommend which proposal Company X should accept using the projection information above, Company X's WACC and the current Spot exchange rate. Show your work and justify your recommendation.

### Explanation

(i) (300 / 500) \* .12 + (200 / 500) \* .05 \* (1 - .21) = 8.78%

(ii) This is best done by comparing NPVs, and this is best done by looking at Free Cash Flows calculated from an income statement. Based on NPVs take proposal B

Checking the NVP for manufacture in US, Proposal A. Units are in Millions in USD.

| Year | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales( Convert to USD) | | 40.00 | 42.00 | 44.10 | 46.31 | 48.62 | 51.05 | 53.60 | 56.28 | 59.10 | 62.05 |
| Cost of Goods Sold | | (20.00) | (21.00) | (22.05) | (23.15) | (24.31) | (25.53) | (26.80) | (28.14) | (29.55) | (31.03) |
| Gross Profit | - | 20.00 | 21.00 | 22.05 | 23.15 | 24.31 | 25.53 | 26.80 | 28.14 | 29.55 | 31.03 |
| Expenses (Operating ) | - | (8.00) | (8.40) | (8.82) | (9.26) | (9.72) | (10.21) | (10.72) | (11.26) | (11.82) | (12.41) |
| Depreciation | - | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) | (1.60) |
| EBIT | - | 10.40 | 11.00 | 11.63 | 12.29 | 12.99 | 13.72 | 14.48 | 15.29 | 16.13 | 17.02 |
| Income Tax @ 21% | - | (2.18) | (2.31) | (2.44) | (2.58) | (2.73) | (2.88) | (3.04) | (3.21) | (3.39) | (3.57) |
| Unlevered Net Income | - | 8.22 | 8.69 | 9.19 | 9.71 | 10.26 | 10.84 | 11.44 | 12.08 | 12.74 | 13.44 |
| Free Cash Flow | | | | | | | | | | | |
| Plus Depreciation | | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 | 1.60 |
| Less: Capital Expenditures | (36.00) | | | | | | | | | | |
| Less: Increases in NWC | | | | | | | | | | | |
| Free Cash Flow In USD | (36.0) | 9.816 | 10.290 | 10.788 | 11.310 | 11.859 | 12.435 | 13.040 | 13.675 | 14.342 | 15.043 |
| Discount at WACC | (36.0) | 9.0 | 8.7 | 8.4 | 8.1 | 7.8 | 7.5 | 7.2 | 7.0 | 6.7 | 6.5 |

Total NPV Proposal A 40.887

Check the NPV of Manufacturing in Country Y, Proposal B. Units are in Millions in Tatl.

| Year | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sales | | 200.00 | 210.00 | 220.50 | 231.53 | 243.10 | 255.26 | 268.02 | 281.42 | 295.49 | 310.27 |
| Cost of Goods Sold | | (60.00) | (63.00) | (66.15) | (69.46) | (72.93) | (76.58) | (80.41) | (84.43) | (88.65) | (93.08) |
| Gross Profit | - | 140.00 | 147.00 | 154.35 | 162.07 | 170.17 | 178.68 | 187.61 | 196.99 | 206.84 | 217.19 |
| Operating | - | (20.00) | (21.00) | (22.05) | (23.15) | (24.31) | (25.53) | (26.80) | (28.14) | (29.55) | (31.03) |
| Depreciation | - | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) | (10.00) |
| EBIT | - | 110.00 | 116.00 | 122.30 | 128.92 | 135.86 | 143.15 | 150.81 | 158.85 | 167.29 | 176.16 |
| Income Tax @ 34% | - | (37.40) | (39.44) | (41.58) | (43.83) | (46.19) | (48.67) | (51.28) | (54.01) | (56.88) | (59.89) |
| Unlevered Net Income | - | 72.60 | 76.56 | 80.72 | 85.08 | 89.67 | 94.48 | 99.54 | 104.84 | 110.41 | 116.27 |
| Free Cash Flow | | | | | | | | | | | |
| Plus Depreciation | | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 | 10.00 |
| Less: Capital Expenditures | (220.00) | | | | | | | | | | |
| Less: Increases in NWC | | | | | | | | | | | |
| Free Cash Flow In Tatl | (220.00) | 82.60 | 86.56 | 90.72 | 95.08 | 99.67 | 104.48 | 109.54 | 114.84 | 120.41 | 126.27 |
| Free Cash Flow in USD | (44.00) | 16.52 | 17.31 | 18.14 | 19.02 | 19.93 | 20.90 | 21.91 | 22.97 | 24.08 | 25.25 |
| Discount at WACC | (44.000) | 15.187 | 14.630 | 14.095 | 13.581 | 13.087 | 12.612 | 12.155 | 11.715 | 11.292 | 10.885 |

Total NPV Proposal B 85.239

## Part b (2 points)

Assess the appropriateness of the decision made in part (a)(ii). Justify your answer.

### Explanation

Using the current spot rates and WACC which is the same for each country, the profit over the next 10 years is highest in proposal B, which involved making the goods in country Y. However, this is based on the current spot rates and does not consider the risk that is involved with inflation or exchange rates, and does not consider that operational risks given this will be the first time company X takes on a proposal like this of building in a foreign country. Therefore, more should be considered and analyzed before choosing proposal B based on the current projected profits.
