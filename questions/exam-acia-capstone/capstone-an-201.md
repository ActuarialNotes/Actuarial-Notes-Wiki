---
id: "capstone-an-201"
exam: "Exam ACIA-CAPSTONE"
topic: "Personal Income Tax"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Personal+Income+Tax
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:f91a91b6273792930ababb50d8e9cb2817a129afe17712d0d8ac5eb46eb4f253
  sources:
    - "Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html"
    - "Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-201.md
---

A Canadian employee has taxable income of \$140,000 for 2026. The only federal credit claimed is for the basic personal amount of \$16,452, at 14%. The federal brackets are:

| Taxable income | Rate |
| :--- | ---: |
| First \$58,523 | 14% |
| \$58,523 to \$117,045 | 20.5% |
| \$117,045 to \$181,440 | 26% |

## Part a (3 points)

Calculate the federal income tax and the average federal rate. Give the tax to the nearest dollar.

### Answer

23,855

### Explanation

| Bracket | Tax |
| :--- | ---: |
| 0.14 × 58,523 | \$8,193 |
| 0.205 × 58,522 | \$11,997 |
| 0.26 × 22,955 | \$5,968 |
| Credit: 0.14 × 16,452 | -\$2,303 |
| **Total** | **\$23,855** |

The average rate is 23,855 ÷ 140,000 = 17.0%.

## Part b (1 point)

Calculate the federal tax saved by a \$10,000 contribution to a registered retirement savings plan, in dollars.

### Answer

2,600

### Explanation

The contribution is a deduction. Taxable income falls from \$140,000 to \$130,000, which is all in the 26% bracket, so the saving is 0.26 × 10,000 = \$2,600.

## Part c (2 points)

A colleague with taxable income of \$50,000 makes the same contribution. Explain why the colleague saves less, and why a non-refundable credit would treat the two of them alike.

### Explanation

The colleague's last \$10,000 of income is taxed at 14%, so the deduction saves \$1,400. A deduction is worth the marginal rate, which is higher for the higher income.

A non-refundable credit is multiplied by one fixed rate, 14% for most federal credits in 2026. A credit amount of \$10,000 would save each of them \$1,400, as long as each has at least that much tax to pay.

Source: Canada Revenue Agency, [*Current income tax rates*](https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html), 2026; Canada Revenue Agency, [*Payroll Deductions Formulas* (T4127)](https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html), 122nd edition, for the basic personal amount; Actuarial Notes, *Personal Income Tax*. The person is invented.
