---
id: "inv101-qfipm-2021s-q8-2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Credit+Risk
  - Concepts/Stress+Testing
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d4ec3135c2e5ec92462a2a864aad6dda5c0764ce920135b4053d8844b0897c77
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 3, pp. 167-168, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 3, pp. 293-298, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021s-q8-2.md
---

Insurance Company ABC is a fast growing life insurance company selling an array of life and annuity products.

Senior management is considering strategies intended to improve and stabilize its earnings:

- Introduce high yield bonds to the general account assets.
- Use interest rate swap or swaption transactions to hedge the sensitivity to interest rate movements of the variable annuity reserves.
- Customize a life insurance product tailored to high net worth individuals, using a stop-loss reinsurance transaction to control the tail risk.

## Part a

Describe each strategy's credit risk and any implications.

### Explanation

- High-yield bond
  - high-risk/high-reward
  - high risk of default, thus increase credit risk
  - increase the capital needed
- Derivative position
  - introduce counterparty risk
  - may reduce risk by:
    - requiring collateral
    - carefully choosing counterparty
    - avoid concentration by spreading exposure across different counterparties
- Stop loss reinsurance
  - counterparty risk
  - subject to financial health of the reinsurer
- All 3 strategies increase credit risk
- Size of credit risk should be measured with due diligence
- Increased capital requirements

### Examiner Report

This question tested candidates understanding of credit risk and of various approaches for managing that risk. They needed to correctly identify the risk present in this case. Candidates performed below average on that question. They were often asked to both list and describe or explain. When the lists were there and correct, the description or explanation were sometimes missing or deficient.

Candidates performed as expected on this part. We expected them to recognize that the three strategies increased the credit risk and how and why that credit risk increased. Not many candidates identified the implications from those strategies, especially the capital implications.

## Part b

Describe four dimensions by which to analyze and compare the credit exposures of individual contracts.

### Explanation

- exposure
  - amount of money at risk
- default probability
  - likelihood of default
- recovery rate
  - amount of money relative to exposure that can be recovered
- tenor
  - time period in which some or all of the money is outstanding

### Examiner Report

Candidates performed as expected on this part. They generally identified the dimensions correctly, but the description was often missing. The description did not need to be long and detailed.

## Part c

Describe stress testing for credit risk and how it can complement quantitative risk measurement approaches such as value-at-risk.

### Explanation

Stress-testing:

- evaluating economic consequences of unexpected but plausible events
- allow for looking at extreme and hypothetical events
- company specific scenarios: no one size fits all
- must identify main factors that influence financial performance

Value-At-Risk:

- parameters reflect historical economic circumstances
- capture data across economic cycles
- may fail to account and evaluate event in the tail of the distribution, which stress testing can
- VAR adds a probability dimension to the mark to market concept
  - probability-weighted distribution of exposures

### Examiner Report

Candidates performed below average on this part. They mostly correctly described the basic of stress testing, but answers were short and incomplete. The main idea was to identify what stress testing is doing that VAR is not doing, and how: in particular, financial consequences of event occurring in the tail of the distribution, beyond the VAR definition.

## Part d

Describe the purpose and key aspects of each of credit portfolio management (CPM) levels 1 and 2, as described in Handbook of Credit Risk Management.

### Explanation

Level 1: Basic CPM

- Aggregation : measuring accumulation of risk for each counterparty
- Reporting : frequent and regular update on the content of the portfolio
- Credit limit : Define and implement the absolute amount of exposure the firm wants to take.
- Surveillance : monitoring the performance
- Mitigation : transfer of risk

Level 2 : intermediate CPM

- Capital: quantification of the required capital at the firm's level
- Allocation of capital and profitability at transaction level
- Stress testing : evaluation economic consequences of unexpected events
- hedging strategy: managing the risk of unwelcomed risk by buying protection or any other transaction that reduced consequences from those risk (definition of hedging)
- rebalancing :optimize the allocation of capital by updating the composition of the portfolio.

### Examiner Report

Candidates performed below average on this part. Most answered with an almost complete list for level 1 CPM, but a description of each item was required for full credit. The list on its own was only given partial credit even if complete. The descriptions did not need to be long. 4 items for each level, along with descriptions, were required to receive full credit.
