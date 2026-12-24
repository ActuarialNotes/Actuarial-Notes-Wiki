---
id: "ret301-retfrc-2020f-q6"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Income Tax Act"
learning_objective: "Regulations: Evaluation and Application"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Income+Tax+Act
  - Concepts/Actuarial+Equivalence
  - Concepts/Optional+Form+of+Payment
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5b7da1944551cc0eff48248c6c8b7b296d4cb9385e2dc4e7ae2f2845367d3c85
  sources:
    - "Exam RET 301 curated past exam questions, pp. 61-62, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 90-92, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall20-Q6, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2020f-q6.md
---

Company XYZ sponsors a non-contributory defined benefit pension plan.

You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal Retirement Benefit: | 1.50% of final 3-year average pensionable earnings multiplied by credited service |
| Normal Retirement Age: | Age 65 |
| Bridge Benefit: | 0.50% of final 3-year average pensionable earnings multiplied by credited service with no reductions for early commencement |
| Early Retirement Age: | Age 55 |
| Early Retirement Reduction: | 4% per year from age 62 |
| Normal Form of Payment: | Life only |
| Optional Forms of Payment: | Actuarially equivalent |

The following two plan members are retiring effective January 1, 2021:

| Member | A | B |
|---|---|---|
| Age | 59 years | 59 years |
| Spouse's Age | Not Applicable | 56 years |
| Credited Service | 8 years | 29 years |
| Continuous Service | 11 years | 29 years |
| 2020 Pensionable Earnings | \$240,000 | \$300,000 |
| 2019 Pensionable Earnings | \$250,000 | \$275,000 |
| 2018 Pensionable Earnings | \$230,000 | \$260,000 |

You are also given the following information:

- The final average 3-year YMPE is \$57,300
- The Income Tax Act Defined Benefit Dollar Limit in 2021 is \$3,130.22 per year of credited service
- 2021 maximum monthly CPP benefit is \$1,175.83
- January 1, 2021 maximum monthly OAS benefit is \$613.53
- Member A elected to receive his pension as a life only form.

## Part a (4 points)

Calculate the lifetime and bridge pensions payable to Member A.

Show all work.

### Explanation

Pension payable Member A

Life-time Retirement Benefit (LRB):

LRB no cap = 1.5% \* FAE3 \* credited service \* Plan ERF = 1.5% \* (240,000+250,000+230,000)/3 \* 8 \* (1-.04\*3) = \$25,344 per annum or \$2,112 per month

Age when 80 points = 59 + (80 – (59+11))/2 = 64

Age when 30 years of service = 59 + [30-11] = 78

Minimum ITA reduction from Age min (age 60, 30 years credited service, 80 points) = 60

Maximum ITA LRB = \$3,130.22\* 8 \* (1-.03\*(60-59)) = \$24,290.51 or \$2,024.21 per month

Life only pension payable to Member A is minimum (LRB no cap, Max ITA LRB) = \$2,024.21 per month

Bridge Benefit:

Plan Bridge Payable = 0.5% \* FAE3 \* Credited Service = 0.50% \* 240,000 \* 8 = \$9,600 per annum or \$800 per month

ITA maximum Bridge ERF = .25% per month from age 60 \* min(1,credited service/10)

= (1 - 0.25% \* 12 \* (60-59)) \* (8/10)

= 0.776

ITA Bridge Maximum = (CPP + OAS) \* 12 \* ITA ERF = (1,175.83 + 613.53) \* 12 \* .776

= 16,662.52 per annum or \$1,388.54 per month

Combined Maximum = ITA max \* credited service + 25% \* YMPE3 \* (credited service/35)

= \$3,130.22 \* 8 + .25 \* 57,300 \* (8/35)

= \$28,316.05 per annum or \$2,359.67 per month

Member A Bridge = min(plan bridge payable, ITA Bridge Maximum, Bridge from Combined ITA maximum)

= min (\$9,600, \$16,662.52, \$28,316.05 –\$24,290.51)

= \$4,025.54 or \$335.46 per month

### Examiner Report

The question was intended to test candidates' knowledge of Income Tax Act maximum pension limits (lifetime, bridge, combined). Candidates did very well overall. Note that candidates were not penalized for an incorrect calculation in any one component of the question that would otherwise flow through to other parts.

Specific commentary on each part is provided separately.

Candidates did every well on part (a). Some minor errors were noticed in some candidates' papers, for example:

- For the "30, 60, 80" ITA reduction, some candidates used credited service to calculate the date when 30 years is reached, but this should be based on continuous service
- For the maximum bridge calculation, some candidates missed the 10 years of credited service adjustment or forgot the reduction for pre-age 60

However, these were relatively small errors and candidates were not penalized for subsequent calculations that relied on these intermediate calculations.

## Part b (5 points)

You are also given the following additional information for Member B:

- Member B elected to receive his pension as a Joint and 100% Survivor form.

| Form of Pension | Annuity Factors |
|---|---|
| Life only | 15.170 |
| Joint and 60% Survivor | 16.779 |
| Joint and 100% Survivor | 17.851 |
| Joint and 66.67% Survivor Guaranteed 5 years | 16.981 |

Calculate the lifetime and bridge pensions payable to Member B.

Show all work.

### Explanation

Pension payable Member B

Life-time Retirement Benefit (LRB):

LRB no cap = 1.5% \* FAE3 \* credited service \* Plan ERF = 1.5% \* (300,000+275,000+260,000)/3 \* 29 \* (1-.04\*3) = \$106,546 per annum or \$8,878.83 per month

LRB payable in JS100% before ITA maximum = 8,873.83 \* Life Only Factor / JS100% Factor

= 8,873.83 \* 15.170 / 17.851

= \$7,541.09

Total Points = 59 + 29 = 88 points

ITA Reduction = 0, member is unreduced as he has attained 80 points

Maximum ITA LRB = \$3,130.22 \* 29 = \$90,776.38 or \$7,564.70 per month

Maximum Form of Pension payable under ITA is JS66.67% guaranteed 5 years

Maximum Value of Pension under ITA = ITA Max \* Maximum Form of Pension = \$3,130.22 \* 29 \* 16.981 = \$1,541,473.

ITA Max pension payable under JS100% = Maximum Value Pension Payable under ITA/JS100% Factor = \$1,541,473.71/17.851 = \$86,352.23 per annum or \$7,196.02 per month

LRB payable to member B is \$7,196.02 per month

Bridge Benefit:

Plan Bridge Payable = 0.5% \* FAE3 \* Credited Service = 0.50% \* 278,333.33 \* 29 = \$40,358.33 per annum or \$3,363.19 per month

ITA maximum Bridge ERF = .25% per month from age 60 \* min(1,credited service/10)

= (1 - 0.25% \* 12 \* (60-59))

= 0.97

ITA bridge Maximum = (CPP + OAS) \* 12 \* ITA ERF = (1,175.83 + 613.53) \* 12 \* 0.97

= \$20,828.15 per annum or \$1,735.68 per month

Combined Maximum = ITA max \* credited service + 25% \* YMPE3 \* (credited service/35)

= 3,130.22 \* 29 + .25 \* 57,300 \* (29/35)

= 102,645.67 per annum or \$8,553.81 per month

Bridge Payable = min(plan bridge payable, ITA Bridge Maximum, Bridge from Combined ITA maximum)

= min(40,358.33, 20,828.15, \$102,645.67 – \$86,352.23)

= \$16,293.44 or \$1,357.79 per month

### Examiner Report

The new wrinkle to this question compared to part (a) is that Member B elected a Joint and Survivor 100% form of payment. Most candidates were able to perform similar calculations as they did in part (a), but some did not mention that the ITA maximum pension limits are based on Joint & Survivor 66.67% Guaranteed 5 Years form of payment and did not perform the required calculations/ adjustments to the resulting maximum pensions payable. However, that was the minority of candidates and overall this question was also done very well.
