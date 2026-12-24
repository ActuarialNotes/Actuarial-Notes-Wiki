---
id: "inv101-qfipm-2022s-q17"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Mortgage-Backed Security"
learning_objective: "Asset Classes"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Mortgage-Backed+Security
  - Concepts/Mortgage+Loan
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:caa85899bb743c8fafaa59cbde87b473b5e1b847b885d8859c539b804e55c65e
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 11, pp. 25-27, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 41-44, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q17.md
---

You work for the Asset & Liability Management (ALM) department for an insurance company. Your job is to design strategies to purchase various assets to back insurance liabilities. Based on the calculation from the actuaries, the duration for the liability is approximately 15 years. Your team member has the following comment:

Since the liability has a duration of 15 years, we can duration-match the liability by purchasing a Mortgage Backed Security (MBS) which uses 15 year fixed-term mortgages as the underlying asset. Since the mortgage rate is locked in at issue for fixed rate mortgages, as long as we can purchase MBS with the right interest rate, we can eliminate the interest rate risk.

## Part a

Critique his comment.

### Explanation

The Statement is flawed. Unlike conventional Fixed-Maturity Bond, MBS has a unique risk associated with prepayment. The borrower of a mortgage has the ability to prepay their loan before it matures. The duration of MBS with a 15-year fixed-term mortgage is smaller than 15 years. This creates a duration mismatch. Prepayments occur for several reasons: sale of property, destruction of property, default on the part of borrower, curtailments (partial prepayments), and refinancing. While some prepayments are rate-insensitive, refinancing is highly sensitive to current interest rates. In addition, duration matching only protects against parallel yield curve movement. Therefore, fixed-rate MBS still has exposure to interest rate risk.

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to identify prepayment risk but omitted the duration mismatch or failed to provide comment on interest rate risk.

## Part b

Your colleague assembled the following analysis on the price vs interest rate of a Fixed-Maturity Bond and a MBS, but he forgot to label the securities.

| Interest Rate | 2.5% | 3% | 3.5% | 4% | 4.5% | 5% | 5.5% |
|---|---|---|---|---|---|---|---|
| Security A | 106 | 104 | 102 | 100 | 98 | 96 | 94 |
| Security B | 104 | 103 | 101.5 | 100 | 97.5 | 95 | 93 |

Describe the characteristics of Securities A and B to identify which is the Fixed-Maturity Bond and which is the MBS.

### Explanation

Security B is MBS and Security A is Fixed-Maturity Bond. When the interest rate declines, the prices of bond and MBS rise. However, prepayments in MBS increase as interest rate declines, mortgages and MBS shorten in average life and duration, therefore performance of MBS price lag that of bond without prepayment exposure. Conversely, prepayments slow down when interest rate is rising, causing duration and average life of MBS to increase. This causes MBS price to decrease more than comparable Fixed-Maturity bond. This phenomenon is called "Negative Convexity". This causes MBS to underperform those of assets that do not have prepayments exposure.

### Examiner Report

The candidates performed above average on this section. Most candidates were able to identify the securities for A and B. Candidates who correctly identified the securities without proper reasons were not rewarded points.

## Part c

Your firm is considering investing in a pool of mortgages with a weighted average coupon (WAC) of 5%.

There is a difference between the WAC and the pool's coupon rate.

Explain three sources for the difference between the WAC and a pool's coupon rate.

### Explanation

- Base servicing – Loan's note rate that is required to be held by the servicer of the loan. Entity collects payments from mortgagors, makes tax and insurance payments for the borrowers and remits payments to investors. The amount of base servicing fee differs based on the agency and program.

- Guarantee fees (g-fees) – Paid to agencies to insure the loan. Represents the credit risk insurance. There is variation across loan types. Riskier loans require higher g-fees for securitization.

- Excess servicing – Remaining amount of the note that reduces the interest rate to the desired coupon.

### Examiner Report

The candidates performed poorly on this section. Some candidates did not answer the question. A number of candidates identified the risks or the tranches of MBS, instead of the sources for the difference between the pool's WAC and the pool's coupon rate.

## Part d

You were also given the underwriting information on two MBS pools. The information below are pool averages:

| | MBS A | MBS B |
|---|---|---|
| Credit Score | 760 | 700 |
| Loan-to-Value Ratio | 80% | 85% |
| Debt-to-Income Ratio | 30% | 40% |

(i) Explain how this information could be used to determine the credit risk of MBS.

(ii) Identify which pool has a higher likelihood of default.

### Explanation

(i) Credit score:

- A numerical grade of the credit history of borrower.
- The lower the score, the higher the likelihood of default.

Loan to Value Ratio (LTV):

- Indicator of borrower's leverage at the point when loan application is filed.
- A higher LTV may indicate a greater likelihood of default.

Income Ratio (Debt-to-Income Ratio):

- Compares potential monthly payment to borrower's monthly income.
- A higher DTI indicates a higher likelihood of default.

(ii) MBS B has a lower credit score, a higher LTV and a higher DTI, so it has a higher likelihood of default.

### Examiner Report

The candidates performed brilliantly on this section. Some candidates did not answer the question. For part (i), most candidates were able to explain the factors and the relationship between the factors and the credit risk of MBS. For part (ii), most candidates were able to identify the correct MBS. Candidates who made the correct conclusion without explanations received partial credit.
