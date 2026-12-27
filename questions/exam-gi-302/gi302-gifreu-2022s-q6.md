---
id: "gi302-gifreu-2022s-q6"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Insurance Income Tax"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Insurance+Income+Tax
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:12b68cad492b070a4f326ff602144438338df10e2d2539bb124778de4b94eac7
  sources:
    - "Exam GI 302 curated past exam questions, p. 54, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 79-80, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S22 Q06, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2022s-q6.md
---

You are working on the U.S. federal tax calculations for a U.S. general insurer and are given the following information:

| Investment Income Amounts (in \$ millions) | 2021 |
|---|---|
| Taxable interest income | 5.65 |
| Interest income from tax-exempt municipal bonds | 6.50 |
| Dividends received | 1.96 |
| Realized capital gains | 2.50 |

The company has no affiliates.

## Part a (1 point)

Demonstrate that the company's taxable investment income for 2021 is \$11 million.

### Explanation

Taxable investment income is the sum of

- taxable interest income = 5.65
- realized capital gains = 2.5
- taxable portion of dividends received = 50% × 1.96 = 0.98
- prorated portion of tax-exempt interest income = 25% × 6.5 = 1.625
- prorated portion DRD = 25% × (1.96 – 0.98) = 0.245

Taxable investment income = 5.65 + 2.5 + 0.98 + 1.625 + 0.245 = 11

### Examiner Report

This question tested a candidate's knowledge of insurance company taxation. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

All amounts shown are in millions. The following acronyms are used in the solution: EP

= Earned Premium, WP = Written premium, UPR = Unearned Premium Reserve,

L&LAE = Loss and Loss Adjustment Expenses, UW = Underwriting, Δ = change in,

DRD = dividends received reduction

## Part b (3 points)

You are given the following additional information for the company:

| Amounts (in \$ millions) | 2021 | 2020 |
|---|---|---|
| Net unearned premium reserve as at year-end | 35 | 25 |
| Undiscounted net loss and LAE reserves as at year-end | 91 | 75 |
| Tax-basis discounted net loss and LAE reserves as at year-end | 77 | 67 |
| Net written premium | 60 | 40 |
| Net loss and LAE paid | 36 | 28 |
| Tax-deductible other expenses | 21 | 13 |
| Taxable investment income | 11 | 8 |

Calculate the company's 2021 taxable income using each of the following methods:

(i) Indirect method

(ii) Direct method

### Explanation

(i) Indirect method

Taxable income = Taxable UW income + Taxable investment income

Taxable UW income

= Statutory UW income + Revenue offset + Δ Reserve discount

Statutory UW income = EP – incurred L&LAE – expenses

= (WP – Δ UPR) – (paid L&LAE + Δ undiscounted reserves) – Tax-deductible other expenses

= (60 – (35 – 25)) – (36 + (91 – 75)) – 21 = –23

Revenue offset = 20% × Δ UPR = 0.2 × (35 – 25) = 2

Δ Reserve discount = (91 – 77) – (75 – 67) = 6

Taxable income = ((–23) + 2 + 6) + 11 = –4

(ii) Direct method

Taxable income = tax basis EP – tax-basis incurred L&LAE – Tax-deductible other expenses + taxable investment income

Tax basis EP = WP – 80% of Δ UEPR = 60 – (0.8 × (35 – 25)) =52

Tax basis incurred losses = paid L&LAE + Δ discounted reserves

= 36 + (77 – 67) = 46

Tax-deductible other expenses = 21

Taxable income = 52 – 46 – 21 + 11 = -4
