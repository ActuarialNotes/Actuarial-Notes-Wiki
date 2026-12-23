---
id: "ila201i-ilalfmc-2023s-q2"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:acccd7587a06358e7d62c1e9588464021c8d42e6629f475c6d77a31e0ef96cfe
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 95–96, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 168–172, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S23 Q2(c) i_ii Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2023s-q2.md
---

Your company is adopting IFRS 17.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx), tab *S23 Q2(c) i_ii Question*.

## Part a (4 points)

Consider each of the following:

- A direct insurance contract which is profitable at issue
- A direct insurance contract which is not profitable at issue

(i) Explain how profit or loss is recognized both at issue and over the duration of the contract under IFRS 17.

(ii) Explain how the recognition of profit or loss will change if you cede mortality risk through a reinsurance contract held.

### Explanation

(i) Under IFRS17, insurance contracts can be classified as profitable or onerous at contract inception.

- For profitable policies:
  - PV of fulfilment cashflows will be negative and a contractual service margin (CSM) will be established at inception, in lieu of an initial profit being recognized in the P&L. Profit recognition will be deferred
  - CSM will be amortized gradually as insurance services are provided and the CSM will also be adjusted to reflect gains/losses from future service changes. Other experience variances (not reflected in the CSM) will flow through the P&L or OCI
  - Besides the CSM releases, risk adjustment releases also contribution to the P&L of a contract over time as an additional source of profit.
- For non-profitable contracts:
  - CSM calculated at inception is negative and since the CSM cannot be negative, its floored at 0 and an equivalent loss component will be established. While positive CSM is released at profit gradually, the loss component is recognized in its entirety in the P&L.
  - Other changes which would have been reflected by adjusting the CSM go to the P&L and OCI to adjust (offset) the loss component
  - If the contract has positive adjustment to future service that can fully offset the Loss Component, a positive CSM can be re-established and amortized over the future contract duration via the P&L
  - Risk adjustment release will provide additional profits in the P&L over time.

(ii) Reinsurance treatment under IFRS17,

- CSM will be established for Reinsurance Contract Held (RCH) regardless of the RCH being profitable or not
- Any adjustments to current or future service will adjust the CSM or flow through the P&L or OCI as appropriate
- CSM under the RCH can be negative and will continue to be amortized like a profitable IFRS17 contract (i.e. loss component not established)
- Ceded and direct IFRS17 profits are reported separately unlike IFRS4. Therefore, reinsurance contracts will have no impact on the reporting of the direct contracts

### Examiner Report

This question tested the candidates' knowledge of IFRS valuation principles.

In general, candidates could distinguish features of profitable versus onerous contracts. Most candidates explained how CSM releases into profits but neglected the risk adjustment releases. In general, candidates explained the systematic tracking of a loss component but did not explain that favorable changes to future assumptions can offset the loss component completely and that the re-established CSM will be amortized gradually again.

## Part b (5 points)

(i) Describe the necessary steps and requirements in determining the level of aggregation.

(ii) You are provided with the following target profit margins for the products sold by your company, expressed as a percentage of the present value of premium:

| Issue Age Band | Whole Life | Group Health Insurance | Payout Annuities |
|---|---|---|---|
| &lt;=45 | 5.00% | 50.00% | 1.00% |
| 46-65 | 3.00% | 45.00% | 1.00% |
| 66+ | -5.00% | 5.00% | 2.00% |

Assume actual experience is consistent with the target profit margins.

Recommend how the contracts should be allocated for IFRS 17 measurement purpose. Justify your response.

### Explanation

(i) Level of aggregation can be determined using two main steps:

- Companies need to identify portfolios – These portfolios should consist of risks of a similar nature, profile, etc. The risks in a portfolio would be managed together.
- Above portfolios would be allocated into groups. These groups would be
  - Based on the profitability of the underlying contracts
  - Profitability based contract groups would be:
    - Onerous contracts
    - Profitable contracts with no significant possibility of being onerous
    - Other; at the very least
  - Contracts in a given group would not be issue more than 12 months apart
  - Additional grouping maybe be set up as deemed appropriate

(ii) All three products represent materially different risk profiles and should split into three groups at the very least. Profitability within the products is varied and justifies further splits. Recommended grouping:

- Whole Life:
  - Ages &lt;=45 & 46-65 : Other
  - Ages 66+ : Onerous
- Group Health
  - Ages &lt;=45 & 46-65 : Profitable with no significant risk of becoming onerous
  - Ages 66+ : Other
- Payout annuities
  - All Ages : Other

### Examiner Report

Candidates generally did well on this part of the question. Candidates were able to describe the key steps involved in setting levels of aggregation and allocate the portfolio by risk differences and profitability gaps. For part (ii) some candidates mentioned the required allocation in the groupings but did not identify which groups the risk would be allocated to (i.e., onerous, or profitable with no significant risk of being onerous or other).

Some candidates grouped all ages in Group Health together as "profitable with no risk of being onerous" since the question stated that experience would emerge as expected. This implied profit margins would not become loss making in the future. Credit was received if this reasoning was provided along with all ages being combined into one group.

## Part c (4 points)

You are given the following information for a group of insurance contracts:

- Contractual Service Margin (CSM) at issue: 1,000
- The CSM is amortized linearly over a 10-year period
- The locked-in interest rate = 4%
- Current interest rates are the same as the locked-in interest rates
- Basis changes are effective at the end of the year
- For simplicity, the risk adjustment is set to 0

For each of the following outcomes:

1) Actual death claims during the year are 300 greater than expected death claims

2) A favorable mortality basis change of 400

3) An unfavorable mortality basis change of 1,500

(i) Calculate the impact on profitability at the end of the first year

(ii) Calculate the impact on insurance contract liabilities at the end of the first year

The response for the entire part (c) is to be provided in the Excel spreadsheet.

### Explanation

| | Base | Case 1 | Case 2 | Case 3 |
|---|---|---|---|---|
| CSM BoY | 1,000 | 1,000 | 1,000 | 1,000 |
| Interest | 40 | 40 | 40 | 40 |
| Basis Change | 0 | 0 | 400 | -1,500 |
| P/L Release | 104 | 104 | 144 | 0 |
| Loss Component | 0 | 0 | 0 | 460 |
| CSM EoY | 936 | 936 | 1,296 | 0 |

| Ins Revenue | 104 | 104 | 144 | 0 |
|---|---|---|---|---|
| Ins Expenses | 0 | -300 | 0 | 0 |
| Loss Component | | | | -460 |

| IFRS17 P&L | 104 | -196 | 144 | -460 |
|---|---|---|---|---|
| P&L Impact | | -300 | 40 | -564 |

| BEL Impact | 0 | 0 | -400 | 1,500 |
|---|---|---|---|---|
| CSM Impact | 0 | 0 | 360 | -936 |
| RA Impact | 0 | 0 | 0 | 0 |
| ICL Impact | | 0 | -40 | 564 |

\* impact relative to base case

(1) Current period change, no impact to CSM. \$300 in claim variance will directly flow into P&L and drop profits by 300 compared to base scenario. ICL will remain unchanged

(2) Favorable basis change \$400 will increase CSM as it is a future service change. Increase CSM will amortize i.e. CSM increase by 40 (10% x 400) compared to base case. Basis change would increase EoY CSM balance by 360 (400 – 40) and BEL would be lowered by 400. Net ICL impact = - 40

(3) Unfavorable impact will wipe out CSM and loss component of 460 would be established. BEL would increase by 1500 and CSM drops off by 936. Net ICL impact would be 564

### Examiner Report

Candidates generally did not do well on this part of the question. Many candidates combined the three outcomes into one outcome. For candidates that addresses each outcome separately, most failed to identify the offsetting BEL impact of positive or negative changes to the mortality basis which would dilute the impact of the basis change on the ICL.
