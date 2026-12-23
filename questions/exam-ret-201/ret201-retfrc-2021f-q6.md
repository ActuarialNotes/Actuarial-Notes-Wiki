---
id: "ret201-retfrc-2021f-q6"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:00d8a1b7ea6f0db20138dcd446be697faaa4130500e3d1ae35b2f83154af0686
  sources:
    - "Exam RET 201 curated past exam questions, pp. 8-9, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 16-19, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2021f-q6.md
---

Your client sponsors a newly established non-contributory defined benefit pension plan. You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal retirement benefit: | \$100 per month, times years of service (including past service) |
| Normal form of payment: | Life only, payable monthly in advance |
| Normal retirement age: | Age 60 |
| Termination benefit: | Deferred pension payable at age 60 |
| Postponed retirement benefit: | Continued accrual |

**Actuarial Assumptions and Methods:**

| | | |
|---|---|---|
| Interest rate: | 5.00% per year | |
| Retirement age: | Later of: Age 60; or 1 year after the valuation date | |
| Termination rate (BOY): | Prior to age 45: | 5% per year |
| | At or after age 45: | 0% per year |
| Pre-retirement mortality | None | |
| Actuarial cost method: | Attained Age Normal | |

**Participant Data at January 1, 2021:**

| | Member A | Member B | Member C |
|---|---|---|---|
| Age: | 43 | 50 | 59 |
| Service: | 13 years | 15 years | 19 years |

**Annuity Factors:**

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-1.png)

**Additional Information:**

Market value of assets at January 1, 2021: \$0

## Part a (4 points)

Calculate the unfunded actuarial liability and the total normal cost as at January 1, 2021.

Show all work.

### Explanation

AAN $\mathrm{UAL}_{\mathrm{initial}}$ = UC $\mathrm{UAL}_{\mathrm{initial}}$

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-2.png)

Member A

PVFB = 100 × 12 × (60-30) × ä${}_{60}^{(12)}$ × $v^{(60-43)}$ x .$95^{2}$ +

100 × 12 × 13 × ä${}_{60}^{(12)}$ × $v^{(60-43)}$ x .05 + 100 × 12 × 14 × ä${}_{60}^{(12)}$ × $v^{(60-43)}$ x .95 x .05

= 1200 × 30 × 14.8 × .4363 x .$95^{2}$ + 1200 × 13 × 14.8 × .4363 x .05 + 1200 × 14 × 14.8 × .4363 x .95 x .05

= 219,983

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-3.png)

= .95 + .$95^{2}$ / 1.05 x 11.3797

= 10.7311

UC AL = 1200 × 13 × 14.8 × .4363

= 100,732

Member B

PVFB = 100 × 12 × (60-35) × ä${}_{60}^{(12)}$ × $v^{(60-50)}$

= 1200 × 25 × 14.8 × .61391 = 272,577

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-4.png)

UC AL = 1200 × 15 × ä${}_{60}^{(12)}$ × $v^{(60-50)}$

= 1200 × 15 × 14.8 × .61391 = 163,546

Member C

PVFB = 100 × 12 × (60-40) × ä${}_{60}^{(12)}$ × $v^{(60-59)}$

= 1200 × 20 × 14.8 × .95238 = 338,286

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-5.png)

UC AL = 1200 × 19 × ä${}_{60}^{(12)}$ × $v^{(60-59)}$

= 1200 × 19 × 14.8 × .95238 = 321,371

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-6.png)

UC $\mathrm{AL}_{2021}$ = 100,732 + 163,546 + 321,371 = 585,649

AAN $\mathrm{UAL}_{2021}$ = UC $\mathrm{UAL}_{2021}$

= UC $\mathrm{AL}_{2021}$ – $F_{2021}$

= 585,649 – 0 = 585,649

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-7.png)

= (830,846 – 585,649) / 19.8389 x 3

= 37,078

### Examiner Report

Parts a) and b) were answered well by candidates that were familiar with the cost method. Some candidates were not familiar with the cost method and did poorly as a result. Almost all candidates were not able to determine the gain/loss in part c) and as a result scored poorly in this part.

## Part b (3 points)

You are given:

- A contribution of \$150,000 is made to the plan on December 31, 2021.
- Member C does not retire as expected on December 31, 2021.

Calculate the unfunded actuarial liability and the total normal cost as at January 1, 2022.

Show all work.

### Explanation

Member A

PVFB = 100 × 12 × (60-30) × ä${}_{60}^{(12)}$ × $v^{(60-44)}$ x .95 +

100 × 12 × 14 × ä${}_{60}^{(12)}$ × $v^{(60-44)}$ x .05

= 1200 × 30 × 14.8 × .4581 x .95 + 1200 × 13 × 14.8 × .4581 x .05

= 237,573

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-8.png)

= .95 x 11.3797 = 10.8107

Member B

PVFB = 100 × 12 × (60-35) × ä${}_{60}^{(12)}$ × $v^{(60-51)}$

= 1200 × 25 × 14.8 × .6446 = 286,206

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-9.png)

Member C

PVFB = 100 × 12 × (61-40) × ä${}_{60}^{(12)}$ × $v^{(60-59)}$

= 1200 × 21 × 14.5 × .95238 = 348,000

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-10.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-11.png)

$F_{2022}$ = 150,000 \*1.0 = 150,000

AAN $\mathrm{UAL}_{2022}$ = Expected AAN $\mathrm{AL}_{2022}$

= (AAN $\mathrm{AL}_{2021}$ + AAN $\mathrm{NC}_{2021}$) x 1.05 – 2021 Contributions w/int

= (585,649 + 37,078) x 1.05 – 150,000 x 1.0

= 503,864

AAN $\mathrm{AL}_{2022}$ = AAN $\mathrm{UAL}_{2022}$ + $F_{2022}$

= 503,864 + 150,000 = 653,864

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-12.png)

= (871,779 – 653,864) / 19.2739 x 3

= 33,919

## Part c (3 points)

Calculate the impact of demographic experience, by source, between January 1, 2021 and January 1, 2022, on the normal cost per active member.

Show all work.

### Explanation

Increase in per member normal cost due to termination experience (Member A):

Exp'd $\mathrm{PVFB}_{2022}$ = 219,983 x 1.05 = 230,982

Act'l $\mathrm{PVFB}_{2022}$ = 237,573

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021f-q6-13.png)

Act'l $\mathrm{PVFY}_{2022}$ = 10.8107

Exp'd $\mathrm{NC}_{2022}$ = (871,779 + (230,982 – 237,573) – 653,864) /

(19.2739 + (10.2702 – 10.8107)) = 211,324 / 18.7334 = 11,281

Act'l $\mathrm{NC}_{2022}$ per mbr = 33,919 / 3 = 11,306

Experience Loss = 11,306 – 11,281 = 25

Decrease in per member normal cost due to retirement experience (Member C):

Exp'd $\mathrm{PVFB}_{2022}$ = 338,286 x 1.05 = 355,200

Act'l $\mathrm{PVFB}_{2022}$ = 348,000

Exp'd $\mathrm{PVFY}_{2022}$ = 0 (assumed to retire)

Act'l $\mathrm{PVFY}_{2022}$ = 1 (assumed to retire 1 year later)

Exp'd $\mathrm{NC}_{2022}$ = (211,324 + (355,200 – 348,000)) /

(18.7334 + (0 – 1))

= 12,323

NC (incl term'n exp) = 11,281

Experience Gain = 12,323 – 11,281 = 1,042
