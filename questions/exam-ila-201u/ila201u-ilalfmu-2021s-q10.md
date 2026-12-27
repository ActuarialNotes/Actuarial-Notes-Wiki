---
id: "ila201u-ilalfmu-2021s-q10"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/GAAP
  - Concepts/Deferred+Acquisition+Cost
  - Concepts/Reserve
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d3058a9050fae7b9b25ff7d07d3639831817e3025dc72e56fc96d459e8a5d4ef
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 161-163, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 246-248, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021s-q10.md
---

XYZ Insurance Group is a US-based corporation that sells Variable Deferred Annuity policies with GMDB, GMAB, and GMWB riders. XYZ is now preparing for implementation of Long Duration Targeted Improvements in FASB's ASU 2018-12 (LDTI).

## Part a (5 points)

Critique the following statements regarding LDTI:

A. Because XYZ's GMDB protects the value of a death benefit, it will not be considered a Market Risk Benefit

B. The requirement to adjust DAC for unrealized gains and losses on available for sale assets (shadow DAC adjustment) is eliminated. Therefore, changes in asset values will only affect the DAC balance when gains or losses are realized.

C. If the calculated market risk benefit amount is negative, it needs to be floored at zero to avoid being reported shown in an asset position.

D. Assumptions for mortality and lapses will no longer be needed for DAC calculations since it will be based on a straight-line basis.

E. An own credit adjustment is used to account for when a company cannot fulfill its obligations, which will increase the fair value liability due to this non-performance risk.

F. All changes in fair value related to market risk benefits shall be recognized in net income.

### Explanation

A – statement is false. The exemption from MRB for protecting a death benefit only applies to insurance contracts and not annuities

B – While the first sentence is true the conclusion is false. DAC amortization is based on the expected life of a group of contracts or straight line on an individual contract. But changes in asset values don't affect amortization.

C – statement is false. An asset position is allowed when PV attributed fees > PV expected benefits

D – statement is false. These assumptions are needed to project inforce to determine DAC amortization pattern.

E – statement is false. The own credit adjustment increases the discount rate which will decrease the fair value liability

F – statement is false. All the changes in fair value related to market risk benefits shall be recognized in net income, with the exception of fair value changes attributable to a change in the instrument-specific credit risk of market risk benefits in a liability position, which should be recognized in the OCI

### Examiner Report

This question tested the candidates' understanding of U.S. GAAP valuation principles and methods.

Most candidates knew the basics of the new DAC amortization method under LDTI and were able to least obtain partial credit based on that knowledge.

## Part b (4 points)

For a single premium variable deferred annuity with a Guaranteed Minimum Withdrawal Benefit (GMWB), the only fees charged are the M&E fees. XYZ decided to use the non-option method to value the Market Risk Benefit (MRB) for the GMWB.

You are given the following risk-neutral scenario projections for a single policy:

- Projection 1 (at issue): discount rates are risk-neutral interest rates plus the instrument specific credit risk
- Projection 2 (1 year after issue): discount rates are updated risk-neutral interest rates plus the at-issue instrument specific credit risk
- Projection 3 (1 year after issue): discount rates are updated risk-neutral interest rates plus updated instrument specific credit risk

| Scenario | Projection 1: PV of M&E Fees | PV of GMWB Excess Benefits | Projection 2: PV of M&E Fees | PV of GMWB Excess Benefits | Projection 3: PV of M&E Fees | PV of GMWB Excess Benefits |
|---|---|---|---|---|---|---|
| 1 | 100 | 20 | 94 | 17 | 93 | 16 |
| 2 | 93 | 26 | 87 | 25 | 86 | 25 |
| 3 | 95 | 29 | 91 | 30 | 90 | 29 |
| 4 | 107 | 10 | 102 | 11 | 101 | 10 |
| 5 | 102 | 15 | 98 | 15 | 97 | 15 |
| 6 | 97 | 30 | 91 | 29 | 90 | 29 |
| 7 | 92 | 40 | 87 | 41 | 86 | 41 |
| 8 | 108 | 20 | 104 | 21 | 103 | 21 |
| 9 | 106 | 18 | 102 | 16 | 101 | 16 |
| 10 | 100 | 22 | 94 | 25 | 93 | 24 |

(i) Calculate the MRB fair value 1 year after issue. Show all work.

(ii) Calculate the amount recognized in Other Comprehensive Income (OCI) in the first year of the policy. Show all work.

### Explanation

(i)

The Attributable Fee % = Min(100%,Avg PV of Excess Bens / Avg PV of Fees)

AF% = 23 / 100 = 23%

$\mathrm{MRB}_{1}$=(Avg PV of excess benefits) – AF% X Avg PV of Fees (calculated using right most columns)

=22.6 – 23% X 94 = 0.98.

(ii)

Amount recognized in OCI = change in MRB due to change in instrument specific credit risk

So now calculate MRB at end of year 1 with original credit risk

MRB = 23.0 – 23% X 95=1.15

So the reduction in the MRB from 1.15 to 0.98 = 0.17 is recognized in OCI.

### Examiner Report

Candidates generally did not do well on this part of the question. Candidates who demonstrated understanding of the MRB calculations performed well on this part of the question.
