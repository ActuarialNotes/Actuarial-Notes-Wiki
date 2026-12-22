---
id: "ret301-retfrc-2022f-q8"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Income Tax Act"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Income+Tax+Act
  - Concepts/Early+Retirement
  - Concepts/Optional+Form+of+Payment
  - Concepts/Actuarial+Equivalence
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:468f3d2939683815179effcc1ed554a44de4f8001ab031d0cc01b3e8b36a3bad
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2022f-q8.md
---

Three members who participate in a defined benefit pension plan retired on January 1, 2022. You are given the following as at January 1, 2022:

**Plan provisions:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q8-1.png)

**Member data as at January 1, 2022:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q8-2.png)

**Annuity factors:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2022f-q8-3.png)

**Additional information:**

| | |
|---|---|
| C/QPP Maximum Pension Benefit for 2022: Maximum OAS payable in January 2022: Income Tax Act Maximum Defined Benefit Limit for 2022: | \$1,253.59 per month \$642.25 per month \$3,420 per year of service |
| YMPE for 2022: | \$64,900 |

## Part a (1 point)

Calculate the maximum lifetime pension that applies to the three members under the Income Tax Act at their respective pension commencement ages.

### Explanation

ITA Limit = DB Limit x Credited Service x ERF

ITA ERF = 0.25% per month from the earlier of:

(i) age 60

(ii) 30 years of svc

(iii) 80 points

As all 3 members are currently over age 60, so all are at unreduced ITA Limit. As all 3 members have 20 years of credited service, so all have the same ITA Limit.

ITA Monthly DB

Limit = Annual DB Limit x Credited Service x ERF / 12

=3420\*20\*1/12

5,700.00

### Examiner Report

Candidates in general did not perform well in this question. Common issues were as follows:

- For Part (a), did not perform the test of 60/30/80 points to receive full marks - For Part (b), not able to determine the correct actuarial equivalent factor for member A; not able to demonstrate the understanding of the concept of level income option for member B; not able to determine the correct increased postponed retirement pension for member C

- For Part (b), did not perform the benefit test with the ITA limit and did not have the final pension amounts converted to monthly to receive full marks

## Part b (7 points)

Calculate the monthly early retirement pension payable under the elected optional form of payment as at January 1, 2022 for each member.

### Explanation

**For Member A**

Member terminated under age 55, so will have actuarial equivalent for early retirement reduction.

ERF = age 61 deferred factor / age 61 immediate factor

=14.1/17.7

0.7966

Monthly plan benefit (Normal Form, Life Only) = 200 x Credited Service x ERF

=200\*20\*0.7966

3,186.40

= same as normal

Monthly plan benefit (Elected Form, Life Only) form

3,186.40

Benefit test with ITA Limit = min (3,186.40, 5,700)

Monthly plan benefit (Elected Form, Life Only) = 3,186.40

**For Member B**

Calculations below are in monthly

Let the new monthly lifetime benefits be Y

Let the monthly total bridge benefits (C/QPP + OAS) be Z

Z =1253.59+642.25

Z =1,895.84

PV of original lifetime benefits (Normal Form, Life only)

= PV of new lifetime benefits + PV of bridge benefits under level income option

Member terminated employment after age 55 and not yet Age 62 so 3% reduction prior to Age 65 for 4 years for early retirement reduction.

Monthly plan benefit (Normal Form, Life Only) = 200 x Credited Service x ERF

=200\*20\*(1-0.03\*4)

3,520.00

PV of original lifetime benefits (Normal Form, Life only)

= Monthly plan benefit x age 61 immediate factor

=3520\*17.7 62,304.00

PV of new lifetime benefits + PV of bridge benefits under level income option

= Y x age 61 immediate factor + Z x age 61 immediate bridge factor

=Y\*17.7+1895.84\*3.6

=17.7Y+6825.02

Y =(62304-6825.02)/17.7

3,134.41

Therefore, Y, the new monthly lifetime benefits is not capped at ITA Limit of 5,700. Bridge benefits provided in lieu of lifetime pension benefits are not counted for purposes of the combined lifetime and bridge benefits.

Bridge benefits are limited to 40% of the YPME in the year of retirement where they are provided in lieu of lifetime benefits or 40% x 64,900 /12 = 2,163.33 per month.

Therefore, Z, the monthly total bridge benefits is not capped at limit of 2,163.33.

Therefore, monthly lifetime pension of 3,134.41 is payable plus a monthly bridge pension of 1,895.84 is payable for the elected Level Income Option.

**For Member C**

Member terminated over Age 65 and commenced pension 1 year after Age 65 at Age 66, so will have 6% increase for one year for 19 years of service accrued before Age 65.

Monthly plan benefit (Normal Form, Life Only)

= 200 x Credited Svc accrued before Age 65 x 1.06 + 200 x Credited Svc accrued after Age 65

=200\*19\*1.06+200\*1 4,228.00

Monthly plan benefit (Elected Form, Life guaranteed for 10 years)

= Age 66 benefits for Life only x Age 66 immed. factor for Life only / Age 66 immed. factor for L10

=4228\*16.1/16.6 4,100.65

Therefore, the monthly lifetime benefits is not capped at ITA Limit of 5,700.

Monthly plan benefit (Elected Form, Life guaranteed for 10 years) = 4,100.65
