---
id: "ila201u-ilalfmu-2020f-q6"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Principles-Based+Reserving
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8dfd8d24538e58cccbc25209d838983474b9076a0458fea19310288bfc2e035b
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 171-173, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 258-261, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2020f-q6.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (2 points)

You are given the following information for a single scenario from the VM-20 stochastic reserve model:

- Product: 5-year nonrenewable term insurance
- One-year Treasury rate: 5%
- Starting assets: 10,000

| Projection Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Statement Value of Assets (end of year) | 10,000 | 5,000 | 1,000 | -290 | -300 | 250 |

Calculate the scenario reserve utilizing the Greatest Present Value of Accumulated Deficiency method.

Show all work, including writing out relevant formulas used in any calculations.

### Explanation

| Projection Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Statement Value of Assets | 10,000 | 5,000 | 1,000 | -290 | -300 | 250 |
| One-Year Treasury Rate | | 5% | 5% | 5% | 5% | 5% |
| Negative of the Statement Value of Assets | -10,000 | -5,000 | -1,000 | 290 | 300 | -250 |
| Discount Rate | | 5.25% | 5.25% | 5.25% | 5.25% | 5.25% |
| Discount Factor | 1.000 | 0.950 | 0.903 | 0.858 | 0.815 | 0.774 |
| Discounted Negative Accumulated Deficiency | -10,000 | -4,751 | -903 | 249 | 244 | -194 |

Discount Rate = 105% of One-Year Treasury Rate

Discount Factor = (1 + Discount Rate) ^ (-1 x Projection Year)

Discounted Negative Accumulated Deficiency = (Negative of the Statement Value of Assets) x Discount Factor

Greatest Present Value of Accumulated Deficiency =

GPVAD =

MAX [Discounted Negative Accumulated Deficiency] = 249

Scenario Reserve = Starting Assets + GPVAD = 10,000 + 249 = 10,249

### Examiner Report

This question tested the candidates' knowledge of VM-20.

Candidates generally did well on this part of the question. Candidates who did not do well used the wrong interest rate or did not discount correctly.
