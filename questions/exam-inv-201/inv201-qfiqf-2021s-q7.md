---
id: "inv201-qfiqf-2021s-q7"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Stochastic Differential Equation"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Stochastic+Differential+Equation
  - Concepts/Model+Calibration
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ffe34675ef1c22691d06dcfc386b429a169331d8ff68edd8077d3e1b02d396d0
  sources:
    - "SOA INV 201 curated past questions, Spring 2021, Question 7, PDF pp. 18-20, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2021, Question 7, PDF pp. 33-36, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q7.md
---

The short rate r(t) follows the following process:

$dr_t = [v - a r_t]\,dt + \sigma\,dX_t$

where $X_{t}$ is a standard Brownian motion and v, a , and σ are positive constants.

## Part a

(i) Solve the stochastic differential equation.

(ii) Identify the distribution of $r_{t}$ by providing its mean and variance.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-2.png)

### Examiner Report

The purpose of this question is to test candidates' understanding of the Vasicek model and calibration used in practice. Most of candidates understood the Vasicek model well but almost all candidates did not perform well in the calibration problem.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-4.png)

## Part c

Demonstrate that the interest rate, $r_{t+m}$, follows the same distribution. Hint: Use time frame (m, t + m) from solution of part (a).

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-6.png)

### Examiner Report

Quite a few candidates expressed $r_{t+m}$ with an initial value of $r_0$ instead of $r_m$. Then, they took a limit value as in part (b) to get the desired answer.

## Part d

(i) Estimate the parameters for interest rate process above.

(ii) Describe for the estimation of arbitrage free parameters using the table below observed in the market.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-8.png)

### Explanation

From

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-9.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q7-10.png)

> [!note] Editor's note
> The variance $\sigma^2\delta$ belongs to the error of the regression, not to the rate itself. The error's variance gives $\sigma$ = 0.0325. The answer's 0.0326 is close only because the slope is small here.
