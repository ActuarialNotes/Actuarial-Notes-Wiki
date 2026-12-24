---
id: "f1ret-an-140"
exam: "Exam F1RET"
topic: "Plan Design"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Plan+Design
  - Concepts/Tax+Treatment+of+Retirement+Plans
  - Concepts/Permissible+Benefit
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:a4a073154bc5466b21e8b0bf4156c4c2b16c8498a7a9e400af490ffe7bbfb9fe
  sources:
    - "Justice Canada, Income Tax Regulations, 8502-8504, 8301(6), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "Justice Canada, Income Tax Act, 147.1(8)-(9), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-140.md
---

A technology company is drafting a contributory defined benefit plan for 350 employees and sends you this outline:

| Feature | Proposed term |
| :--- | :--- |
| Lifetime pension | 2.25% of best average earnings for each year of service |
| Member contributions | 9.5% of pay |
| Early retirement | From 55, with an unreduced pension at age plus service of 75 |
| Bridge | \$20,000 a year to 65, for members with at least 10 years of service who retire at 60 or later |
| Normal form | Life with a 5-year guarantee and a 60% survivor pension, member's pension unreduced |
| Indexing | 3% a year from retirement |

The members aren't in a public safety occupation. In the year the plan starts, the maximum Canada Pension Plan and Old Age Security pensions total \$26,000.

## Part a (4 points)

Assess each feature against the income tax rules, and give a compliant version of each one that fails.

### Explanation

**Sample answer**

- **Lifetime pension: fails.** Accrual can't be more than 2% of pay a year. Use 2% or less, with the pension also capped at the defined benefit limit.
- **Member contributions: fail.** A member's yearly contributions can't be more than the lesser of 9% of pay and \$1,000 plus 70% of the pension credit, unless the Minister waives the condition. Use 9% or less, with a cap at the second limit.
- **Early retirement: fails.** Outside public safety occupations, the pension must be reduced by at least 0.25% a month before the earliest of 60, 30 years of service and 80 points. Use 80 points, or apply the reduction.
- **Bridge: complies on its own.** It ends at 65, is below \$26,000, and isn't paid before 60 or with less than 10 years of service, so no reduction applies. The lifetime pension and bridge must still pass the combined limit.
- **Normal form: complies.** The survivor pension is under ${}66\frac{2}{3}\%$, and the guarantee is no longer than 5 years.
- **Indexing: complies.** A fixed rate of up to 4% a year is allowed.

## Part b (2 points)

The company says it wants to give its senior staff the 2.25% formula anyway. Recommend how to do this, and explain the difference in tax treatment.

### Explanation

**Sample answer**

Keep the registered plan at 2% with the tax limits, and pay the rest from a supplemental plan. It would cover the extra 0.25% of pay and any pension above the defined benefit limit.

The registered part gets full tax deferral. The employer deducts contributions, the fund's income isn't taxed, and members are taxed on the pension. The supplemental part doesn't:

- If it is unfunded, the employer deducts benefits only when they are paid, and members have only the company's promise.
- If it is funded through a retirement compensation arrangement, contributions are deductible, but half of each contribution and of the income goes to a refundable tax that earns no interest.

A registered plan's limits exist because of the tax the government gives up, so there is no way to get the same treatment for the excess.

Source: [Income Tax Regulations](https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/), subsections 8503(2), 8503(3), 8503(4) and 8504(1); [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), sections 207.5 to 207.7.
