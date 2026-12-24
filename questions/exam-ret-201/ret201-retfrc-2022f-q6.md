---
id: "ret201-retfrc-2022f-q6"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Accrued Liability"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Cost+Method
  - Concepts/Going-Concern+Valuation
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:74611fe0b5ffe44e856505a041e692a347a665a5161c6e6a182587fd3b6e9686
  sources:
    - "Exam RET 201 curated past exam questions, pp. 13-14, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 28-31, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2022f-q6.md
---

Your client sponsors a non-contributory defined benefit pension plan.

You are given:

**Plan Provisions:**

| | |
|---|---|
| Retirement benefit: | \$100 per month per year of service |
| Normal form of payment: | Life only, payable monthly in advance |
| Normal retirement age: | Age 65 |
| Unreduced early retirement age: | Later of age 60 and attainment of 30 years of service |
| Termination benefit: | Accrued pension deferred to age 65 |

**Actuarial Assumptions and Methods:**

| | |
|---|---|
| Interest rate: | 5% per year |
| Retirement rates: | 75% at unreduced early retirement age and remainder at age 65 |
| Termination rates: | 10% per year for members with less than 5 years of service |
| Other pre-retirement decrements: | None |
| Actuarial cost method: | Entry Age Normal |
| Asset valuation method: | Market value of assets |

**Annuity factors:**

ä${}_{65}^{(12)}$ = 12.5 ä${}_{64}^{(12)}$ = 12.8 ä${}_{63}^{(12)}$ = 13.1 ä${}_{62}^{(12)}$ = 13.4 ä${}_{61}^{(12)}$ = 13.7 ä${}_{60}^{(12)}$ = 13.9

**Active participant data at December 31, 2022:**

| | Member A | Member B |
|---|---|---|
| Age | 30 | 62 |
| Service | 3 | 30 |

**Financial information:**

Market value of assets at December 31, 2022: \$500,000

## Part a (4 points)

Calculate the unfunded accrued liability and normal cost of the plan at December 31, 2022.

### Explanation

EAN AL = PVFB - PVFNC

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-1.png)

Member A

$\mathrm{PVFB}_{w}$ = 75% x 100 x 12 x (60-27) x ä${}_{60}^{(12)}$ x $v^{33}$ x .9 x .9

+ 25% x 100 x 12 x (65-27) x ä${}_{65}^{(12)}$ x $v^{38}$ x .9 x .9

+ 10% x 100 x 12 x (30-27) x ä${}_{65}^{(12)}$ x $v^{38}$

+ 10% x 100 x 12 x (31-27) x ä${}_{65}^{(12)}$ x $v^{38}$ x .9

= 75x12x33x13.9x.19987x.81 + 25x12x38x12.5x.15661x.81

+ 10x12x3x12.5x.15661 + 10x12x4x12.5x.15661x.9

= 66,836 + 18,076 + 705 + 845 = 86,462

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-2.png)

= 75% x .81 x (1-$v^{33}$)/(1-v) + 25% x .81 x (1-$v^{38}$)/(1-v) + 10% x (1-$v^{3}$)/(1-v) + 10% x .9 x (1-$v^{4}$)/(1-v)

= 75% x .81 x 16.8027 + 25% x .81 x 17.7113

+ 10% x 2.8594 + 10% x .9 x 3.7232

= 10.2076 + 3.5866 + .2859 + .3351 = 14.4152

NC = 86,462 / 14.4152 = 5,998

$\mathrm{PVFB}_{2022}$ = 86,462 x $1.05^{3}$ = 100,091

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-3.png)

= 5,998x(75%x.81x16.1411+25%x.81x17.1929+10%x0+10%x.9)

**= 80,237**

$\mathrm{AL}_{2022}$ = 100,091 – 80,237 = 19,854

Member B

$\mathrm{PVFB}_{w}$ = 75% x 100 x 12 x (62-32) x ä${}_{62}^{(12)}$ x $v^{30}$

+ 25% x 100 x 12 x (65-32) x ä${}_{65}^{(12)}$ x $v^{33}$

= 75 x 12 x 30 x 13.4 x .23138

+ 25 x 12 x 33 x 12.5 x .19987

= 83,713 + 24,734 = 108,447

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-4.png)

= 75% x (1-$v^{30}$)/(1-v) + 25% x (1-$v^{33}$)/(1-v)

= 75% x 16.14107 + 25% x 16.80268

= 12.1058 + 4.2007 = 16.3065

NC = 108,447 / 16.3065 = 6,651

$\mathrm{PVFB}_{2022}$ = 108,447 x $1.05^{30}$ = 468,700

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-5.png)

= 6,651 x (75% x 0 + 25% x 2.8594) = 4,754

$\mathrm{AL}_{2022}$ = 468,700 – 4,754 = 463,946

Plan

$\mathrm{NC}_{2022}$ = 90% x 5,998 + 25% x 6,651 = 7,061

$\mathrm{UAL}_{2022}$ = AL – F

= (19,854 + 463,946) – 500,000 = (16,200)

### Examiner Report

A well-prepared candidate will be able to calculate unfunded liability and normal cost using the Entry Age Normal cost method. They will also be able to reconcile experience gains/losses in respect of these items.

Candidates generally had some difficulty calculating the unfunded accrued liability and normal cost using the Entry Age Normal cost method, incorporating the multiple decrements. In particular, the decrements (beginning of year) were often not determined correctly.

## Part b (2 points)

You are given the following for 2023:

- Member B retires on January 1, 2023 and starts receiving a pension from the plan under the normal form.
- A contribution of \$10,000 is made to the plan on January 1, 2023.
- The plan's fund earns a rate of return of 10% during 2023.

Calculate the unfunded accrued liability at December 31, 2023.

### Explanation

Member A

$\mathrm{PVFB}_{w}$ = 75% x 100 x 12 x (60-27) x ä${}_{60}^{(12)}$ x $v^{33}$ x .9

+ 25% x 100 x 12 x (65-27) x ä${}_{65}^{(12)}$ x $v^{38}$ x .9

+ 10% x 100 x 12 x (31-27) x ä${}_{65}^{(12)}$ x $v^{38}$

= 75x12x33x13.9x.19987x.9 + 25x12x38x12.5x.1566 x.9

+ 10x12x4x12.5x.15661

= 74,261 + 20,085 + 940 = 95,286

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-6.png)

= 75%x.9x(1-$v^{33}$)/(1-v) + 25%x.9x(1-$v^{38}$)/(1-v) + 10%x(1-$v^{4}$)/(1-v)

= 75% x .9 x 16.8027 + 25% x .9 x 17.7113 + 10% x 3.7232

= 11.3418 + 3.9851 + .3723 = 15.6991

NC = 95,286 / 15.6991 = 6,070

$\mathrm{PVFB}_{2023}$ = 95,286 x $1.05^{4}$ = 115,821

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2022f-q6-7.png)

= 6,070 x (75% x .9 x 15.8981 + 25% x .9 x 17.0025 + 10% x 0)

**= 88,353**

$\mathrm{AL}_{2023}$ = 115,821 – 88,353 = 27,468

Member B

$\mathrm{AL}_{2023}$ = 100 x 12 x 30 x ä${}_{63}^{(12)}$ (i.e., 13.1) = 471,600

Plan

F = (500,000+10,000) x1.1–(100x12x30) x1.05

[or more precisely, w/mthly int]

= 561,000 – 37,800 = 523,200

$\mathrm{UAL}_{2023}$ = AL – F

= (27,468 + 471,600) – 523,200 = (24,132)

### Examiner Report

Some candidates were able to correctly determine the updated assets and accrued liabilities, particularly for Member B. Many of the candidate did not reflect the pension payments made to Member B when calculating the updated asset amounts.

## Part c (4 points)

Calculate the gains and losses by source for 2023.

### Explanation

Exp'd UAL = (16,200) x 1.05 = (17,010)

Total Gains = (17,010) – (24,132) = 7,122

Gain on contribution:

Gain = (10,000 – 7,061) x 1.05 = 3,086

Gain on fund return:

Exp'd $F_{2023}$ = (500,000 + 10,000) x 1.05 – 36,000 x 1.025

= 498,600

Gain = 523,200 – 498,600 = 24,600

Loss on termination decrement:

Exp'd $\mathrm{AL}_{2023}$ = (19,854 + 90% x 5,998) x 1.05 = 26,515

Loss = 26,515 – 27,468 = (953)

Loss on retirement:

Exp'd $\mathrm{AL}_{2023}$ = (463,946 + 25% x 6,651) x 1.05 – 36,000 x 1.025

**= 451,989**

Loss = 451,989 – 471,600 = (19,611)

Check = 3,086 + 24,600 + (19,611) + (953) = 7,122

### Examiner Report

Some candidates performed reasonably well in this section of the question, many correctly identifying several of the sources of gains/loss. Candidates had the most difficulty when determining the gain/loss in respect of the assets, due to Member B's pension payments. As well, some other candidates did not attempt to reconcile/check the gain/loss.
