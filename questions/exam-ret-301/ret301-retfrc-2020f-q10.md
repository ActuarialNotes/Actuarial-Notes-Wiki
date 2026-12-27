---
id: "ret301-retfrc-2020f-q10"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Solvency Valuation"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Solvency+Valuation
  - Concepts/Plan+Member+Rights
  - Concepts/Commuted+Value
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:f0f4d10fc26c576e04eb24b0e57068dded940f119cb9a97bc16ed38d06727cbe
  sources:
    - "Exam RET 301 curated past exam questions, pp. 63-64, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 93-95, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall20-Q10, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
    - "CIA, Final Standards: Amendments to Section 3500, Pension Commuted Values (January 2020, red-lined), paras 3520.09 and 3530.06, sha256:7acb33b121b8bea0c5c8b52bd9dcc2681fbfc6c2f2c4d786d9687d6f9178c926 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36495&fid=15701"
    - "CIA, Final Standards: Amendments to Section 3500, Pension Commuted Values (July 2020, document 220111), para 3530.06, sha256:1fae8c74c10c6054b7477037a5c79ab2b8ea49f4f0ff7b4c29385a8c65201280 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=38831&fid=15871"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2020f-q10.md
---

Your client sponsors a non-contributory defined benefit pension plan registered in Ontario.

You are given:

**Plan Provisions:**

| | |
|---|---|
| Retirement benefit: | 1.75% of 3-year final average earnings multiplied by years of service |
| Normal form of payment: | Life Only, payable monthly in advance |
| Normal retirement age: | Age 65 |
| Earliest retirement age: | Age 55 |
| Unreduced early retirement age: | Age 60, with 10 or more years of service |
| Early retirement reduction: | With 10 or more years of service: 3% per year prior to age 60 Otherwise: 3% per year prior to normal retirement age |
| Termination benefits: | Pension deferred to normal retirement age |
| Portability option: | Lump sum commuted value option permitted at all ages |

**Member Data as at January 1, 2020:**

| | Member A | Member B |
|---|---|---|
| Age | 40 | 60 |
| Earnings for 2019 | \$75,000 | \$90,000 |
| Earnings for 2018 | \$69,000 | \$85,000 |
| Earnings for 2017 | \$65,000 | \$80,000 |
| Years of Service | 16 | 5 |

**Commuted Value Annuity Factors at January 1, 2020:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2020f-q10-1.png)

## Part a (3 points)

Calculate the solvency liabilities for the two active members as at January 1, 2020.

Show all work.

### Explanation

Member A

- FAE3= \$69,667
- Formula pension= FAE3\*1.75%\*Svc = \$69,667\*1.75%\*16 = \$19,506.7
- Age+Svc= 40+16 = 56
- Age+Svc with 56 points, Member A entitled to grow-in benefit of an earliest retirement age of 60, as he already has 10+ years of service, reduction is 3% before age 60
- Earliest unreduced age: 60
- Optimal age: 55
- CV for Member A= \$230,471

| Age | Reduction | Formula Pension | Factor v n x äx(12) | Value | Probability | CV | Age | Continuing service |
|---|---|---|---|---|---|---|---|---|
| 55 | 85% | \$16,580.67 | 13.9 | \$230,471.28 | 100% | \$230,471.28 | 55 | 31 |
| 56 | 88% | \$17,165.87 | 13.2 | \$226,589.45 | 0% | \$0.00 | 56 | 32 |
| 57 | 91% | \$17,751.07 | 12.6 | \$223,663.45 | 0% | \$0.00 | 57 | 33 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2020f-q10-2.png)

**Member A \$230,471**

Member B

- FAE3= \$85,000
- Formula pension= FAE3\*1.75%\*Svc = \$85,000\*1.75%\*5 = \$7,437.50
- Age+Svc= 60+5 = 65
- Age+Svc with 65 points, Member B already entitled to early retirement subsidy of 3% before 65. Member B does not have 10+ years of service, so he won't be eligible for the additional grow-in benefit (i.e., the 3% before 60), reduction is 3% before age 65
- Earliest unreduced age: 60
- Optimal age: 60
- CV for Member B= \$123,909

| Age | Reduction | Formula Pension | Factor v n x äx(12) | Value | Probability | CV | Age | Continuing service |
|---|---|---|---|---|---|---|---|---|
| 60 | 85% | \$6,321.88 | 19.6 | \$123,908.75 | 100% | \$123,908.75 | 60 | 5 |
| 61 | 88% | \$6,545.00 | 18.6 | \$121,737.00 | 0% | \$0.00 | 61 | 6 |
| 62 | 91% | \$6,768.13 | 17.6 | \$119,119.00 | 0% | \$0.00 | 62 | 7 |
| 63 | 94% | \$6,991.25 | 16.7 | \$116,753.88 | 0% | \$0.00 | 63 | 8 |
| 64 | 97% | \$7,214.38 | 15.7 | \$113,265.69 | 0% | \$0.00 | 64 | 9 |
| 65 | 100% | \$7,437.50 | 14.9 | \$110,818.75 | 0% | \$0.00 | 65 | 10 |

**CV for Member B \$123,909**

> [!note] Editor's note
> For Member B, the earliest unreduced age is 65, not 60. The reduction is 3% for each year before 65, as part b says.

> [!note] Editor's note
> These commuted values use the standard in force on January 1, 2020, which assumed that the member starts the pension at the age that gives the highest value. For valuations from December 1, 2020, the CIA's standard takes half of the value at that age and half at the earliest age with an unreduced pension. Part b uses the old standard too.

### Examiner Report

In general, this question was well answered by candidates.

A few candidates applied the new CIA commuted value standards effective December 1, 2020. However, since the question asked for the commuted value at January 1, 2020, candidates were not given full points if they calculated the commuted value as 50% at the optimal age + 50% at the earliest unreduced age.

The majority of candidates identified that grow-in benefits apply, correctly identified the optimal age and calculated the commuted value correctly.

## Part b (3 points)

Calculate the commuted value of the benefits for the two members, assuming that they terminate employment voluntarily on January 1, 2020.

Show all work.

### Explanation

Both members are not entitled to grow-in benefits as they voluntarily terminated employment.

Member A

- FAE3= \$69,667
- Formula pension= FAE3\*1.75%\*Svc = \$69,667\*1.75%\*16 = \$19,506.7
- The member is not eligible for early retirement subsidies
- The member is entitled to the termination benefits (i.e. an actuarially reduced pension to normal retirement age)

- Optimal age: 65
- CV for Member A= pension\*25\|ä${}_{40}^{(12)}$ =19,506.7\*8.4=\$163,856

Member B

- FAE3= \$85,000
- Formula pension= FAE3\*1.75%\*Svc = \$85,000\*1.75%\*5 = \$7,437.50
- Reduction is 3% before age 65, since member is over age 55 but has less than 10 years of service

- Earliest unreduced age: 65
- Optimal age: 60
- CV for Member B= pension\*reduction\*5\|ä${}_{60}^{(12)}$ =7,437.50\*(1- 3%\*5)\*19.6=\$123,909

### Examiner Report

Most candidates correctly responded to this part of the question. However, for Member A, a few candidates incorrectly assumed that the optimal age was at age 55. For Member B, a few candidates incorrectly assumed that the optimal age was at age 65.
