---
id: "cp351-qfiirm-2024s-q6"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Stress Testing"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Stress+Testing
  - Concepts/ALM+Risk
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:776cb443fc56e733736971f39a4f2198e69c07e34440fc5a2a792d38b9a670ed
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.33-34, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.44-46, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024s-q6.md
---

You are an actuarial analyst on the risk management team for PQR Life Insurance supporting the assessment and management of PQR's liquidity risk.

To support your analysis, you are provided PQR's most recent balance sheet:

| Assets | Total |
|---|---|
| Sovereigns Bonds backing same-jurisdiction liabilities | 10,000 |
| Non-Financial Corporate Bonds AA-/Aa3 and better | 55,000 |
| Financial Corporate Bonds AA-/Aa3 and better | 20,000 |
| Non-Financial Corporate Bonds at least BBB-/Baa3 but below AA-/Aa3 | 2,500 |
| Common Equity, Publicly Traded | 25,000 |
| Private Equity | 10,000 |
| Diversified Demand Deposits | 10,000 |
| Governance Money Market Funds | 2,500 |
| Total Assets | 135,000 |

| Liabilities | Total |
|---|---|
| Liabilities for Insurance and Investment Contracts | 100,000 |
| Universal Life without Secondary Guarantees | 80,000 |
| Term | 20,000 |
| Other Liabilities | 20,000 |
| Total Liabilities | 120,000 |
| Surplus | 15,000 |

Your colleague notes that PQR is well capitalized and is expected to maintain target capital ratios even under stress conditions. Therefore, there should be no concerns around liquidity risk.

## Part a (1.5 points)

Critique your colleague's conclusion about liquidity risk.

### Explanation

- In the ongoing management of its business, an insurer relies on the availability of capital and liquidity. Capital risk could transform into liquidity risk.
- Liquidity fundamentally differs from capital; both are essential to remaining a going concern; liquidity has a real time dimension and capital does not.
- Liquidity events can cause sudden distress and/or default in insurers that are otherwise well-capitalized.
- The insurer's capital management framework may be inappropriate or inapplicable to liquidity risk management.
- Events that have a significant impact on capital may not have a significant impact on liquidity. As such, stress testing work for capital purposes may not be relevant or adequate for liquidity risk management.

### Examiner Report

This question aims to test candidates' understanding of liquidity risk, its relationship to capital, and the key components of liquidity risk management. It also tests candidates' ability to utilize a balance sheet to assess liquidity needs.

Candidates overall did poorly on this question. Many candidates were able to recognize that maintaining an adequate capital ratio does not necessarily limit liquidity risk. However, few candidates were able to explain that liquidity fundamentally differs from capital or to elaborate on the relationship between a company's capital management framework and liquidity risk management. Most candidates received partial credit.

## Part b (1.5 points)

You are asked to develop a liquidity stress scenario.

List six liquidity risk drivers to be considered when developing a liquidity stress scenario.

### Explanation

1. Contingent exposures from derivative cash-flows and collateral

2. Availability of external funding sources and correlations between such availability

3. Ability to transfer assets between portfolios

4. Outflows resulting from downgrades or deterioration of financial condition

5. Policyholder behavior

6. Exposures to catastrophic insurable events

### Examiner Report

Candidates did well on this question. Most were able to correctly identify the risk drivers

## Part c (1 point)

Management is concerned with the ability of the asset portfolio to support unexpected liquidity outflow events. You note that only highly liquid assets should be used to support liquidity shortfalls as they arise.

Summarize four key characteristics of highly liquid assets.

### Explanation

1. Easily and immediately convertible into cash

2. Low credit risk and low volatility

3. Transparent valuations

4. Low correlation with risky assets

### Examiner Report

Candidates overall did well on this question. Most candidates were able to receive at least partial credit for listing the key characteristics of highly liquid assets.

## Part d (1 point)

You are told that in projecting liquidity stress scenarios, PQR assumes that:

- Primary assets are sold before Secondary assets.
- Primary asset sales incur no haircuts.
- Secondary asset sales incur a 5% haircut.
- No regular asset inflows, such as from coupons or maturities, are assumed over a short-term horizon

Calculate the amount of Secondary asset sales needed to meet a short-term liquidity need of 30,000, based on assumptions described above and the current balance sheet.

### Explanation

The only primary assets are sovereign bonds, demand deposits, and money markets. The total amount of these assets is 22.5k, so an additional 7.5k in liquid assets is needed. With a 5% haircut, this means 7.5/.95 = 7.9k of secondary assets would need to be sold, well below the total of 55k of secondary assets available.

### Examiner Report

Candidates did poorly on this question. The majority of the candidates were able to apply the haircut correctly, but only a few candidates were able to correctly identify the three primary assets. Therefore, most candidates only received partial credit.

## Part e (1 point)

After performing your liquidity stress analysis, you are asked to draft a report for the Financial Risk Committee summarizing key aspects of PQR's liquidity position and risks.

List six key features of a liquidity risk management report.

### Explanation

1. Liquidity risk appetite statement

2. Liquidity risk limits

3. Current position with respect to liquidity risk limits

4. Strategies, processes, and policies in place for liquidity risk management

5. Vulnerabilities and how to address them

6. Description of use and interpretation of liquidity stress testing

### Examiner Report

Candidates did very well on this question. Most candidates were able to list key features of a liquidity risk management report. Some candidates overlooked the assessment of the current liquidity position with respect to any risk limits.
