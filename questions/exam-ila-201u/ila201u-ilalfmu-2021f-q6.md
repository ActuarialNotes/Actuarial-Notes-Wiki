---
id: "ila201u-ilalfmu-2021f-q6"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e00714db8e7e7a40cf3e2dc3dbce14e8d62ad051a2561a2fad81c4dfcbc7b542
  sources:
    - "Exam ILA 201-U curated past exam questions, p.130-131, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "Exam ILA 201-U curated past exam solutions, p.197-199, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q6.md
---

You are given the following negotiated terms and assumptions about a level premium non-participating whole life insurance product to be reinsured:

- Ceding company: JKC
- Reinsurer: BJF
- Premiums are paid at the beginning of the year
- Death benefits paid in the middle of the year.

| Coinsurance rate | 75% |
|---|---|
| Face amount | 1000 |
| 1st year mortality rate | 0.008 |
| Investment Rate | 4% |
| JKC's benefit reserve before reinsurance | 5 |
| JKC's 1 year NAR | 200 |
| 1st year YRT rate (per 1000) | 1.5 |
| Present value of mortality expense reimbursed / present value of ceded premium income | 0.7 |

*Part (b) is no longer on this exam and left out.*

## Part a (3 points)

Calculate the FAS60 ceded benefit reserve at the end of year 1 on the following alternative reinsurance arrangements:

(i) Coinsurance

(ii) YRT

### Explanation

(i) Coinsurance

Ceded Benefit Reserve(1) = Coinsurance Rate x JKC's Benefit Reserve

before Reinsurance = 75% x 5 = 3.75

(ii) YRT

Using retrospective reserve formula,

Ceded Benefit Reserve(1) = ((Ceded Benefit Reserve(0) – ((Present Value of Mortality Expense Reimbursed / Present Value of Ceded Premium Income) x Ceded YRT Premium Paid)) x (1 + Investment Rate) + (Mortality Expense Reimbursed x (1 + Investment Rate)^0.5)) / (Inforce(1) / Inforce(0)), where

Ceded Benefit Reserve(0) = 0,

Present Value of Mortality Expense Reimbursed / Ceded Premium Income = 0.7,

Ceded YRT Premium Paid = Amt Ceded x 1st Year YRT Rate (Per 1000) / 1000, where

Amt Ceded = Coinsurance Rate x JKC's 1 Year NAR = 0.75 x 200 = 150, and thus,

Ceded YRT Premium Paid = 150 x 1.5 / 1000 = 0.225,

Mortality Expense Reimbursed = Amt Ceded x 1st Year Mortality Rate =

150 x 0.008 = 1.2,

Inforce(0) =1,

Inforce(1) = 1 – 1st Year Mortality Rate = 1 – 0.008 = 0.992, and

Investment Rate = 0.04.

Thus,

Ceded Benefit Reserve(1) = (((0 – (0.7 x 0.225)) x 1.04) + (1.2 x

(1.04^0.5))) / (0.992 / 1) = (- 0.1638 + 1.223764683) / 0.992 = 1.068513

### Examiner Report

This question tested the candidates' understanding of reinsurance and its financial reporting requirements.

Candidates were generally able to calculate the ceded benefit reserve for a coinsurance arrangement. Candidates generally had difficulty calculating the ceded benefit reserve for a YRT arrangement
