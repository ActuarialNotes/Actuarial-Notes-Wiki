---
id: "ret201-retfrc-2023s-q5"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9ce91085d0c28729659846012f3b31b38e052a16bfa5536b3e59a9eac52f9ae8
  sources:
    - "Exam RET 201 curated past exam questions, pp. 19-20, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 39-40, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2023s-q5.md
---

Your client sponsors a non-contributory defined benefit pension plan.

You are given:

**Plan Provisions**

| Retirement benefit | 1.5% of final year's earnings times years of service |
|---|---|
| Normal form of payment | Life only, payable monthly in advance |
| Normal retirement age | Age 65 |
| Early retirement age | Age 55 |
| Early retirement reduction | 3% per year from age 60 to age 65, 6% per year from age 55 to age 60 |
| Termination benefit | Deferred pension payable at Normal retirement age |

**Actuarial Assumptions and Methods**

| Discount rate | 5.0% per year | |
|---|---|---|
| Salary increase rate | 3.5% per year | |
| Retirement rates | Age | Rate |
| | 60 | 50% |
| | 65 | 100% |
| Termination rates | Service | Rate |
| | 0-3 | 20% |
| | 4-7 | 10% |
| | 8-9 | 5% |
| | 10+ | 0% |
| Other pre-retirement decrements | None | |
| Actuarial cost method | Aggregate | |
| Asset method | Market value of assets | |

**Annuity factors**

ä${}_{65}^{(12)}$ = 12.5 ä${}_{60}^{(12)}$ = 13.9

**Participant Data as at December 31, 2022**

| | Member A | Member B |
|---|---|---|
| Age | 29 | 50 |
| Service | 9 | 20 |
| 2022 salary | \$80,000 | \$120,000 |

**Financial Information**

Market value of assets as at December 31, 2022: \$400,000

## Part a (4 points)

Calculate the normal cost of the plan as at December 31, 2022.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-1.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-2.png)

= 2,032,597

S = 95% x 80,000 = 76,000

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-3.png)

where s = 1.035/1.05

= 1,378,200

S = 120,000

Plan

Aggr $\mathrm{AL}_{t}$ = $F_{t}$

= \$400,000

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-4.png)

= 958,177

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-5.png)

= 3,410,797

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-6.png)

Aggr NC = (958,177 – 400,000) / 3,410,797 \* 196,000

= 32,075

### Examiner Report

A well-prepared candidate will be able to calculate the accrued liability and normal cost using the Aggregate cost method, while properly reflecting multiple decrements and actual plan experience.

Candidates generally performed well on this part of the question, determining the normal cost (NC) using the Aggregate cost method, incorporating the multiple decrements. However, quite a few candidates did have some difficulty correctly determining the Present Value of Future Salaries (PVFS) and many candidates didn't use a salary consistent with the PVFS when determining the NC [in particular, the decrements (beginning of year) were often applied to the PVFS, but not the salary].

## Part b (4 points)

You are given the following for 2023:

- Member B terminates employment on January 1, 2023, and remains eligible to receive a deferred pension at age 65 from the plan.
- Member A receives a salary increase of 10% on January 1, 2023.
- A contribution of \$50,000 is made to the plan on January 1, 2023.
- The plan's fund earns a rate of return of 15% during 2023.

Calculate the accrued liability and normal cost for the plan as at December 31, 2023.

### Explanation

Member A

PVFB = 50% x [1.5% x 88,000 x $1.035^{30}$ x 40 x 13.9 x $v^{30}$ x (1-3% x 5)] +

50% x [1.5% x 88,000 x $1.035^{35}$ x 45 x 12.5 x $v^{35}$] +

= 426,931

PVFS = 50% x 88,000 x $a_{30┐}^{s}$ + 50% x 88,000 x $a_{35┐}^{s}$,

where s = 1.035/1.05

= 2,298,371

S = 88,000

Member B

PVB = 1.5% x 120,000 x 20 x 12.5 x $v^{14}$

= 227,281

PVFS = 0 (terminated)

S = 0

Plan

Aggr $\mathrm{AL}_{t}$ = $F_{t}$ = (400,000 + 50,000) x 1.15

= 517,500

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-7.png)

= 654,212

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2023s-q5-8.png)

Aggr NC = (654,212 – 517,500) / 2,298,371 \* 88,000

= 5,234

### Examiner Report

Candidates generally also performed reasonably well on this part of the question, determining the accrued liability and NC, while incorporating actual plan experience. However, some candidates had difficulty correctly determining Member B's retiree liability and a few candidates incorrectly excluded this liability when determining the plan's normal cost.
