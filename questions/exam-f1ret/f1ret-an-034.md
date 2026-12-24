---
id: "f1ret-an-034"
exam: "Exam F1RET"
topic: "Asset Valuation Method"
learning_objective: "Pension legislation"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Asset+Valuation+Method
  - Concepts/Solvency+Valuation
  - Concepts/Plan+Termination
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:528c0cb05ec0f43a30897891b967f3a48847c81b8de234064a38db22d71b4b59
  sources:
    - "Justice Canada, Pension Benefits Standards Regulations, 1985 (SOR/87-19), ss. 2 and 9, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-034.md
---

A federally regulated defined benefit plan has solvency liabilities of \$250 million at December 31, 2026. Its solvency ratios, already adjusted as the regulations require, are:

| Valuation date | Solvency ratio |
|:--|--:|
| December 31, 2024 | 84% |
| December 31, 2025 | 90% |
| December 31, 2026 | 93% |

Going-concern special payments of \$1.4 million are due in 2027.

## Part a (3 points)

Calculate the solvency special payment for 2027, in millions of dollars to one decimal place.

### Answer

4.1

### Explanation

- The average solvency ratio is ${}(84\% + 90\% + 93\%)/3 = 89\%$.
- The adjusted solvency assets are ${}0.89 \times 250 = 222.5$, so the solvency deficiency is ${}250 - 222.5 = 27.5$.
- A fifth of the deficiency is 5.5. The going-concern payments already cover 1.4 of it.
- The solvency special payment is ${}5.5 - 1.4 = 4.1$, or \$4.1 million.

## Part b (2 points)

Calculate the payment if the regulations used the current ratio alone, and explain why the averaged figure is higher.

### Explanation

**Sample answer**

- The deficiency would be ${}0.07 \times 250 = 17.5$, and the payment ${}17.5/5 - 1.4 = \$2.1$ million.
- The ratio has been rising. Averaging still counts the weak years of 2024 and 2025, so contributions fall more slowly than the deficit. In a falling market the average would work the other way and hold contributions down.

## Part c (2 points)

The employer decides to terminate the plan at the end of 2026. Which ratio tells members what the fund can pay, and why?

### Explanation

**Sample answer**

- The current ratio of 93%. On termination, benefits are settled with the assets the fund has at that date, at market value and after expenses.
- The 89% average exists only to smooth contributions. No assets correspond to it.

Source: [Pension Benefits Standards Regulations, 1985](https://laws-lois.justice.gc.ca/eng/regulations/SOR-87-19/), sections 2 and 9.
