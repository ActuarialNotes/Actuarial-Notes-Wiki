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
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:19781d1e8b481091b16be195f9a40b7ee27b1987690604c9f5062e70ede3e317
  sources: []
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

a) (LO 2a) (3 points) You are provided with the following mortality capital components:

Life Annuity

| Level | 100 | 50 |
|---|---|---|
| Trend | 75 | 40 |
| Volatility | 25 | 10 |
| Catastrophe | 10 | 5 |

Assume that the life block is life supported and the annuity block is death supported.

Calculate the LICAT total mortality buffer for the combined blocks. Show all work.

b) (LO 2a, 3c) (3 points) ABC Life is considering reinsuring a block of business with an unregistered reinsurer. Assume that the ceded liabilities are positive.

(i) Describe the impact of using an unregistered reinsurer on ABC Life's total LICAT capital ratio as compared to using a registered reinsurer.

(ii) Identify the available options to limit any adverse capital impacts from using unregistered reinsurance.

### Explanation

The candidate will understand international capital requirements, the approaches and tools of financial capital management for international life insurance companies.

(c) The candidate will understand various approaches to manage and evaluate life insurance risks.

**Learning Outcomes:**

| | |
|---|---|
| (2a) | Explain and calculate regulatory capital using various international frameworks |
| (3c) | Explain and understand the use and application of the Own Risk Solvency |

Assessment (ORSA) report

**Sources:**

OSFI: Own Risk and Solvency Assessment (E-19), December 2017 (3c)

ILA201-604-25: OSFI Guideline – Life Insurance Capital Adequacy Test (LICAT), November 2024, Ch. 1-6 (excluding Sections 4.2-4.4) (2a)

OSFI Guideline A-4 Internal Target Capital Ratio for Insurance Companies, December 2017 (2a)

A. Internal Targets should be based on an insurer's assessment of its own capital needs. For example, Internal Targets should normally not be determined by simply adding a margin on the Supervisory Targets.

B. Once an insurer has determined its own capital needs, these initial results should be assessed to determine if they are appropriate in relation to external or third-party capital expectations, including OSFI's expectation that Internal Targets exceed Supervisory Targets. In setting Internal Targets, an insurer should assess the adequacy of its Capital Resources for supporting its current risk profile and enabling it to continue its current operations in the normal course, under varying degrees of stress and under a wind-up scenario.

C. The assessment of adequacy of capital should consider the capital needed to support an insurer's longer term business strategies and new business and planned growth.

D. While 140% could be a possible target, it should be based on scenarios while assessing its own capital needs. Also, life insurers are expected to also determine an Internal Target of core capital

(b) (LO 2a) You are provided with the following mortality capital components:

| | Life | Annuity |
|---|---|---|
| Level | 100 | 50 |
| Trend | 75 | 40 |
| Volatility | 25 | 10 |
| Catastrophe | 10 | 5 |

Assume that the life block is life supported and the annuity block is death supported.

Calculate the LICAT total mortality buffer for the combined blocks.

Show all work.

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

(c) (LO 2a, 3c) ABC Life is considering reinsuring a block of business with an

unregistered reinsurer. Assume that the ceded liabilities are positive.

(i)

(ii)

(i) ABC will lose their capital credits for registered reinsurance, resulting in an increase in required capital.

ABC will have to adjust their available capital to account for ceded liabilities arising from unregistered reinsurance, resulting in a reduction of available capital.

(ii) Available options include:

- Obtaining a letter of credit. A letter of credit must be issued by or have a separate confirming letter from a Canadian Bank. Capital credit for letter of credit is limited to 30% of the gross requirement for aggregate positive liabilities ceded to unregistered reinsurers plus 30% of the gross requirement for offsetting liabilities ceded to unregistered reinsurers.
- Obtaining collateral. Collateral assets must be held in Canada, be owned by the unregistered reinsurer, be held to secure payments, and be freely transferrable.

### Examiner Report

This question tested the candidates' knowledge of the methods, approaches and tools of financial management.

Candidates generally did well on this part of the question and were able to

critique each approach while providing rationale. Most candidates were able to critique whether the approach is correct/incorrect and provide rationale of supporting such. To receive full credit, candidates must provide rationale to support their assessment of whether an approach is correct or incorrect.

Most candidates were able to demonstrate their understanding of the LICAT mortality capital calculation by determining the mortality capital for the life block and annuity block separately; and received partial credit. However, many candidates were not able to determine and calculate the aggregate capital, diversification credit and final mortality buffer for the combined block.

Candidates generally did not do well on part (i). Most candidates did not demonstrate their understanding of the differences between registered reinsurance and unregistered reinsurance, and the capital implications of using either. Candidates must explain the impacts on required capital and available capital when using an unregistered reinsurance (vs. a registered reinsurance) to receive full credit. For part (ii) most candidates were able to identify the options to limit adverse capital impacts from using unregistered reinsurance and received full credit by identifying them.
