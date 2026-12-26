---
id: "ila201i-ilalfmc-2023f-q8"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Capital+Adequacy
  - Concepts/ORSA
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:54d69f286095fc68a644b5f01c1c8979ff630cf5be3ddb92f48fe093c619e0fb
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 113–114, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 199–203, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F23 Q8(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2023f-q8.md
---

You are an actuary supporting risk and capital management for ABC Life, which is a federally regulated Canadian life insurance company.

## Part a (4 points)

Critique each of the following approaches for setting an internal capital target:

A. Set the target at a fixed percentage of the OSFI core ratio supervisory target capital requirement

B. Set the target to the average of its three biggest competitors' ratios

C. Set the target considering expected new business

D. Set the target to 140% of the LICAT total ratio.

### Explanation

A. Internal Targets should be based on an insurer's assessment of its own capital needs. For example, Internal Targets should normally not be determined by simply adding a margin on the Supervisory Targets.

B. Once an insurer has determined its own capital needs, these initial results should be assessed to determine if they are appropriate in relation to external or third-party capital expectations, including OSFI's expectation that Internal Targets exceed Supervisory Targets. In setting Internal Targets, an insurer should assess the adequacy of its Capital Resources for supporting its current risk profile and enabling it to continue its current operations in the normal course, under varying degrees of stress and under a wind-up scenario.

C. The assessment of adequacy of capital should consider the capital needed to support an insurer's longer term business strategies and new business and planned growth.

D. While 140% could be a possible target, it should be based on scenarios while assessing its own capital needs. Also, life insurers are expected to also determine an Internal Target of core capital

### Examiner Report

This question tested the candidates' knowledge of the methods, approaches and tools of financial management.

Candidates generally did well on this part of the question and were able to critique each approach while providing rationale. Most candidates were able to critique whether the approach is correct/incorrect and provide rationale of supporting such. To receive full credit, candidates must provide rationale to support their assessment of whether an approach is correct or incorrect.

## Part b (3 points)

You are provided with the following mortality capital components:

| | Life | Annuity |
|---|---|---|
| Level | 100 | 50 |
| Trend | 75 | 40 |
| Volatility | 25 | 10 |
| Catastrophe | 10 | 5 |

Assume that the life block is life supported and the annuity block is death supported.

Calculate the LICAT total mortality buffer for the combined blocks. Show all work.

### Explanation

RC mort = Sqrt (RC vol ^ 2 + RC cat ^2 ) + RC level + RC trend

RC aggregate = Sqrt (RCL life ^ 2 + RCL death ^ 2 - 1.5 × RCL life × RCL death)

Diversification credit = RCL life + RCL death - RC aggregate

Mortality BSB = RC mort for life + RC mort for annuity - diversification credit

RC mort for life = sqrt (25^2 + 10 ^2) + 100 +75

RC mort for life = 201.93

RC mort for annuity = sqrt (10^2 + 5 ^2) + 50 +40

RC mort for annuity = 101.18

RC aggregate = sqrt ( (100+75)^2 + (50 + 40)^2 -1.5 × (100+75) + (50+40))

RC aggregate = 122.88

Diversification credit = (100+75) + (50+40) - RC aggregate

diversification credit = 142.12

Mortality Buffer for the combined block = 160.99

> [!note] Editor's note
> In the line for RC aggregate, the last "+" should be a multiplication: $\sqrt{175^2 + 90^2 - 1.5 \times 175 \times 90} = 122.88$.

### Examiner Report

Most candidates were able to demonstrate their understanding of the LICAT mortality capital calculation by determining the mortality capital for the life block and annuity block separately; and received partial credit. However, many candidates were not able to determine and calculate the aggregate capital, diversification credit and final mortality buffer for the combined block.

## Part c (3 points)

ABC Life is considering reinsuring a block of business with an unregistered reinsurer. Assume that the ceded liabilities are positive.

(i) Describe the impact of using an unregistered reinsurer on ABC Life's total LICAT capital ratio as compared to using a registered reinsurer.

(ii) Identify the available options to limit any adverse capital impacts from using unregistered reinsurance.

### Explanation

(i) ABC will lose their capital credits for registered reinsurance, resulting in an increase in required capital.

ABC will have to adjust their available capital to account for ceded liabilities arising from unregistered reinsurance, resulting in a reduction of available capital.

(ii) Available options include:

- Obtaining a letter of credit. A letter of credit must be issued by or have a separate confirming letter from a Canadian Bank. Capital credit for letter of credit is limited to 30% of the gross requirement for aggregate positive liabilities ceded to unregistered reinsurers plus 30% of the gross requirement for offsetting liabilities ceded to unregistered reinsurers.
- Obtaining collateral. Collateral assets must be held in Canada, be owned by the unregistered reinsurer, be held to secure payments, and be freely transferrable.

### Examiner Report

Candidates generally did not do well on part (i). Most candidates did not demonstrate their understanding of the differences between registered reinsurance and unregistered reinsurance, and the capital implications of using either. Candidates must explain the impacts on required capital and available capital when using an unregistered reinsurance (vs. a registered reinsurance) to receive full credit. For part (ii) most candidates were able to identify the options to limit adverse capital impacts from using unregistered reinsurance and received full credit by identifying them.
