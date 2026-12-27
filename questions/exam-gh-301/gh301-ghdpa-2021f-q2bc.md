---
id: "gh301-ghdpa-2021f-q2bc"
exam: "Exam GH-301"
originally_exam: "Exam GHDPA"
topic: "Provider Reimbursement"
learning_objective: "Provider Contracting and Reimbursement"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Provider+Reimbursement
  - Concepts/Provider+Contracting
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e7c4199ea3660d6ba35d304869c43f1c020bdf198de76b0ef07e42ffbc43a0d0
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 18-20, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 26-28, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO1 Q8 and A8, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghdpa-2021f-q2bc.md
---

You are evaluating primary care physician (PCP) contract proposals for DEF Insurance.

Contract negotiations between DEF and PCP Group 1 stalled because Group 1 is reluctant to assume the risks embedded in capitation arrangements. Group 1 does not currently manage patient utilization.

## Part b (1 point)

Propose two payment arrangements for Group 1 that minimize DEF's utilization risk and may be acceptable to Group 1. Justify your response.

### Explanation

DRG/case rate – Group 1 is paid a flat rate based on the patient diagnosis often with outlier protections. Group 1 would be acceptable to such an arrangement as they are paid per admission; however, they are incentivized to reduce the length of stay and therefore limiting DEF's utilization risk.

Bundled payments – Group 1 is paid a flat rate based on an episodic need of the member. Group 1 would be acceptable to such an arrangement as they are paid per episode; however, they are incentivized to reduce the overall costs within the bundle and therefore limiting DEF's utilization risk.

Reference Pricing - In reference pricing, the employer or its health plan stipulates a benefit limit for a specific surgery or service, with the member paying any difference. Group 1 is acceptable as it is still paid FFS; however, DEF's utilization risk is controlled as members will be less likely to use Group 1 as their OOP costs increase.

Pay for Performance - P4P adjusts the payment arrangement to include incentives for higher quality of care and in some cases disincentives for lower quality. Group 1 will be amenable as they will be paid FFS; however, as physicians adhere to the quality metrics, DEF's utilization risk will decrease.

One-sided ACO/one-sided shared savings – An arrangement where Group 1 will be able to share in reductions in total cost of care without sharing in losses; Group 1 is amenable as they will not incur penalties for overutilization, but DEF's utilization risk is limited as Group 1 is incentivized to increase quality and lower costs.

### Examiner Report

For full credit on part (b) candidates needed to suggest two arrangements that would be accepted by a physician group that has acknowledged that they do not manage patient utilization, and state why it would be accepted and how it would minimize DEF's utilization risk. Many candidates received partial credit on part (b) as many either did not offer solutions that fit both criteria or failed to justify their responses from the perspective of both Group 1 and DEF. Credit was given for additional solutions as appropriate.

## Part c (3 points)

Group 1 and DEF agree to a Pay for Performance (P4P) agreement for knee replacements. You are given:

- DEF pays for 1,000 knee replacements performed by Group 1 each year
- The target bonus for Group 1 is 2% of total knee replacement costs
- Group 1 receives the performance bonus for knee replacements if all of the following conditions are satisfied:

1) Total episode costs decrease at least 2% between Year 0 and Year 1

2) Total episode costs are at least 5% below the national average in Year 1

3) The complication rate is below 7% in Year 1

Group 1's Total Knee Replacement Episode Costs, Year 0:

| Place of Discharge | % Total Episodes | Cost | Complication Rate |
|---|---|---|---|
| Home | 10% | \$23,000 | 15% |
| Rehab | 48% | \$35,000 | 8% |
| Facility | 42% | \$40,000 | 5% |

Group 1's Total Knee Replacement Episode Costs, Year 1:

| Place of Discharge | % Total Episodes | Cost | Complication Rate |
|---|---|---|---|
| Home | 15% | \$24,000 | 15% |
| Rehab | 47% | \$34,500 | 6% |
| Facility | 38% | \$40,000 | 4% |

National Total Knee Replacement Episode Costs, Year 1:

| Place of Discharge | % Total Episodes | Cost | Complication Rate |
|---|---|---|---|
| Home | 56% | \$22,755 | 20% |
| Rehab | 32% | \$32,931 | 7% |
| Facility | 12% | \$40,226 | 3% |

Evaluate the value, if any, of the Year 1 bonus payment due to Group 1. Show your work.

### Explanation

Criteria 1: Total episode costs must decrease 2% between Year 0 and Year 1

Total Episode Cost = sumproduct( % Total Episodes \* Cost)

Year 0 Cost = (10% \* \$23,000) + (48% \* \$35,000) + (42% \* \$40,000) = \$35,900

Year 1 Cost = (15% \* \$24,000) + (47% \* \$34,500) + (38% \* \$40,000) = \$35,015

Decrease = Year 1 Cost / Year 0 Cost – 1 = \$35,015/\$35,900 – 1 = -2.5%

PASS

Criteria 2: Total episode costs must be at least 5% below the national average

Total Episode Cost = sumproduct( % Total Episodes \* Cost)

Year 1 PCP Group 1 Cost = (15% \* \$24,000) + (47% \* \$34,500) + (38% \* \$40,000) = \$35,015

Year 1 National Cost = (56% \* \$22,755) + (32% \* \$32,931) + (12% \* \$40,226) = \$28,108

Cost Ratio = Year 1 APP Cost / Year 1 National Cost – 1 = \$35,015/\$28,108 – 1 = 24.6%

FAIL

Criteria 3: The complication rate must be below 7% in Year 1

Complication Rate = sumproduct( % Total Episodes \* Complication Rate)

Year 1 Rate = (15% \* 15%) + (47% \* 6%) + (38% \* 4%) = 6.6%

PASS

Since the PCP Group does not meet criteria 2, they are not eligible for the bonus.

### Examiner Report

Candidates did very well on Part (c) with most earning full credit. Candidates needed to evaluate all three criteria for full credit as would be appropriate in returning a report of performance to a provider. Partial credit was awarded for candidates who did not check the third criteria after determining Group 1 failed the second criteria.
