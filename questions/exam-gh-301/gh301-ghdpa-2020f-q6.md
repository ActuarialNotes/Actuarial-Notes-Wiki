---
id: "gh301-ghdpa-2020f-q6"
exam: "Exam GH-301"
originally_exam: "Exam GHDPA"
topic: "Provider Contracting"
learning_objective: "Provider Contracting and Reimbursement"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Provider+Contracting
  - Concepts/Provider+Reimbursement
  - Concepts/Utilization
  - Concepts/Medicare
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6d1b226e3e4f47fdbdb12a4e5d5883e069d721ce8cd632330178f12f23268f21
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 8-11, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 10-14, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO1 Q3 and A3, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghdpa-2020f-q6.md
---

You are a Medicare Advantage (MA) pricing actuary for Seniors First Health Plan (SFHP), a wholly-owned subsidiary of Plan Your Health (PYH). SFHP contracts with two distinct organizations to provide primary care services to its enrollees: Physicians First and Dynamic Doctors. Physicians First is a wholly-owned subsidiary of PYH.

## Part a (1 point)

List reasons why a health plan would enter into a contract with physician groups.

### Explanation

A health plan would enter into a contract with a physician group:

- To obtain favorable pricing
- To get the provider to provide services to the health plan's members
- To meet adequacy standards in the service area
- To obtain agreements on items required by Medicare and/or by the state such as no balance billing or a hold harmless clause.

### Examiner Report

This question tests the candidate's understanding of how and why health plans contract with physicians. On parts (a) and (b), candidates did fairly well, as these points were clearly laid out in the required reading. Many candidates struggled with the calculations and did not do as well at providing recommendations to mitigate the impact of the contracting change to the physician group.

Generally, candidates did very well on this part of the question, as this list was outlined in the required reading. The list below is not comprehensive, but is an example that would receive full credit.

## Part b (1 point)

List provider types with which a health plan contracts.

### Explanation

Types of providers include:

- Doctors, hospitals, nursing homes, therapists, pharmacies, and durable medical equipment providers
- Primary care physicians (PCPs) and specialty care physicians (SPCs)
- Hospital-based providers – these include radiology, anesthesiology, pathology, emergency medicine, hospitalist physicians, and laboratory technicians

### Examiner Report

None

## Part c (3 points)

You are given:

- SFHP has three in-network only MA plans: A, B and C
- Plan B is a narrow network plan that only covers primary care via Physicians First
- SFHP is changing the primary care provider (PCP) visit copay structure to steer primary care visits to Physicians First
- All plans have a PCP copay of \$15 in 2020
- The following copays are proposed for 2021:

| Plan | Physicians First | Dynamic Doctors |
|---|---|---|
| A | \$10 | \$15 |
| B | \$0 | N/A |
| C | \$15 | \$15 |

- Annual utilization trend is 1%
- There is no induced utilization

| Plan | Projected 2021 Average Enrollment | 2019 Utilization per 1,000 Members | Annual Unit Cost Trend | Utilization % at Physicians First 2019 | 2021 |
|---|---|---|---|---|---|
| A | 30,000 | 4,800 | 1% | 45% | 55% |
| B | 20,000 | 5,500 | 1% | 100% | 100% |
| C | 10,000 | 5,000 | 0% | 50% | 50% |

Calculate the per member per month (PMPM) financial impact of the benefit change to SFHP from 2020 to 2021. Show your work.

### Explanation

Step 1: trend 2019 utilization to 2021

Step 2: allocate utilization between Physicians First and Dynamic Doctors

Step 3: calculate 2021 copays PMPM by plan using the 2020 copays

Step 4: calculate 2021 copays PMPM by plan using the proposed 2021 copays

Step 5: calculate total average copay under each copay structure

Step 6: calculate the difference in copays

| Plan | A: Projected 2021 Average Enrollment | B: 2019 Utilization per 1000 Members | C: 2021 Utilization % at Physicians First | D: 2021 Copays - Physicians First | E: 2021 Copays - Dynamic Doctors |
|---|---|---|---|---|---|
| A | 30,000 | 4,800 | 55% | \$10 | \$15 |
| B | 20,000 | 5,500 | 100% | \$0 | N/A |
| C | 10,000 | 5,000 | 50% | \$15 | \$15 |

| Plan | F: 2021 Util per 1000 = B x (1+1%)^2 | G: 2021 Physicians First Util = F x C | H: 2021 Dynamic Doctors Util = F - G | J: 2020 Copay PMPM = (\$15 x F) / (1000 x 12) | K: 2021 Copay PMPM = (G x D + \$15 x H) / (1000 x 12) |
|---|---|---|---|---|---|
| A | 4,896 | 2,693 | 2,203 | \$6.12 | \$5.00 |
| B | 5,611 | 5,611 | 0 | \$7.01 | \$0.00 |
| C | 5,101 | 2,550 | 2,550 | \$6.38 | \$6.38 |
| Total |  |  |  | \$6.46 = SUMPRODUCT(A,J)/SUM(A) | \$3.56 = SUMPRODUCT(A,K)/SUM(A) |

PMPM Difference \$6.46 - \$3.56 = \$2.90

The financial impact of the benefit change is a \$2.90 PMPM increase to SFHP's paid claims.

### Examiner Report

Candidates receiving full credit calculated the PMPM impact due solely to the change in copays. Candidates whose PMPM impacts included the effect of changing utilization trend and/or changing Physicians First utilization percentage received partial credit.

## Part d (3 points)

Given its market dominance, Dynamic Doctors negotiates a 3% fee schedule rate increase (to 103% of Medicare) beginning January 1, 2021. The PYH executive team asks Physicians First to accept a rate reduction to maintain budget neutrality for SFHP. Physicians First agrees under the premise that the move is good for PYH and that the copay reductions will generate more services at Physicians First.

You are given:

- SFHP has historically paid its network physician groups 100% of the Medicare fee schedule rate
- No changes to the mix and severity of primary care related services are expected
- Members only utilize one of Physicians First or Dynamic Doctors
- The contracting changes are the only expected impacts to unit cost from 2019 to 2021
- 2019 net paid cost per visit:

| Plan | Physicians First | Dynamic Doctors |
|---|---|---|
| A | \$85 | \$90 |
| B | \$80 | \$85 |
| C | \$75 | \$82 |

Calculate the percentage fee schedule change required for Physicians First such that SFHP remains financially neutral. Show your work.

### Explanation

Step 1: calculate allowed cost per visit (paid + copay)

Step 2: calculate 2021 visits by physician group, based on enrollment, trended utilization, and utilization splits between Physicians First and Dynamic Doctors

Step 3: calculate 2021 total allowed cost by physician group before the 3% contract change to Dynamic Doctors

Step 4: apply the 3% contract change to find the allowed cost for Dynamic Doctors

Step 5: find the difference in Dynamic Doctors allowed costs

Step 6: divide step 5 difference by the Physicians First allowed cost to find the required reduction

| Plan | A: Projected 2021 Average Enrollment | B: 2019 Utilization per 1000 Members | C: 2021 Utilization % at Physicians First | D: 2021 Copays Physicians First | E: 2021 Copays Dynamic Doctors | F: 2019 Net Paid Cost Per Visit Physicians First | G: 2019 Net Paid Cost Per Visit Dynamic Doctors |
|---|---|---|---|---|---|---|---|
| A | 30,000 | 4,800 | 55% | \$15 | \$15 | \$85 | \$90 |
| B | 20,000 | 5,500 | 100% | \$15 | \$15 | \$80 | \$85 |
| C | 10,000 | 5,000 | 50% | \$15 | \$15 | \$75 | \$82 |

| Plan | H: 2021 Allowed Cost Per Visit Physicians First = \$15 + F | J: 2021 Allowed Cost Per Visit Dynamic Doctors = \$15 + G | K: 2021 Visits Physicians First = A x [B x (1.01)^2 / 1000] x C | L: 2021 Visits Dynamic Doctors = A x [B x (1.01)^2 / 1000] x (1 - C) |
|---|---|---|---|---|
| A | \$100 | \$105 | 80,792 | 66,102 |
| B | \$95 | \$100 | 112,211 | 0 |
| C | \$90 | \$97 | 25,503 | 25,503 |

| Plan | M: Allowed Cost before the contract change, Physicians First = H x K | N: Allowed Cost before the contract change, Dynamic Doctors = J x L | P: Dynamic Doctors Allowed Cost after the contract change = N x (1+3%) |
|---|---|---|---|
| A | \$8,079,192 | \$6,940,760 | \$7,148,983 |
| B | \$10,660,045 | \$0 | \$0 |
| C | \$2,295,225 | \$2,473,743 | \$2,547,955 |
| Total | \$21,034,462 | \$9,414,503 | \$9,696,938 |

| | |
|---|---|
| Difference in Dynamic Doctor's Allowed Cost | \$9,696,938 - \$9,414,503 = \$282,435 |
| Reduction required for Physicians First | \$282,435 / \$21,034,462 = 1.34% |

### Examiner Report

There were multiple paths to full credit for this question depending on which copays were used to develop allowed amounts and whether utilization trend was applied. Partial credit was awarded to candidates who calculated the fee schedule change on a paid basis.

## Part e (1 point)

Recommend actions Physicians First could take to mitigate the impact of the contract change. Justify your response.

### Explanation

Physicians First might mitigate the reduction in payment by:

- Negotiating for rate increases with other health plans to offset the loss in revenue with SFHP.
- Reducing administrative expenses and increasing process efficiency.
- Increasing marketing and advertising in an attempt to increase patient volume

### Examiner Report

Several candidates made recommendations that were not actionable from a provider group's perspective (e.g. increase copays). An understanding of how a physician group might offset a reduction in payments was essential. No credit was awarded for recommendations that were payor-centric.
