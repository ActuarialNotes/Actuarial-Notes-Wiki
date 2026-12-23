---
id: "ila201i-ilalfmc-2021s-q6"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5c08c2cb32316dfbef9b0f72b6fe05a3f347b0abec289ab852d472a108fbfcf2
  sources:
    - "ILA 201I Questions, Spring 2021 LFMC Question 6, p.28-29, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "ILA201I Solutions, Spring 2021 LFMC Question 6, p.55-57, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2021s-q6.md
---

For an in-force block of whole life insurance policies with a critical illness rider you are given:

- All the polices are issued on the same day.
- All the policies are included in one IFRS 17 group.
- The locked-in discount rate at contract issue is 3%.
- Deaths are the only decrements and occur at year end.
- The whole life base policy has 8 remaining years of coverage.
- The Contractual Service Margin (CSM) opening balance for the whole life base policies is 500.
- The critical illness rider has 5 remaining years of coverage.
- The CSM opening balance for critical illness rider is 100.
- Assume coverage units are not discounted. Coverage and tPx for each year are provided in the following table:

| Year | Whole life base coverage Maximum Coverage | Critical Illness Rider Maximum Coverage | tPx |
|---|---|---|---|
| 1 | 100,000 | 10,000 | 1.0000 |
| 2 | 100,000 | 10,000 | 0.9500 |
| 3 | 100,000 | 10,000 | 0.9030 |
| 4 | 100,000 | 10,000 | 0.8570 |
| 5 | 100,000 | 10,000 | 0.8150 |
| 6 | 100,000 | 0 | 0.7740 |
| 7 | 100,000 | 0 | 0.7350 |
| 8 | 100,000 | 0 | 0.6980 |

## Part a (7 points)

Calculate the profit or loss recognized through the CSM every year using each of the following approaches:

(i) Simple sum of contractual coverages

(ii) Notional CSM

Show all work.

### Explanation

**Simple sum of Contractual Coverages**

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Coverage | 110,000 | 110,000 | 110,000 | 110,000 | 110,000 | 100,000 | 100,000 | 100,000 |
| tPx | 1.0000 | 0.9500 | 0.9030 | 0.8570 | 0.8150 | 0.7740 | 0.7350 | 0.6980 |
| Current Service | 110,000 | 104,500 | 99,330 | 94,270 | 89,650 | 77,400 | 73,500 | 69,800 |
| Current + future se | 718,450 | 608,450 | 503,950 | 404,620 | 310,350 | 220,700 | 143,300 | 69,800 |
| CSM amort factor | 15.3% | 17.2% | 19.7% | 23.3% | 28.9% | 35.1% | 51.3% | 100.0% |

| CSM1 (CI Rider) | 100 | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| CSM2 (WL) | 500 | | | | | | | |
| Opening CSM | 600 | 523.38 | 446.50 | 369.24 | 291.71 | 213.67 | 142.90 | 71.69 |
| i CSM | 18 | 15.70 | 13.39 | 11.08 | 8.75 | 6.41 | 4.29 | 2.15 |
| CSM Amortized | 94.62 | 92.59 | 90.65 | 88.61 | 86.79 | 77.18 | 75.49 | 73.84 |
| P&L Recognised | 76.62 | 76.88 | 77.25 | 77.53 | 78.04 | 70.77 | 71.21 | 71.69 |
| Ending CSM | 523.38 | 446.50 | 369.24 | 291.71 | 213.67 | 142.90 | 71.69 | 0.00 |

**Notional CSM Approach**

CI Rider

| Coverage | 10,000 | 10,000 | 10,000 | 10,000 | 10,000 | - | - | - |
|---|---|---|---|---|---|---|---|---|
| tPx | 1.0000 | 0.9500 | 0.9030 | 0.8570 | 0.8150 | | | |
| Current Service | 10,000 | 9,500 | 9,030 | 8,570 | 8,150 | | | |
| Current + future se | 45,250 | 35,250 | 25,750 | 16,720 | 8,150 | - | - | - |
| CSM amort factor | 22.1% | 27.0% | 35.1% | 51.3% | 100.0% | | | |

| CSM1 | 100 | | | | |
|---|---|---|---|---|---|
| Opening CSM | 100 | 80.24 | 60.37 | 40.38 | 20.27 |
| i CSM | 3 | 2.41 | 1.81 | 1.21 | 0.61 |
| CSM Amortized | 22.76 | 22.27 | 21.81 | 21.32 | 20.88 |
| Ending CSM | 80.24 | 60.37 | 40.38 | 20.27 | 0.00 |

Whole Life base policy

| Coverage | 100,000 | 100,000 | 100,000 | 100,000 | 100,000 | 100,000 | 100,000 | 100,000 |
|---|---|---|---|---|---|---|---|---|
| tPx | 1.0000 | 0.9500 | 0.9030 | 0.8570 | 0.8150 | 0.7740 | 0.7350 | 0.6980 |
| Current Service | 100,000 | 95,000 | 90,300 | 85,700 | 81,500 | 77,400 | 73,500 | 69,800 |
| Current + future se | 673,200 | 573,200 | 478,200 | 387,900 | 302,200 | 220,700 | 143,300 | 69,800 |
| CSM amort factor | 14.9% | 16.6% | 18.9% | 22.1% | 27.0% | 35.1% | 51.3% | 100.0% |

| CSM2 | 500 | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| Opening CSM | 500 | 438.50 | 376.80 | 314.82 | 252.62 | 190.03 | 127.09 | 63.76 |
| i CSM | 15 | 13.15 | 11.30 | 9.44 | 7.58 | 5.70 | 3.81 | 1.91 |
| CSM Amortized | 76.50 | 74.86 | 73.29 | 71.64 | 70.17 | 68.64 | 67.14 | 65.67 |
| Ending CSM | 438.50 | 376.80 | 314.82 | 252.62 | 190.03 | 127.09 | 63.76 | 0.00 |

| Total IFE | 18.00 | 15.56 | 13.12 | 10.66 | 8.19 | 5.70 | 3.81 | 1.91 |
|---|---|---|---|---|---|---|---|---|
| Total CSMA | 99.26 | 97.13 | 95.09 | 92.96 | 91.05 | 68.64 | 67.14 | 65.67 |
| P&L Recognised | 81.26 | 81.57 | 81.98 | 82.30 | 82.87 | 62.94 | 63.33 | 63.76 |
| Total Ending CSM | 518.74 | 437.17 | 355.19 | 272.89 | 190.03 | 127.09 | 63.76 | 0.00 |

| Difference in P&L | 4.64 | 4.68 | 4.73 | 4.77 | 4.82 | -7.83 | -7.88 | -7.93 |
|---|---|---|---|---|---|---|---|---|

### Examiner Report

This question tested the candidates' knowledge of IFRS 17. Candidates generally understood the concepts of the CSM, and were able to calculate the profits under two methods and provided appropriate recommendation.

Candidates generally showed a better understanding of part (i) than part (ii). Common mistakes include omitting the element of interest in the calculation of CSM and omitting tPx in the calculation of current service. For part (ii), some candidates had trouble with the Notional CSM method and did not calculate the CSM by the Whole Life and CI rider separately, and instead combined them at the beginning instead. Few candidates received the full credit since they did not calculate the profit & loss recognition.

## Part b (1 point)

Recommend an approach of coverage unit development for this in-force block based on the above result. Justify your answer.

### Explanation

Notional CSM is recommended because profit recognition associated with the rider is more closely related to the coverage period of the CI rider; otherwise, CI profits are deferred to years after CI rider has expired.

### Examiner Report

Candidates generally did well on this part of the question and were able to provide reasonable justification.
