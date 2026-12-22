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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3c1e6cf53765bb5960395c71af83f9e6cdba57a2218134249b0a78d04715fbbb
  sources: []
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

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201i-ilalfmc-2023s-q6-1.png)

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
