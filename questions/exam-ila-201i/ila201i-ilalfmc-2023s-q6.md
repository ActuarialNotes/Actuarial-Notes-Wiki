---
id: "ila201i-ilalfmc-2023s-q6"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Regulatory+Capital
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ab70f9619283a7c3d5cbf6e1f5c48d6ceb8d3c752d494fb1a830c26e322e9938
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF p. 99, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 176–177, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S23 Q6(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2023s-q6.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

You are provided with the following information for a life insurance company:

| | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | Year 6 |
|---|---|---|---|---|---|---|
| Base Solvency Buffer | 1000 | 800 | 600 | 400 | 200 | 0 |
| Surplus Allowance | 50 | 40 | 30 | 20 | 10 | 0 |

| Target Capital ratio | 150% |
|---|---|
| Pre-tax earned rate on assets supporting capital | 4% |
| Effective tax rate | 25% |
| Weighted average cost of capital | 10% |

Assume there is no reinsurance.

Calculate the cost of capital. Show all work.

### Explanation

The cost of capital is calculated as follow

$$CoC=\sum\frac{r_t\times C_t}{(1+d_t)^t}$$

where $r_{t}$ is the cost of capital rate, which is equal to

= WACC – after-tax earnings on assets supporting surplus

= 10% - (1-25%)\*4%

= 7%

$d_{t}$ is the discounting rate at 10%.

$C_{t}$ is the projected required capital

= Target Capital Ratio\* Base Solvency Buffer – Surplus Allowance

| | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | Year 6 |
|---|---|---|---|---|---|---|
| BSB | 1000 | 800 | 600 | 400 | 200 | 0 |
| Surplus Allowance | 50 | 40 | 30 | 20 | 10 | 0 |
| Required Capital ($C_{t}$) | 1450 | 1160 | 870 | 580 | 290 | 0 |
| $r_{t}$ x $C_{t}$ | 101.5 | 81.2 | 60.9 | 40.6 | 20.3 | 0 |
| PV (CoC) | \$245.47 | | | | | |

The cost of capital is 245.

### Examiner Report

This question tested the candidates' knowledge of appraising a book of business and cost of capital.

Most candidates applied an adequate evaluation of the cost of capital for a life insurance company. Common mistakes included not discounting, incorrect computation of cost of capital rate and/or miscalculation of the required capital.
