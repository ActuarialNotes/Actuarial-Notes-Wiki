---
id: "gh201c-ghfvc-2021s-q3"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "Key Financial Measures"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Key+Financial+Measures
  - Concepts/Regulatory+Capital
  - Concepts/Long-Term+Insurance+Coverage
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4a6e94a03644289799859db2dabf42d28dfcbb662f58b9e2915bb1a0dbb2ae8f
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVCC, Spring 2021, Q3, pp. 47-49, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVCC, Spring 2021, Q3, pp. 81-84, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVCC Spring 21 #3, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, pp. 5, 8 and 139-142, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2021s-q3.md
---

You are the valuation actuary at Canadian Healthy Living (CHL) responsible for reporting results of the Life Insurance Capital Adequacy Test (LICAT). CHL is a federally regulated life insurance company that issues fully insured Group Long Term Disability (LTD) insurance to mid-size employers across Canada.

## Part a (2 points)

Describe the risk components that are considered in the calculation of the CHL's capital requirements with respect to LICAT.

### Explanation

**Credit Risk:**

- Risk of loss arising from the potential default of parties having a financial obligation to the insurer – includes the risk of actual default as well the risk of an insurer incurring losses due to downgrades.
- The required capital is calculated by applying factors to the balance sheet values of the assets.
- The factors will be higher for assets that are considered to have higher risks.

**Market Risk / Interest Rate Risk**

- Risks arising from the insurer's exposure to market variables - exchange rates, interest rates, commodity prices, equity prices.
- The most important risk for CHL would be the risk of mismatch between interest sensitive asset and liability cash flows.
- The required capital is calculated as the maximum loss under four different prescribed scenarios, where the loss is a decrease in the insurer's net position (PV assets – PV liabilities) according to each scenario

**Insurance Risk:**

- Risk of loss arising from the obligation to pay out benefits and expenses on insurance policies in excess of expected amounts.
- CHL has Morbidity and Expense risks.
- Required capital considers misestimation of the level of the BE assumption (level risk), misestimation of the future trend of the BE assumption (trend risk), volatility risk due to random fluctuations and catastrophe risk due to a one-time large-scale event.
- The risks are evaluated as shocks to incidence and termination rates.

**Operational Risk:**

- Risk of loss resulting from inadequate or failed internal processes, people, and systems of from external events (includes legal but excludes strategic and reputational).
- Required capital is necessary for Business volume (factor applied to premiums), Large increase in business volume (factor applied to excess year over year premiums) and General required capital (factor applied to required capital for credit, market and insurance risk)

### Examiner Report

In general, this question was not well answered, but most candidates were able to get partial credits.

Most candidates where able to get the majority of points on this portion. Some candidates only listed the risks without any description and then no points were given for simply listing the risks.

## Part b (2 points)

Explain how the required capital for morbidity risk is determined for group LTD products.

### Explanation

- Morbidity risk required capital components are calculated for level, trend, volatility and catastrophe risks
- $\mathrm{RC}_{\mathrm{morbidity}}$ = ($\mathrm{RC}_{\mathrm{vol}}$^2+$\mathrm{RC}_{\mathrm{cat}}$^2)^(.5) + $\mathrm{RC}_{\mathrm{level}}$ + $\mathrm{RC}_{\mathrm{trend}}$
- Total required capital for morbidity risk is calculated separately by geographic region.
- Level risk for active lives applies to products with guaranteed coverage period exceeding 12 months. The shock factor is +25% permanent increase in best estimated incidence rates.
- Level risk for disabled lives is a permanent decrease in best estimated termination rate. The factor applied is -25%.
- Trend factor is a permanent 100% decrease in the best estimated morbidity improvement assumption. If a best estimate assumption for morbidity improvement is not used, the risk charge for trend risk is zero.
- Volatility risk component is calculated as a one-time shock to first year incidence rates for active lives only. The shock factor applied to group LTD is +25%.
- Catastrophe risk component is calculated as a one-time shock to first year incidence rates. (1+25%) x Best estimated incidence rate.

### Examiner Report

This part of the question was not well answered by candidates. Most candidates were able to list a few items, but very few candidates had the complete list.

## Part c (2 points)

You are given the following information:

**Balance Sheet - December 31, 2020**

| Assets (\$000,000) | |
|---|---|
| Cash and cash equivalents | 15 |
| Bonds | 80 |
| Mortgages and other loans | 20 |
| Other Assets | 0 |
| Liabilities (\$000,000) | |
| LTD reserves | 100 |
| Incurred but not reported (IBNR) claims reserves | 10 |
| Equity (\$000,000) | |
| Common Share Capital | 5 |

**CHL's Actuarial Report - December 31, 2020**

| Provisions for Adverse Deviations (PfADs) – Included in Balance Sheet Liabilities (\$000,000) | |
|---|---|
| PfADs relating to scenario assumptions for risk-free interest rates | 2.0 |
| PfADs relating to credit spreads and investment expenses | 0.5 |
| PfADs relating to termination assumptions | 6.0 |
| PfADs relating to CPP/QPP offset assumptions | 0.5 |
| PfADs relating to expenses | 1.0 |

- The aggregate capital requirements for the risks identified in (a) are \$12 Million.
- There are no diversification credits.

Calculate:

(i) LICAT total ratio

(ii) LICAT core ratio

State any assumptions and show your work.

### Explanation

- Surplus Allowance = Pfads (except credit spread and investment

expenses) = 10 - 0.5 = 9.5

- Eligible Deposit = 0 (No reinsurance on balance sheet)
- Base Solvency Buffer = 12
- Available Capital = Common Share Capital = 5
- Total Ratio = (Available Capital + Surplus Allowance + Eligible Deposits)

/ Base Solvency Buffer = (5 + 9.5) / 12 = 120.8%

- Core Ratio = (Tier 1 Capital + 70% of Surplus Allowance + 70% of

Eligible Deposits) / Base Solvency Buffer = (5 + 0.7 x 9.5) / 12 = 97.1%

### Examiner Report

Most candidates where able to identify the formulas for the total and core ratios. However, very few candidates were able to calculate them correctly.

## Part d (1 point)

Assess the financial health of CHL based on the results obtained in (c). Justify your answer.

### Explanation

- The Total Ratio focuses on policyholder and creditor protection.
  - CHL has a Total Ratio of 120.8%, which is well above the Supervisory Target Total Ratio of 100%, as established by OSFI, and well above the minimum Total Ratio 90%.
- The Core Ratio focuses on financial strength.
  - CHL has a Core Ratio of 97.1%, which is well above the Supervisory Target Core Ratio of 70%, as established by OSFI, and well above the minimum Core Ratio 55%.
- Clearly, CHL is in a strong financial position and OSFI do not have to intervene in order to improve the capital adequacy of CHL.

### Examiner Report

This part of the question was well answered by candidates, but most candidates were able to justify their answer in part c).

## Part e (2 points)

You are given the following additional information:

- CHL's whole bock of business will be renewing on January 1, 2022
- Projected 2022 renewal premiums of \$20 Million
- Aggregate capital requirements are \$12 Million
- Target Return on Equity (ROE) is 12%
- After-tax return on capital and surplus is 2%
- Target LICAT ratio is 110%
- Tax rate is 20%

Calculate the operating profit margin that should be included in CHL's renewal premiums to achieve its target Return on Equity. State any assumptions and show your work.

### Explanation

- ROE = (After tax Operating profit + After Tax profit on Surplus) / Surplus
- Surplus can be estimated as 110% x 12 million
- After Tax Operating Profit = (12% - 2%) x 110% x 12 Million = 1.32 Million
- Pre-Tax Operating Profit = 1.32 / (1-20%) = 1.65 Million
- Profit Margin = Pre-Tax operating profit / Premium = 1.65 / 20 = 8.25%

### Examiner Report

This part of the question was the one where the candidates have the most difficulty to answer. No candidate was able to calculate the profit margin correctly.
