---
id: "f2gb-an-020"
exam: "Exam F2GB"
topic: "Expenses"
learning_objective: "Experience studies and predictive modelling"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Expenses
  - Concepts/Rating+Variable
  - Concepts/Group+Health+Insurance
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:ee071180182c881c24b1ace8127657a514c14f575a5c4876ab44fe3180cf839d
  sources:
    - "Werner & Modlin, Basic Ratemaking, chapters 7 and 8, fixed and variable expenses in a premium, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-020.md
---

An insurer prices small and mid-sized group drug plans. Expected claims are \$1,150 an employee a year, from 12 claims each. Its expense study gives:

| Expense | Amount |
| :--- | ---: |
| For each policy, a year | \$2,400 |
| For each employee, a year | \$36 |
| For each claim | \$2.50 |
| Commissions, premium tax, and margin | 11% of premium |

## Part a (4 points)

Calculate the yearly premium per employee for a group of 12, a group of 40 and a group of 900.

### Explanation

For $N$ employees, the premium is

$$\frac{1{,}150N + 2{,}400 + 36N + 12(2.50)N}{1 - 0.11}$$

| Employees | Total premium | Per employee |
| ---: | ---: | ---: |
| 12 | \$19,092 | \$1,591.01 |
| 40 | \$57,348 | \$1,433.71 |
| 900 | \$1,232,360 | \$1,369.29 |

## Part b (3 points)

The insurer now charges every group its claims divided by 0.80. Compare this with part a, and explain what is likely to happen to the block over time.

### Explanation

- The present rate is ${}1{,}150/0.80 = \$1{,}437.50$ an employee for every group.
- The group of 12 pays about \$154 too little, the group of 40 is close to right, and the group of 900 pays about \$68 too much.
- Competitors that charge by size will offer the large groups less, so those groups leave. The smallest groups stay and new ones join, because the price is below their cost.
- The average cost per employee rises, and the same 20% load no longer covers expenses.

## Part c (2 points)

Explain how the expense model should change for long-term disability (LTD) insurance.

### Explanation

Points to make:

- LTD has few claims, and each one needs medical review, rehabilitation and case management for years. The main driver is the number of open claims, and not the number of payments.
- The cost of settling a new claim is large, so it needs its own term.
- The part of the expenses that will be spent on claims after the year ends belongs in this year's premium, through the claim liability.

Source: Actuarial Notes, *Expenses*. The figures are invented for the question.
