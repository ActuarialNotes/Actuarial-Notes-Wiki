---
id: "gi301-giadv-2021f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Catastrophe+Risk+Load
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d91a8dbd04feee044f57caf5cc2f8571ee3f91558c13634a50ae75adbedc5f61
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q5.md
---

A property catastrophe reinsurance company with a portfolio of business, portfolio Q, is considering writing an additional portfolio of property catastrophe business. The selection is to be from one of portfolios U, V, or W.

You are given the following information for independent insured events:

| Event | Probability | Loss to portfolio Q | Loss to portfolio U | Loss to portfolio V | Loss to portfolio W |
|---|---|---|---|---|---|
| 1 | 0.045 | 200,000 | 85,000 | 80,000 | 110,000 |
| 2 | 0.025 | 320,000 | 5,000 | 120,000 | 20,000 |
| 3 | 0.020 | 125,000 | 360,000 | 45,000 | 75,000 |
| 4 | 0.010 | 750,000 | 30,000 | 250,000 | 215,000 |

The company uses the Marginal Variance (MV) method to calculate risk loads.

The MV risk load multiplier, λ, is 0.00002.

## Part a (1.5 points)

Calculate the following for each of the four portfolios:

(i) Expected loss

(ii) Variance

(iii) Coefficient of variation

### Explanation

(i) Expected loss: Let Pr(i) be the probability for event i and L(A, i) be the loss to portfolio A for event i. Then the expected loss to portfolio A is

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q5-1.png)

(ii)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q5-2.png)

(iii) Coefficient of Variation (CoV): Variance^0.5 / Expected loss

| | | Portfolio Q | Portfolio U | Portfolio V | Portfolio W |
|---|---|---|---|---|---|
| (i) | Expected loss | 27,000 | 11,450 | 10,000 | 9,100 |
| (ii) | Variance | 10,090,000,000 | 2,860,173,750 | 1,284,480,000 | 1,097,625,000 |
| (iii) | CoV | 3.72 | 4.67 | 3.58 | 3.64 |

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

## Part b (1 point)

Recommend which portfolio the reinsurance company should add if it wants to minimize the size of the total risk load. Justify your answer.

### Explanation

For each of the combined portfolios (Q+U, Q+V and Q+W) we calculate the

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q5-3.png)

| Event | Variance Q+U | Q+V | Q+W |
|---|---|---|---|
| 1 | 3,490,644,375 | 3,369,240,000 | 4,129,897,500 |
| 2 | 2,574,609,375 | 4,719,000,000 | 2,817,750,000 |
| 3 | 4,610,410,000 | 566,440,000 | 784,000,000 |
| 4 | 6,023,160,000 | 9,900,000,000 | 9,219,127,500 |
| Total | 16,698,823,750 | 18,554,680,000 | 16,950,775,000 |

The minimum variance is with Q and U, so the company should add portfolio U.

### Examiner Report

Risk load is directly proportional to variance, so one should add the portfolio that produces the minimum variance for the combined portfolio.

## Part c (1.5 points)

The company calculates renewal risk loads using the Covariance Share method.

Calculate the renewal risk loads for portfolio Q and the portfolio you recommended be added in part (b).

### Explanation

Total risk load for Q+U = λ × Var(Q+U) = 0.00002 ×16,698,823,750 = 333,976.

For the Covariance Share method, the Covariance Share of Q for Q+U

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021f-q5-4.png)

| Event | Covariance Share of Q+U for Q |
|---|---|
| 1 | 1,025,368,421 |
| 2 | 76,800,000 |
| 3 | 454,639,175 |
| 4 | 428,365,385 |
| Total | 1,985,172,981 |

The Cov. Share renewal risk load for Q = λ × [Var (Q) + Cov. Share for Q]

= 0.00002 × (10,090,000,000 + 1,985,172,981) = 241,503.

The Cov. Share renewal risk load for U = Total risk load for Q+U less the Cov.

Share renewal risk load for Q = 333,976 – 241,503 = 92,473.
