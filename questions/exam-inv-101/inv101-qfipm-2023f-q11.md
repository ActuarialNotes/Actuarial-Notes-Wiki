---
id: "inv101-qfipm-2023f-q11"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Mortgage-Backed Security"
learning_objective: "Asset Classes"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Mortgage-Backed+Security
  - Concepts/Mortgage+Loan
  - Concepts/Structured+Finance
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:be9a3de1121947b25aa44afaf81594de525571687bc1c28da77e1e5217443ca8
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 22, pp. 46-47, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 22, pp. 74-77, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q11.md
---

You are an actuary working for XYZ Bank which specializes in providing commercial real estate mortgages in the U.S.

## Part a

Identify the differences in characteristics between commercial and residential real estate mortgage (excluding the property type).

### Explanation

Loan diversification: Commercial mortgage tends to be more diverse in the type of the properties. Residential properties are more homogenous.

Credit worthiness: For CMBS, risk management might involve focusing on the property's cash flow, tenant mix, and occupancy rates, as well as monitoring the overall commercial real estate market. For RMBS, risk management could include assessing the borrower's credit history, debt-to-income ratios, and loan-to-value ratios, as well as keeping an eye on the residential housing market.

Prepayment risk: CMBS usually have prepayment restrictions such as penalties and lockout periods. RMBS generally have fewer restrictions.

CMBS and RMBS are affected by different economic factors. CMBS are more sensitive to changes in the business cycle, interest rates, and commercial real estate market conditions. On the other hand, RMBS are more influenced by changes in consumer credit, employment, and residential housing market conditions.

### Examiner Report

Candidates performed as expected on this part. Many candidates recalled the categories of differences but did not identify the actual difference.

## Part b

In an effort to attract more investors, XYZ Bank securitizes their commercial real estate mortgages into a Commercial Mortgage-Backed Security (CMBS) with a simplified structure of three tranches:

- Tranche A is the senior tranche with 20% credit support
- Tranche B is the subordinate tranche
- Tranche X is the interest-only tranche

The CMBS consists of 100 individual commercial mortgages of a loan value of \$5M each. Based on historical experiences, these individual commercial mortgages have a default rate of 1% over the lifetime of the loan. They are assumed to be independent from each other. Once defaulted, XYZ Bank expects to recover only 50% of the loan value.

Describe the credit quality of Tranches A and B relative to the underlying mortgages.

### Explanation

Credit support = \$5M \* 100 \* 20% = 100M.

Tranche A does not suffer any loss unless the total loss of the loan portfolio exceeds 100M. When a loan defaults, since the RR is 0.5, the LGD is \$2.5M.

Therefore, Tranche A does not suffer any loss unless more than 40 out of the 100 loans defaults.

Given the PD is 1% and loans are considered independent, the probably of more than 40 out of 100 default is virtually zero.

Tranche A is much safer than the underlying commercial mortgage portfolio, i.e. much less probability to suffer any loss.

Tranche B is only worth 100M (same as the credit support for Tranche A)

Tranche B will suffer the same amount of loss as the underlying mortgage since all losses under 100M goes to Tranche B.

Tranche B is riskier than the underlying commercial mortgage since the size of the underlying mortgage is \$500M.

### Examiner Report

Candidates performed poorly on this part. Most candidates responded correctly that Tranche A is safer, and Tranche B is more risky than the underlying mortgage. However, very few candidates provided an explanation on how this conclusion was reached.

## Part c

In the past year, interest rates in the U.S. increased rapidly from near zero to near 5%.

Describe the risk factors to the investors in XYZ's CMBS under the current economic environment.

### Explanation

Risk factors:

Higher interest rate leads to lower value of the underlying fixed rate commercial mortgages, increases the chance of default.

Re-financing risks: when the underlying commercial mortgage re-financing costs are higher.

Economic declines with the higher interest might cause hardship to the commercial tenant, leading to decreased cashflow of rents. Thus increasing the probability of default.

### Examiner Report

Candidates performed poorly on this part. Many candidates did not identify the risk factors associated with the rise in interest rates.

## Part d

Recommend changes in future CMBS issues to mitigate the risks.

### Explanation

Mitigation strategies:

Diversify the commercial mortgage pool to reduce concentration risks

Enhance underwriting criteria for the underlying commercial mortgage, lower LTV and higher debt service ratio etc

Offer more tranches and higher credit support – This enhances the credit rating for the senior tranches, against potential loss.

### Examiner Report

Candidates performed poorly on this part. Most candidates identified only 0 or 1 of the risk mitigation strategies below.
