---
id: "f3gb-an-026"
exam: "Exam F3GB"
topic: "Life Insurance Company Taxation"
learning_objective: "Insurance company financial reporting"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Life+Insurance+Company+Taxation
  - Concepts/Refund+Accounting
answer: "1,480"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:109369e7436443b95cdda6987f8a5c41355bcbe7a21d0b5b1290678f0fb52f4e
  sources:
    - "Justice Canada, Income Tax Act, subsection 140(1), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-026.md
---

A Canadian insurer is working out this year's taxable income from its group health business, in \$000:

| Item | Amount |
| :--- | ---: |
| Premiums | 14,000 |
| Investment income | 900 |
| Claims paid | 10,600 |
| Expenses, including premium tax | 1,750 |
| Increase in tax reserves for unpaid claims | 620 |
| Experience refunds credited to policyholders for the year | 540 |

Of the refunds, 450 will be paid within three months of the year end. The other 90 is held under a condition that won't be settled for two years.

Calculate taxable income, in \$000.

## Explanation

- Income is ${}14{,}000 + 900 = 14{,}900$.
- The refund of 450 is deductible, because it is paid within 12 months after the year end. The 90 is neither paid nor credited without condition in that time, so it isn't deductible yet.
- Deductions are ${}10{,}600 + 1{,}750 + 620 + 450 = 13{,}420$.

$$
14{,}900 - 13{,}420 = 1{,}480
$$

Taxable income is **\$1,480 thousand**.

**Common wrong entries**

- **1,390** deducts all the refunds credited.
- **1,930** deducts none of them.
- **2,100** leaves out the increase in tax reserves. Claims incurred and not yet paid are deductible through those reserves.

Source: [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), subsection 140(1). Tax reserves are taken as given. The figures are the solution's own.
