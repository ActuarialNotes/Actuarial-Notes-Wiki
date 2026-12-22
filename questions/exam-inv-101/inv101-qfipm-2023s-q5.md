---
id: "inv101-qfipm-2023s-q5"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Performance Measurement"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Performance+Measurement
  - Concepts/Asset+Allocation
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3225ccb6b5224728b158e43cc1fac8fed9c32d4fb9ce272c5edb0540976f24c6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023s-q5.md
---

You are a fund manager at a large defined benefit pension plan. You are given the following statistics on two portfolios that could be used to back your pension liability:

| Year | Portfolio 1 | Portfolio 2 | Liability | Return (Portfolio 1) | Return (Portfolio 2) |
|---|---|---|---|---|---|
| 2016 | 101 | 101 | 100 | | |
| 2017 | 103 | 103 | 102 | 1.98% | 1.98% |
| 2018 | 104 | 105 | 104 | 0.97% | 1.94% |
| 2019 | 109 | 108 | 106 | 4.81% | 2.86% |
| 2020 | 110 | 109 | 108 | 0.92% | 0.93% |
| 2021 | 114 | 112 | 110 | 3.64% | 2.75% |
| Mean return | | | | 2.46% | 2.09% |
| Standard | | | | | |
| Deviation | | | | 1.71% | 0.78% |

The risk-free interest rate is assumed to be 1.5%.

## Part a (1 point)

Justify, based on the Sharpe Ratio, which portfolio is preferable in the asset-only asset allocation strategy?

### Explanation

The Sharpe Ratio of portfolio 1 is:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q5-1.png)

The Sharpe Ratio of portfolio 2 is:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q5-2.png)

Hence, portfolio 2 is preferable.

### Examiner Report

Candidates performed brilliantly on this question. Most candidates got full marks.

## Part b (1 point)

Describe the shortcomings of the Sharpe ratio in measuring the trade-off between risk and return in an asset-liability framework.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q5-3.png)

INV 101

### Explanation

The Sharpe Ratio considers only the risk and return of assets and ignores the presence of any liability stream. In other words, it ignores the ability of the portfolio hedge against changes in the value of liabilities.

Sharpe Ratio is a theoretically well-founded concept only in a one-period model.

179

Assuming that a pension fund cares only about the distribution of assets (or the surplus) at one future point in time is inappropriate.

It unclear how to choose the future date.

A pension fund will care about funding characteristics in intermediate periods.

180

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2023s-q5-4.png)

INV 101

### Examiner Report

Candidates performed above average on this question. Most candidates were able to identify that the Sharpe Ratio ignores the presence of liability. Many candidates were able to identify that the Sharpe Ratio is a one-period measure.
