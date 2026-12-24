---
id: "gi302-gifreu-2021f-q9"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Insurance Income Tax"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Insurance+Income+Tax
  - Concepts/Annual+Statement+Schedules
  - Concepts/Schedule+P
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a6e02c3e77e9f80ddd5d0205163488b7566d2c1537f543adb34d5248c5739801
  sources:
    - "Exam GI 302 curated past exam questions, p. 44, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 64-65, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab F21 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2021f-q9.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2021/fall/case-study/gifreu-case-study.pdf)

You are given the following simplified assumptions applying to tax year 2020 Private Passenger Auto Liability/Medical (PPA):

| IRS tax basis loss and LAE reserve discount factors | Unpaid | Salvage and Subrogation |
|---|---|---|
| Accident years 2019 and prior | 0.965 | 0.970 |
| Accident year 2020 | 0.960 | 0.975 |

## Part a (1.5 points)

Calculate R-Dan's 2020 tax basis loss and LAE reserves for PPA.

### Explanation

Start with Schedule Part 1B by line, column 24 for the unpaid amount. Add back in salvage and subrogation (S&S) anticipated from column 23. No adjustment for discounting is required because R-Dan does not discount its reserves. Apply the appropriate IRS factors by accident year to the unpaid (after S&S added back in ) and to column 23 S&S separately. Add the amounts together to get the total.

| Amounts in 000 Acc. Year | Net Unpaid Total A | S&S. B | IRS Factor Unpaid C | IRS Factor S&S D | Tax basis loss reserves E = (A+B)×C-B×D |
|---|---|---|---|---|---|
| 2019 & prior | 111,400 | 4,500 | 0.965 | 0.970 | 107,479 |
| 2020 | 136,900 | 6,000 | 0.96 | 0.975 | 131,334 |
| Total | 248,300 | 10,500 | | | 238,813 |

### Examiner Report

This question tests a candidate's knowledge of tax-basis accounting for reserves and underwriting income.

This question uses information from the GI FREU Case Study. It required the candidate to respond in Excel. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use in their solution. An example of a full credit solution for this part is in the Excel solutions spreadsheet. The model solution in this file is for explanatory purposes only.

## Part b (2.5 points)

R-Dan's tax basis loss and LAE reserves for all lines of business combined are:

- \$306.9 million for year-end 2020, and
- \$261.0 million for year-end 2019.

Calculate R-Dan's 2020 tax basis underwriting income.

### Explanation

Tax basis premium revenue

= statutory EP [AS page 4, row 1, col 1]

\+ 20% of the change in the UPR [AS page 3, row 9, col 1 minus col 2]

= 578,500 + 0.2 × (208,800 – 179,600) = 584,340

Tax basis incurred losses

= CY 2018 paid losses + change in tax basis loss reserves

CY 2018 paid losses {can also take this amount directly from UWIE }

= CY 2018 Incurred [AS page 4, rows 2 and 3 for col 1]

\+ Unpaid L&LAE YE 2017 [AS page 3, rows 1 and 3 for col 2]

– Unpaid L&LAE YE 2018 [AS page 3, rows 1 and 3 for col 1]

= (482,100 + 70,700) + (203,200 + 45,700) – (238,800 + 50,700) = 512,200

Tax basis incurred losses

= 512,200 + (306,900 – 261,000) = 558,100

Other underwriting expenses incurred = 98,200 [AS Page 4, row 4, col 1]

Tax basis underwriting income = 584,340 – 558,100 – 98,200 = – 71,960

### Examiner Report

EP = Earned Premium, UPR = Unearned Premium Reserve, CY = Calendar Year, AS = Annual Statement, L&LAE = Losses and Loss Adjustment Expenses
