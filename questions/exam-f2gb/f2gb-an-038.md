---
id: "f2gb-an-038"
exam: "Exam F2GB"
topic: "Corporate Taxation"
learning_objective: "Insurance company taxation"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Corporate+Taxation
  - Concepts/Life+Insurance+Company+Taxation
  - Concepts/Tax+Reserve
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f8ff2ac40c775dd20508d950c0416f86fc5e05e8cec7b058decc8f8543060ad
  sources:
    - "Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-038.md
---

The group division of a Canadian life insurer reports these amounts for the year, in \$ thousands. It pays a small investment income tax on refund reserves held for group life contracts. All the liabilities below are for group health, dental and disability contracts, whose rates the insurer can change each year.

| Item | Amount |
| :--- | ---: |
| Premiums | 24,000 |
| Investment income | 1,300 |
| Claims paid | 18,500 |
| Expenses, including premium tax | 3,400 |
| Investment income tax (Part XII.3) | 40 |
| Experience rating refunds recorded | 900 |

| Liability | Start of year | End of year |
| :--- | ---: | ---: |
| For remaining coverage | 500 | 600 |
| For incurred claims | 9,000 | 10,000 |

Of the refunds, 700 was paid within 12 months after the year end. The other 200 is held under conditions that the policyholders have not met. Ignore reinsurance.

## Part a (3 points)

Calculate the maximum tax reserve at the start and at the end of the year, and the deduction for the increase, in \$ thousands.

### Explanation

The maximum is the liability for remaining coverage plus 95% of the liability for incurred claims:

- Start: ${}500 + 0.95 \times 9{,}000 = 9{,}050$
- End: ${}600 + 0.95 \times 10{,}000 = 10{,}100$
- Increase: ${}1{,}050$

In law, last year's reserve is added to income and this year's is deducted, which has the same effect.

## Part b (4 points)

Calculate taxable income and the income tax at 26.5%, in \$ thousands.

### Explanation

- Income is ${}24{,}000 + 1{,}300 = 25{,}300$.
- Deductions are ${}18{,}500 + 3{,}400 + 40 + 1{,}050 + 700 = 23{,}690$. The investment income tax is deductible, and so is the part of the refunds paid within 12 months.
- Taxable income is ${}1{,}610$, and the tax is ${}0.265 \times 1{,}610 = 427$.

## Part c (2 points)

Profit before income tax in the financial statements was 1,360. Reconcile it with taxable income.

### Explanation

| | \$ thousands |
| :--- | ---: |
| Profit before income tax | 1,360 |
| Increase in liabilities (1,100) above the increase in tax reserves (1,050) | 50 |
| Refunds not yet deductible | 200 |
| Taxable income | 1,610 |

## Part d (2 points)

The chief actuary says that both differences are "only a matter of timing". Explain whether that is right, and why the insurer still cares.

### Explanation

Points to make:

- It is right. The 5% of incurred claims not reserved for tax is deducted when those claims are paid, and the refunds when they are paid or credited without conditions.
- The tax is paid earlier, so the insurer loses the interest on it. For a growing block, the gap is renewed each year and never closes.
- Timing also matters if the tax rate changes before the deduction is taken.

Source: *Income Tax Act* ([Justice Canada](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-211.1.html)), subsection 138(3) and section 140; *Income Tax Regulations*, section 1400. The figures and the 26.5% rate, which is Ontario's combined rate for an ordinary company, are illustrative.
