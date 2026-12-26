---
id: "ret201-retfrc-2020f-q8"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Traditional+Unit+Credit+Method
  - Concepts/Projected+Unit+Credit+Method
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1791cb8b854d303a2094fd8e363060cccbe9651abfb994e4bfc493d1d70eb042
  sources:
    - "Exam RET 201 curated past exam questions, p. 5, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 8-9, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2020f-q8.md
---

Your client sponsors a non-contributory defined benefit pension plan.

You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal retirement benefit: | 2% of each year's earnings |
| Normal form of payment: | Life only, payable monthly in advance |
| Normal retirement age: | Age 65 |
| Termination benefit: | Monthly pension deferred to normal retirement age |

**Actuarial Assumptions and Methods:**

| | |
|---|---|
| Interest rate: | 5% per year |
| Salary increase rate: | 3.5% per year |
| Retirement age: | Age 65 |
| Termination rates: | 5% at age 48, 5% at age 49 and 5% at age 50 |
| Pre-retirement mortality: | None |
| Actuarial cost method: | Unit Credit |

**Participant Data at January 1, 2020:**

| | Member A | Member B |
|---|---|---|
| Age: | 55 | 45 |
| Service in years: | 15 | 10 |
| 2020 Salary: | \$80,000 | \$60,000 |
| Annual accrued benefit at January 1, 2020 | \$20,000 | \$10,000 |

**Annuity Factor:**

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q8-1.png)

## Part a (2 points)

Calculate the total actuarial liability and normal cost as at January 1, 2020.

Show all work.

### Explanation

Member A

AL = 20,000 × 13.5 × $v^{10}$

= 165,757

NC = 2% × 80,000 × 13.5 × $v^{10}$

= 13,261

Member B

AL = 10,000 × 13.5 × $v^{20}$

= 50,880

NC = 2% × 60,000 × 13.5 × $v^{20}$

= 6,106

$\mathrm{AL}_{2020}$ = 165,757 + 50,880 = 216,637

$\mathrm{NC}_{2020}$ = 13,261 + 6,106 = 19,367

### Examiner Report

A well-prepared candidate will be able to calculate actuarial liability and normal cost using both the Unit Credit and Projected Unit Credit, prorated on services, cost methods.

Most candidates performed quite well calculating the liability and normal cost using the Unit Credit method.

## Part b (5 points)

Calculate the total actuarial liability and normal cost as at January 1, 2020, using the Projected Unit Credit method, prorated on service.

Show all work.

### Explanation

Member A

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q8-2.png)

= 38,770

AL = 38,770 × 15/25 × 13.5 × $v^{10}$

= 192,791

NC = 38,770 × 1/25 × 13.5 × $v^{10}$

= 12,853

Member B

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2020f-q8-3.png)

where j = 3.5%

= 71,689

NC = AL / 10

= 7,169

PUC $\mathrm{AL}_{2020}$ = 192,791 + 71,689 = 264,480

PUC $\mathrm{NC}_{2020}$ = 12,853 + 7,169 = 20,022

### Examiner Report

While some candidates were able to correctly determine the liability and normal cost using the PUC, prorated on service, method, others had some difficulty. For example, some candidates incorrectly projected the career average benefits to retirement, while others failed to prorate the liabilities on service, or did not correctly reflect the termination decrements.
