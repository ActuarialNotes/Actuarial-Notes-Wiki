---
id: "inv101-qfipm-2024f-q6"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Credit+Risk
  - Concepts/Mortgage-Backed+Security
  - Concepts/Structured+Finance
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:96b52ad0f41047433a0b404d0c0dec5612e1dd28a1122c61eb6b59143fc50ad8
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 15, pp. 186-187, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 327-331, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q6.md
---

You just joined a bank that specializes in structuring Non-Agency Residential Mortgage-Backed Securities (RMBS) as a market risk manager.

Your manager expects that interest rates will decrease in the next few years and does not expect collateral credit loss to be a major concern. They recommend utilizing a senior subordination shifting interest structure as an internal credit enhancement structure.

## Part a

Describe the mechanics of the recommended structure.

### Explanation

Shift-interest structure designed mainly to deal with prepayment risk for senior bondholders

Since interest rates are expected to decline, prepayment speeds may increase

OC/XS structure used when collateral credit loss is a concern

Senior classes have supporting classes, called mezzanines and subs.

Lockout period when all of the unscheduled principal payments are allocated to the senior tranches and the subordinate bonds are locked out from receiving prepayments

Losses are absorbed from the bottom up

After lockout period, if triggers are passed, subordination start to receive prepayments pro-rata

Mezzanines and subs receive scheduled principal payments & scheduled interest during lockout period

### Examiner Report

This question tests the concept of measuring credit risk and its application to mortgage securities. Overall, candidates performed below average on this question. Some candidates provided brief descriptions that earned only partial points.

Candidates performed below average on this part. Most candidates only described the supporting classes and loss structure and did not opine on why the senior subordination shifting interest structure was appropriate and thus only received partial points on this part.

## Part b

Your intern provides you with a summary of the company's counterparty exposure:

- Gross exposure is the absolute amount at risk and, thus, the worst case scenario
- There is one contract that posted a letter of credit issued by the counterparty's parent as collateral, so we don't have any credit exposure to this counterparty.
- We've provided a revolver to some of our borrowers in the auto industry but they've never used it, so we should adjust the exposure to reflect the actual historical usage.

Critique each of the above statements.

### Explanation

In long-term supply contracts of physical commodities and derivative contracts where the credit exposure is dynamic, gross exposure does not represent the worst case.

The collateral (letter of credit) can be considered worthless, since it is correlated with the underlying exposure.

In normal economic times, utilization of the revolver has been low and is not indicative of utilization during stressed times.

On top of that, there is concentration within an industry that could warrant further adjustments.

### Examiner Report

Candidates performed below average on this part. Almost all candidates did not consider scenarios where the credit exposure could be dynamic or the concentration within an industry.

## Part c

Describe the most commonly used methodology to assign a default probability to a counterparty.

### Explanation

Analyze a counterparty's financial strength and assign a rating to it that represents its perceived financial strength

For smaller companies, access financial data through companies' annual disclosures or by purchasing financials through a data vendor

Establish a hierarchy – internal ratings typically rank higher than external ratings.

Deal with inconsistencies – if external vendors have different views or split ratings, firms normally adopt a conservative posture and select the lowest indicator.

Map the internal ratings with external ratings, so historical data can be used appropriately

Use historical data to observe the historical default frequency of entities with similar ratings. The observed relative frequency is the estimate of the probability of default.

Consider the recovery rate or the net loss after recovery

Tenor of the transaction – long-term financial strength is harder to predict and the default probability increases with time

### Examiner Report

Candidates performed below average on this part. Most candidates considered using historical data but did not contemplate internal and external credit ratings.

## Part d

You are concerned about interest rates falling and enter into a 5-year, \$100M notional interest rate swap to manage the duration. The agreement specifies that you will pay a floating rate of SOFR + 100 bps per annum and the counterparty will pay you a fixed rate of 4%, with annual payments. At the end of the 3rd year, your counterparty goes bankrupt.

Your intern remarks that this simply means that the swap is terminated, there is no further settlement to consider, and we are lucky that we did not have any financial loss from this transaction.

Assess your intern's statement.

### Explanation

The statement is incorrect

If SOFR+100 was higher than the fixed rate at the time of bankruptcy, then a payment may be owed to the counterparty depending on the requirements of the swap contract

We are also subject to reinvestment risk, since we may not be able to enter into another contract with as favorable terms/conditions

### Examiner Report

Candidates performed above average on this part. Most candidates correctly identified that the intern's statements are incorrect but only provided one reason for why they are incorrect.
