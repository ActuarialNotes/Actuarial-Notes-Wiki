---
id: "ret201-retfrc-2024f-q4"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Projected+Unit+Credit+Method
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:af732dfb0f1910634a96360e75edc075ca726eb18f12a4343b5dcb4c711d4f96
  sources:
    - "Exam RET 201 curated past exam questions, pp. 25-26, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, p. 48, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab FRC-Fall24-Q4Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2024f-q4.md
---

Your client established a new non-contributory defined benefit pension plan as at January 1, 2024, which will recognize service prior to plan implementation.

You are given:

**Plan Provisions:**

| | |
|---|---|
| Retirement benefit | 1.25% of final year's earnings per year of service |
| Normal form of payment | Life only, payable monthly in advance |
| Normal retirement age | 65 |
| Early retirement age | 55 |
| Early retirement reduction | 3% per year prior to normal retirement age |
| Termination benefit | Accrued pension deferred to normal retirement age |

**Actuarial assumptions and methods:**

| Discount rate | 4.5% per year |
|---|---|
| Salary increase rate | 3.25% per year |
| Decrements | Beginning of year |
| Retirement rates | 40% at age 55; remainder at age 65 |
| Termination rates | 5% per year prior to age 40, 0% thereafter |
| Other pre-retirement decrements | None |

**Annuity factors:**

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2024f-q4-1.png)

**Participant data at January 1, 2024:**

| | Member A | Member B |
|---|---|---|
| Age | 39 | 50 |
| Years of service | 10 | 15 |
| Earnings (2023) | \$75,000 | \$220,000 |

## Part a (4 points)

Calculate the accrued liability and normal cost as at January 1, 2024 using the projected unit credit, prorated on service actuarial cost method

### Explanation

From the SOA's [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *FRC-Fall24-Q4Ans*:

|  | Member A | Member B |
|---|---|---|
| Accrued liability | 93,800 | 484,490 |
| Normal cost | 9,164 | 32,299 |

Member A's normal cost does not include withdrawal normal cost because the decrement is at the beginning of the year.

### Examiner Report

The question was designed to test candidates' ability to calculate liabilities and normal cost under the Projected Unit Credit and Individual Level Premium cost methods.

For part(a), majority of candidates were familiar with the PUC method and were able to get most marks. One common mistake in the calculation of the NC for Member A was to include the termination NC.

## Part b (3 points)

Calculate the accrued liability and normal cost as at January 1, 2024, using the Individual Level Premium cost method.

### Explanation

From the SOA's [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *FRC-Fall24-Q4Ans*:

|  | Member A | Member B |
|---|---|---|
| Present value of benefits | 297,085 | 845,723 |
| Annuity factor (salary-scaled, with decrements) | 18.3661 | 10.2368 |
| Normal cost | 16,176 | 82,616 |

### Examiner Report

For part(b), a lot of candidates were not familiar with the ILP cost method and calculated the ILP NC similarly to the PUC NC.

## Part c (2 points)

Explain, in words, why the results from (a) and (b) above are different.

### Explanation

The PUC method bases the calculations on projected pay (depending on whether calculating at termination or retirement), while the ILM method uses the present value of the projected benefit.

The PUC method allocates the accrued liability and normal cost based on the participant's service completed, while the individual level premium method allocates evenly over the participant's expected total service in the plan.

The PUC method results in the accrued liability and normal cost calculations that increase over time as the participant gets closer to retirement

The ILM method results in a more level accrued liability and normal cost over the participant's career.

### Examiner Report

Most candidates got marks for naming the characteristics of PUC however a lot of candidates were not familiar with the ILP cost method.
