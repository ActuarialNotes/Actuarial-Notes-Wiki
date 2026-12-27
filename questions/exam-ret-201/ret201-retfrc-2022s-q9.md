---
id: "ret201-retfrc-2022s-q9"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:db0759d7796f502228eb1af954c69a2b65e5a5c1ad2f031da56f0f7d93164ce9
  sources:
    - "Exam RET 201 curated past exam questions, pp. 10-11, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 20-24, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2022s-q9.md
---

Your client sponsors a non-contributory defined benefit pension plan. You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal retirement benefit: | 1% of each year's earnings |
| Normal form of payment: | Life only, payable monthly in advance |
| Normal retirement age: | Age 62 |
| Termination benefit: | Monthly pension deferred to normal retirement age |

**Actuarial Assumptions and Methods:**

| | |
|---|---|
| Discount rate: | 5% per year |
| Salary increase rate: | 4% per year |
| Retirement rates: | Age 60 - 25% |
| | Age 61 - 33.33% |
| | Age 62 - 100% |
| Pre-retirement decrements: | None |
| Actuarial cost method: | Individual Level Premium |

**Participant Data at January 1, 2021:**

| | Member A | Member B | Member C |
|---|---|---|---|
| Age: | 40 | 50 | 60 |
| Service: | 15 years | 20 years | 25 years |
| 2021 Salary: | \$70,000 | \$90,000 | \$100,000 |

| | Member A | Member B | Member C |
|---|---|---|---|
| Actuarial Liability at January 1, 2020 | \$150,000 | \$240,000 | \$330,000 |
| Normal Cost at January 1, 2020 | \$7,000 | \$10,000 | \$8,000 |

**Annuity Factors:**

ä${}_{60}^{(12)}$ = 14.8 ä${}_{61}^{(12)}$ = 14.5 ä${}_{62}^{(12)}$ = 14.3

**Additional Information:**

Market value of assets at January 1, 2021: \$750,000

## Part d (5 points)

Calculate the unfunded actuarial liability and total normal cost as at January 1, 2021.

### Explanation

Member A

$\mathrm{PVFB}_{2021}$ = 1% × 70,000 × $1.04^{(59-40)}$ × (60-25) × ä${}_{60}^{(12)}$ × $v^{(60-40)}$ × .25 +

1% × 70,000 × $1.04^{(60-40)}$ × (61-25) × ä${}_{61}^{(12)}$ × $v^{(61-40)}$ × .3333 × .75 + 1% × 70,000 × $1.04^{(61-40)}$ × (62-25) × ä${}_{62}^{(12)}$ × $v^{(62-40)}$ × .5 = 700 × $1.04^{(59-40)}$ × 35 × 14.8 × $v^{(60-40)}$ x .25 + 700 × $1.04^{(60-40)}$ × 36 × 14.5 × $v^{(61-40)}$ x .25 + 700 × $1.04^{(61-40)}$ × 37 × 14.3 × $v^{(62-40)}$ x .50

= 288,085

ILP $\mathrm{AL}_{2021}$ = ($\mathrm{AL}_{2020}$ + $\mathrm{NC}_{2020}$) × 1.05

= (150,000 + 7,000) × 1.05

= 164,850

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-1.png)

= 1,352,271

ILP $\mathrm{NC}_{2021}$ = ($\mathrm{PVFB}_{2021}$ – $\mathrm{AL}_{2021}$)/ $\mathrm{PVFS}_{2021}$ × $S_{2021}$

= (288,085 – 164,850) / 1,352,271 × 70,000

= 6,379

Member B

$\mathrm{PVFB}_{2021}$ = 1% × 90,000 × $1.04^{(59-50)}$ × (60-30) × ä${}_{60}^{(12)}$ × $v^{(60-50)}$ × .25 +

1% × 90,000 × $1.04^{(60-50)}$ × (61-30) × ä${}_{61}^{(12)}$ × $v^{(61-50)}$ × .3333 × .75 + 1% × 90,000 × $1.04^{(61-50)}$ × (62-30) × ä${}_{62}^{(12)}$ × $v^{(62-50)}$ × .5 = 900 × $1.04^{(59-50)}$ × 30 × 14.8 × $v^{(60-50)}$ x .25 + 900 × $1.04^{(60-50)}$ × 31 × 14.5 × $v^{(61-50)}$ x .25 + 900 × $1.04^{(61-50)}$ × 32 × 14.3 × $v^{(62-50)}$ x .50

= 351,343

ILP $\mathrm{AL}_{2021}$ = ($\mathrm{AL}_{2020}$ + $\mathrm{NC}_{2020}$) × 1.05

= (240,000 + 10,000) × 1.05

= 262,500

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-2.png)

= 964,238

ILP $\mathrm{NC}_{2021}$ = ($\mathrm{PVFB}_{2021}$ – $\mathrm{AL}_{2021}$)/ $\mathrm{PVFS}_{2021}$ × $S_{2021}$

= (351,343 – 262,500) / 964,238 × 90,000

= 8,292

Member C

$\mathrm{PVFB}_{2021}$ = 1% × 100,000 × $1.04^{(59-60)}$ × (60-35) × ä${}_{60}^{(12)}$ × $v^{(60-60)}$ × .25 +

1% × 100,000 × $1.04^{(60-60)}$ × (61-35) × ä${}_{61}^{(12)}$ × $v^{(61-60)}$ × .3333 × .75 + 1% × 100,000 × $1.04^{(61-60)}$ × (62-35) × ä${}_{62}^{(12)}$ × $v^{(62-60)}$ × .5 = 1,000 × $1.04^{(59-60)}$ × 25 × 14.8 × $v^{(60-40)}$ x .25 + 1000 × $1.04^{(60-60)}$ × 26 × 14.5 × $v^{(61-60)}$ x .25 + 1000 × $1.04^{(61-60)}$ × 27 × 14.3 × $v^{(62-60)}$ x .50

= 360,810

ILP $\mathrm{AL}_{2021}$ = ($\mathrm{AL}_{2020}$ + $\mathrm{NC}_{2020}$) × 1.05

= (330,000 + 8,000) × 1.05

= 354,900

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-3.png)

= 124,525

ILP $\mathrm{NC}_{2021}$ = ($\mathrm{PVFB}_{2021}$ – $\mathrm{AL}_{2021}$)/ $\mathrm{PVFS}_{2021}$ × $S_{2021}$

= (360,810 – 354,900) / 124,525 × 100,000

= 4,746

Tot $\mathrm{NC}_{2021}$= 6,379 + 8,292 + 4,746

= 19,418

(pts for UAL)

$\mathrm{UAL}_{2021}$ = $\mathrm{AL}_{2021}$ – $F_{2021}$

= 164,850 + 262,500 + 354,900 – 750,000

= 32,250

### Examiner Report

This question was overall done poorly by candidates. Candidates generally answered part (a) of the question, but left other parts blank. Most candidates were not familiar with the cost method.

## Part e (4 points)

You are given:

- The fund earns a rate of return of 10% during 2021.
- At December 31, 2021, Member A receives a 10% salary increase, and Members B and C receive 4% salary increases.
- A contribution of \$50,000 is made to the plan on December 31, 2021.

Calculate the unfunded actuarial liability and total normal cost as at January 1, 2022.

### Explanation

Member A

$\mathrm{PVFB}_{2022}$ = 1% × 77,000 × $1.04^{(59-41)}$ × (60-25) × ä${}_{60}^{(12)}$ × $v^{(60-41)}$ × .25 +

1% × 77,000 × $1.04^{(60-41)}$ × (61-25) × ä${}_{61}^{(12)}$ × $v^{(61-41)}$ × .3333 × .75 + 1% × 77,000 × $1.04^{(61-41)}$ × (62-25) × ä${}_{62}^{(12)}$ × $v^{(62-41)}$ × .5 = 770 × $1.04^{(59-41)}$ × 35 × 14.8 × $v^{(60-41)}$ x .25 + 770 × $1.04^{(60-41)}$ × 36 × 14.5 × $v^{(61-41)}$ x .25 + 770 × $1.04^{(61-41)}$ × 37 × 14.3 × $v^{(62-41)}$ x .50

= 319,940

ILP $\mathrm{AL}_{2022}$ = ($\mathrm{AL}_{2021}$ + $\mathrm{NC}_{2021}$) × 1.05

= (164,850 + 6,379) × 1.05

= 179,791

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-4.png)

= 1,424,059

ILP $\mathrm{NC}_{2022}$ = ($\mathrm{PVFB}_{2022}$ – $\mathrm{AL}_{2022}$)/ $\mathrm{PVFS}_{2022}$× $S_{2022}$

= (319,940 – 179,791) / 1,424,059 × 77,000

= 7,578

Member B

$\mathrm{PVFB}_{2022}$ = 1% × 93,600 × $1.04^{(59-51)}$ × (60-30) × ä${}_{60}^{(12)}$ × $v^{(60-51)}$ × .25 +

1% × 93,600 × $1.04^{(60-51)}$ × (61-30) × ä${}_{61}^{(12)}$ × $v^{(61-51)}$ × .3333 × .75 + 1% × 93,600 × $1.04^{(61-50)}$ × (62-30) × ä${}_{62}^{(12)}$ × $v^{(62-51)}$ × .5 = 368,910

ILP $\mathrm{AL}_{2022}$ = ($\mathrm{AL}_{2021}$ + $\mathrm{NC}_{2021}$) × 1.05

= (262,500 + 8,292) × 1.05

= 284,332

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-5.png)

= 917,949

ILP $\mathrm{NC}_{2022}$ = ($\mathrm{PVFB}_{2022}$ – $\mathrm{AL}_{2022}$)/ $\mathrm{PVFS}_{2022}$× $S_{2022}$

= (368,910 – 284,332) / 917,949 × 93,600

= 8,624

Member C

$\mathrm{PVFB}_{2022}$ = 1% × 104,000 × $1.04^{(60-61)}$ × (61-35) × ä${}_{61}^{(12)}$ × $v^{(61-61)}$ × .3333 +

1% × 104,000 × $1.04^{(61-61)}$ × (62-35) × ä${}_{62}^{(12)}$ × $v^{(62-61)}$ × .6667 = 1,040 × $1.04^{(60-61)}$ × 26 × 14.5 × $v^{(61-61)}$ x .3333 + 1,040 × $1.04^{(61-61)}$ × 27 × 14.3 × $v^{(62-61)}$ x .6667

= 380,616

ILP $\mathrm{AL}_{2022}$ = ($\mathrm{AL}_{2021}$ + $\mathrm{NC}_{2021}$) × 1.05

= (354,900 + 4,746) × 1.05

= 377,628

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022s-q9-6.png)

= 69,333

ILP $\mathrm{NC}_{2022}$ = ($\mathrm{PVFB}_{2022}$ – $\mathrm{AL}_{2022}$)/ $\mathrm{PVFS}_{2022}$× $S_{2022}$

= (380,616 – 377,628) / 69,333 × 104,000

= 4,481

Tot $\mathrm{NC}_{2022}$= 7,578 + 8,624 + 4,481

= 20,684

$F_{2022}$ = 750,000 × 1.10 + 50,000

= 875,000

$\mathrm{UAL}_{2022}$ = $\mathrm{AL}_{2022}$ – $F_{2022}$

= 179,791 + 284,332 + 377,628 – 875,000

= -33,249

## Part f (2 points)

Calculate the impact of demographic experience, by source, between January 1, 2021 and January 1, 2022, on the normal cost.

### Explanation

Increase in NC due to salary increases (Member A):

Act'l PV $\mathrm{FB}_{2022}$ = 319,940

Exp'd $\mathrm{PVFB}_{2022}$ = 319,940 x 1.04/1.1

= 302,489

Act'l $\mathrm{PVFS}_{2022}$ = 1,424,059

Exp'd $\mathrm{PVFS}_{2022}$ = 1,424,059 x 1.04/1.1

= 1,346,383

Exp'd $\mathrm{NC}_{2022}$ = (302,489 – 179,791) / 1,346,383 × 77,000 x 1.04/1.10

= 6,634 (or 6,379 x 1.04)

Increase = 7,578 – 6,634

= 944

Increase in NC due to retirement experience (25% of Member C not retiring):

Act'l $\mathrm{PVFB}_{2022}$ = 380,616

Exp'd $\mathrm{PVFB}_{2022}$ = 360,810 x 1.05

= 378,851

Act'l $\mathrm{PVFS}_{2022}$ = 69,333

Exp'd $\mathrm{PVFS}_{2022}$ = 69,333 x .5 / .6667

= 51,997

Exp'd $\mathrm{NC}_{2022}$ = (378,851 – 377,628) / 51,997 × 104,000

= 2,446

Increase = 4,481 – 2,446

= 2,035

### Examiner Report

Most candidates did not attempt to answer this question. Some candidates did not calculate the impact of the demographic experience by source and others calculated the impact on the actuarial liability, rather than the normal cost.
