---
id: "ret201-retfrc-2020f-q2"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Normal Cost"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Actuarial+Cost+Method
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:77e7196870c575ded9b8a3f7c493277feb9087e040c9040e30690f2267bfa02b
  sources:
    - "Exam RET 201 curated past exam questions, pp. 3-4, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 3-7, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2020f-q2.md
---

Your client sponsors a non-contributory defined benefit pension plan. You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal retirement benefit: | 2% of final year's earnings times years of service |
| Normal form of payment: | Life only, payable monthly in advance |
| Normal retirement age: | Age 65 |
| Early retirement benefit: | 5% reduction for each year prior to age 65 |
| Termination benefit: | Deferred pension payable at age 65 or lump sum commuted value transfer from the plan |

**Actuarial Assumptions and Methods:**

| | |
|---|---|
| Interest rate: | 5% per year |
| Salary increase rate: | 4% per year |
| Retirement age: | Age 65 |
| Pre-retirement decrements: | None |
| Actuarial cost method: | Entry Age Normal |

**Participant Data at January 1, 2020:**

| | | | |
|---|---|---|---|
| Age: | Member A 40 years | Member B 50 years | Member C 60 years |
| 2020 Salary: | \$60,000 | \$70,000 | \$80,000 |
| Service: | 10 years | 20 years | 25 years |

**Annuity Factors:**

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-1.png)

**Additional Information:**

Market value of assets as at January 1, 2020: \$1,000,000

## Part a (2 points)

Calculate the total normal cost and the unfunded actuarial liability as at January 1, 2020.

Show all work.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-2.png)

Member A

$\mathrm{PVFB}_{w}$ = 2% × 60,000 × $1.04^{(64-40)}$ × (65-30) × ä${}_{65}^{(12)}$ × $v^{(65-30)}$

= 1,200 × $1.04^{24}$ × 35 × 13.5 × $v^{35}$

= 263,486

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-3.png)

= 1,211,326

EAN $\mathrm{NC}_{x}$ = 263,486 / 1,211,326 × 60,000

= 13,051

$\mathrm{PVFB}_{x}$ = $\mathrm{PVFB}_{w}$ × $1.05^{10}$

= 263,486 × $1.05^{10}$ = 429,191

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-4.png)

= 291,575

EAN $\mathrm{AL}_{x}$ = 429,191 – 291,575 = 137,616

Member B

$\mathrm{PVFB}_{w}$ = 2% × 70,000 × $1.04^{(64-50)}$ × (65-30) × ä${}_{65}^{(12)}$ × $v^{(65-30)}$

= 1,400 × $1.04^{14}$ × 35 × 13.5 × $v^{35}$

= 207,669

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-5.png)

= 954,716

EAN $\mathrm{NC}_{x}$ = 207,669 / 954,716 × 70,000

= 15,226

$\mathrm{PVFB}_{x}$ = $\mathrm{PVFB}_{w}$ × $1.05^{20}$

= 207,669 × $1.05^{20}$ = 551,007

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-6.png)

= 213,779

EAN $\mathrm{AL}_{x}$ = 551,007 - 213,779 = 337,228

Member C

$\mathrm{PVFB}_{w}$ = 2% × 80,000 × $1.04^{(64-60)}$ × (65-35) × ä${}_{65}^{(12)}$ × $v^{(65-35)}$

= 1,600 × $1.04^{4}$ × 30 × 13.5 × $v^{30}$

= 175,400

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-7.png)

= 786,332

EAN $\mathrm{NC}_{x}$ = 175,400 / 786,332 × 80,000

= 17,845

$\mathrm{PVFB}_{x}$ = $\mathrm{PVFB}_{w}$ × $1.05^{25}$

= 175,400 × $1.05^{25}$ = 593,966

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-8.png)

= 87,542

EAN $\mathrm{AL}_{x}$ = 593,966 – 87,542 = 506,424

$\mathrm{AL}_{2020}$ = 137,616 + 337,228 + 506,424 = 981,268

$\mathrm{NC}_{2020}$ = 13,051 + 15,226 +17,845 = 46,122

$\mathrm{UAL}_{2020}$ = AL – F

= 981,268 – 1,000,000 = (18,732)

### Examiner Report

Most candidates did well on this question.

## Part b (2 points)

You are given:

- The fund earns a rate of return of -10% during 2020.
- A contribution of \$50,000 is made to the plan on December 31, 2020.
- At December 31, 2020, Member B receives a 10% salary increase.
- At December 31, 2020, Member A terminates employment and elects to defer their accrued pension to age 65; and
- At December 31, 2020, Member C retires.

Calculate the unfunded actuarial liability as at January 1, 2021.

Show all work.

### Explanation

Member A (deferred pension)

AL = 2% × 60,000 × 11 × ä${}_{65}^{(12)}$ × $v^{(65-41)}$

= 55,254

Member B

$\mathrm{PVFB}_{w}$ = 2% × 70,000 × 1.10 × $1.04^{(64-51)}$ × (65-30) × ä${}_{65}^{(12)}$ × $v^{(65-30)}$

= 1,540 × $1.04^{13}$ × 35 × 13.5 × $v^{35}$

= 219,650

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-9.png)

= 1,009,796

EAN $\mathrm{NC}_{x+1}$ = 219,650 / 1,009,796 × 77,000

= 16,749

$\mathrm{PVFB}_{x}$ = $\mathrm{PVFB}_{w}$ × $1.05^{21}$

= 219,650 × $1.05^{21}$ = 611,936

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q2-10.png)

= 220,508

EAN $\mathrm{AL}_{x}$ = 611,936 – 220,508 = 391,428

Member C (immediate reduced pension)

AL = 2% × 80,000 × 26 × ä${}_{61}^{(12)}$ × (1-.05 × (65-61))

= 499,200

$\mathrm{AL}_{2021}$ = 55,254 + 391,428 + 499,200 = 945,882

$F_{2021}$ = 1,000,000 × (1-.10) + 50,000

= 950,000

$\mathrm{UAL}_{2021}$ = AL – F

= 945,882 – 950,000 = (4,118)

## Part c (4 points)

Calculate the gains and losses by source for 2020.

Show all work.

### Explanation

Exp'd $\mathrm{UAL}_{1}$ = $\mathrm{UAL}_{0}$ x 1.05

= (18,732) x 1.05 = (19,669)

Act'l $\mathrm{UAL}_{1}$ = (4,118) (see above)

Gains/(Losses) = (19,669) – (4,118) = (15,551)

Gain on contributions/normal cost:

Normal cost =46,122 x 1.05

= 48,428

Act'l Conts = 50,000

Gain/(Loss) = 50,000 – 48,428 = 1,572

Gain on fund return:

Act'l F = 950,000 (see above)

Exp'd F = 1,000,000 x (1.05) + 50,000

= 1,100,000

Gain/(Loss) = 950,000 – 1,100,000 = (150,000)

Gain on termination – Member A:

Exp'd AL = (137,616 + 13,051) x 1.05

= 158,200

Actual AL = 55,254 (see above)

Gain/(Loss) = $\mathrm{AL}_{\mathrm{exp}}$ – $\mathrm{AL}_{act'l}$

= 158,200 – 55,254 = 102,946

Loss on salary increase – Member B:

Exp'd AL = (337,228 + 15,226) x 1.05

= 370,077

Act'l AL = 391,428 (see above)

Gain/(Loss) = $\mathrm{AL}_{\mathrm{exp}}$ – $\mathrm{AL}_{act'l}$

= 370,077 – 391,428 = (21,351)

Gain on retirement – Member C:

Exp'd AL = (506,424 + 17,845) x 1.05

= 550,482

Act'l AL = 499,200 (see above)

Gain/(Loss) = $\mathrm{AL}_{\mathrm{exp}}$ – $\mathrm{AL}_{act'l}$

= 550,482 – 499,200 = 51,282

Check:

Gains/(Losses) = 1,572 +(150,000) + 102,946 + (21,351) + 51,282

= (15,551)
