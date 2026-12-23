---
id: "ret101-retdac-2021f-q4"
exam: "Exam RET-101"
originally_exam: "Exam RETDAC"
topic: "Defined Contribution Plan"
learning_objective: "Benefit Plan Design Recommendation"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Defined+Contribution+Plan
  - Concepts/Plan+Design
  - Concepts/Commuted+Value
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3c1ef2d2bb691984f54de798a3e79bd2522d94c3dfc404f31a1ec698046935ef
  sources:
    - "Exam RET 101 curated past exam questions, pp. 50-52, sha256:e35c9921930cc6aea8a793aec10ec74420f6798371a7971b5f0a5732264d7ed5 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-101-questions.pdf"
    - "Exam RET 101 curated past exam solutions, pp. 124-127, sha256:065244d9931f92b2dc85abcee42ac152ea0a9bfda478be480e5ce8f6f4191511 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-solutions.pdf"
    - "Exam RET 101 curated past exam workbook, sha256:cab59a51516b632e564be849efcc5faeafaa471583d8ac6a2bcde37ade801716 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-101-excel.xlsx"
    - "SOA RET 101 syllabus, 2026-2027, sha256:d33bc465548ca0595f8f716f3bcd30ef23c54843c4ed46a6d01ba46c67d10bc6 — https://www.soa.org/globalassets/assets/files/edu/2026/ret-101/2026-2027-ret-101-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-101/ret101-retdac-2021f-q4.md
---

Company ABC wants to close and freeze their defined benefit (DB) plan. They want to replace future DB plan accruals with a new defined contribution (DC) plan. Company ABC has stated the following goals for the new DC plan:

- Provide the same lump sum value at retirement that the DB plan would provide if it was not frozen
- Provide the same DC contribution for all employees equal to a flat percent of pay over an employee's career
- Does not increase the accounting cost of annual accruals of the DB plan, as a percentage of base pay

You are given the following information:

| | |
|---|---|
| Defined Benefit Plan formula | 2% of final year base pay for each year of service |
| Early Retirement | Reduced 3% per year for retirement before age 65 |
| Number of active plan participants | 100 |
| Average participant age | 50 |
| Average participant service | 15 |
| Average participant base pay | \$100,000 |

Company ABC has instructed you to use following assumptions for this analysis:

- All employees retire at age 60
- Future salary increases: 0%
- Return on assets for future DC contributions: 6%
- No pre-retirement decrements
- Form of payment is 100% lump sum at retirement
- Lump sum conversion factor at age 60: 15
- Discount rate: 3.0%
- Contributions are made at the beginning of year

*Part (a) is no longer on this exam and left out.*

## Part b (4 points)

Calculate the flat DC contribution as a percentage of base pay for the average participant necessary to restore the lump sum value lost due to the DB plan freeze.

Show all your work.

### Explanation

From the SOA's solutions workbook, tab *DAC-Fall21-Q4Ans*:

Assumed Retirement Age is 60

Accrued Benefit At Age 60 (Payable at 65) = 2% \* base pay \* (1 + salary scale) ^ (Retirement Age - Current Age) \* (Service at Retirement) = 50,000

Lump Sum Benefit Payable at Retirement for Average Participant = Accrued Benefit Payable at Normal Retirement Age \* (1 - Early Retirement factor \* (Normal Retirement Age - Actual Retirement Age)) \* Lump Sum Conversion Factor At Actual Retirement Age

Lump Sum Benefit Payable at Retirement (Age 60) for Average Participant = 637,500

Assume DB Plan is Frozen at Age 50 - Have 10 years of DC Accruals to make up lost value of Lump Sum

**Lump Sum Value Payable at Retirement under Plan Freeze:**

Accrued Benefit At Age 50 (Payable at 65) = 2% \* base pay \* (Current Service) = 30,000

Lump Sum Benefit Payable at Retirement (Age 60) for Average Participant Assuming Plan Freeze at Age 50 = 382,500

Lost Lump Sum Value due to Plan Freeze (Payable at Age 60) = Lump Sum Value ongoing DB Plan - Lump Sum Value of Frozen Plan = 255,000

New DC Plan needs to Accumulate \$255,000 by Age 60 to make participants whole

DC Plan contributions made at Beginning of Year and Earn 6% interest

| Age | Base Pay | DC Contributions | Accumulation with Interest to Retirement (Age 60) | Accumulated Value of Contribution |
|---|---|---|---|---|
| 50 | 100,000 | 18,251 | 1.79 | 32,685 |
| 51 | 100,000 | 18,251 | 1.69 | 30,835 |
| 52 | 100,000 | 18,251 | 1.59 | 29,090 |
| 53 | 100,000 | 18,251 | 1.50 | 27,443 |
| 54 | 100,000 | 18,251 | 1.42 | 25,890 |
| 55 | 100,000 | 18,251 | 1.34 | 24,424 |
| 56 | 100,000 | 18,251 | 1.26 | 23,042 |
| 57 | 100,000 | 18,251 | 1.19 | 21,738 |
| 58 | 100,000 | 18,251 | 1.12 | 20,507 |
| 59 | 100,000 | 18,251 | 1.06 | 19,346 |

Lump Sum Value of DC Plan at Age 60: 255,000 (can use goal seek on the required DC contribution)

The Required level DC Contribution Per Year to Make Participants Whole in the DB Plan is **18.25%** Per Year.

### Examiner Report

Part a and b were numerical questions and both were answered well, with many candidates receiving full credit for these parts. Candidates did okay on part c which tested their comprehension and application of the material.

The question tested the viability of converting a DB plan into a DC plan and maintaining plan sponsors' objectives.

See above

## Part c (6 points)

Company ABC wants to implement the DC plan and provide all employees the same DC contribution percentage using the methodology described in part (b) above.

Critique the appropriateness of this suggested design based on the stated goals of Company ABC.

### Explanation

**Critique of Using Stated Assumptions from (b) to Define Everyone's Rate**

- Determining the contribution % using average age, service and pay will not produce an appropriate DC replacement for every employee
- Generally, using plan average age, service and pay will produce too high a DC % for younger employees/new hires to replace future value of lost DB plan
- Using plan averages will produce too low a result for older employees to replace future value of lost DB plan
- Using 0% pay increase assumption is not reasonable
- Using the same average retirement age with no decrements may be appropriate for this type of analysis since a DC contribution target % must be pegged to a single age
- Using a date earlier than the normal retirement age (65) will build in the value of the retirement subsidy into the DC plan. Is this intended?

**Critique of Appropriateness of Design of plan to Meet Sponsor's Stated Goals**

- Future hires will determine long term cost profile of plan as current participants with the frozen DB benefit retire
- New hires receiving the high DC % contribution will be provided a higher benefit at retirement than the DB plan would have provided
- May exceed legislated DC limits for some participants
- The 3 goals stated by the company are not able to all be satisfied at the same time for a going concern company
- Goal a) and c) are possible to achieve together, but would need to provide a different DC % for each employee and it would need to change every year, which violates goal b)
- Goal b) and c) are possible to achieve together, but this will not produce the same DB plan value for all employees
- Goal a) and b) cannot be achieved together
- DC plan will have a larger P&L cost of annual accruals vs. that of the DB plan since the goal is to give all employees the same DC % AND replace DB lost value -> does not immediately meet plan sponsor goal
- This is because the DC plan does not build in decrements or discounting to determine the annual contribution provided; whereas, the DB plan cost does
- However, moving to DC plan will remove future volatility in Balance Sheet since shifting risks to employees (i.e. interest rate, return on assets etc.)
- The DB service cost will increase over a person's career in a final average pay plan due to shortening of discount period and be volatile due to different than expected salary increases and changing interest rates
- The DC contribution will increase due to salary increases but be more stable since not dependent on interest rates or past service impacts

### Examiner Report

See above
