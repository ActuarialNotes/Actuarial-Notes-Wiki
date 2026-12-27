---
id: "gi302-gifreu-2021s-q12"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Annual Statement Schedules"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Annual+Statement+Schedules
  - Concepts/Insurance+Expense+Exhibit
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cdce78895af92f1acac18a8a54d40769d424656f8c90728c7bfcc8ae12c27d7e
  sources:
    - "Exam GI 302 curated past exam questions, p. 38, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 58-60, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S21 Q12, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2021s-q12.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/gifreu.pdf)

You are given the following information for R-Dan's homeowners (HO) line of business that was used in the completion of the 2018 Insurance Expense Exhibit (IEE):

| Annual Statement Item (amounts in millions) | 2017 | 2018 |
|---|---|---|
| Net unpaid losses | 24.9 | 29.3 |
| Net unpaid loss adjustment expenses for Defense and Cost Containment (DCC) | 1.4 | 1.6 |
| Net unpaid loss adjustment expenses for Adjusting and Other (AO) | 4.7 | 5.2 |
| Net unearned premium reserve | 81.8 | 98.7 |
| Net premiums written | 149.6 | 184.1 |
| Net premiums earned | 131.9 | 167.2 |
| Agents' balances | 14.7 | 16.7 |

You have been informed that R-Dan's policyholders' surplus (PHS) for 2018 was overstated in its statutory Annual Statement by \$20 million. This overstatement was due to amounts owed to others that were not recorded but should have been recorded in aggregate write-in for liabilities.

Determine the following items for R-Dan's 2018 IEE using the corrected amount for the 2018 PHS:

(i) (1 point) Prepaid expense ratio for HO

(ii) (2 points) Investment gain ratio

(iii) (2 points) Investment gain on funds attributable to insurance transactions for HO

### Explanation

(i) Prepaid expense ratio for HO

This is not affected by the reporting error regarding PHS.

$\mathrm{PPE}_{\mathrm{HO}}$ = Prepaid expenses for HO / WP for HO

Prepaid expenses = Commission and brokerage expenses incurred

\+ Taxes, licenses and fees incurred

\+ Other acquisition, field supervision and collection expenses incurred

\+ One-half of general expenses incurred.

These amounts are in IEE Part II columns 23, 25, 27 and 29, row 4 for HO

$\mathrm{PPE}_{\mathrm{HO}}$ = (3.7 +4.6 + 10.6 + (10.2 / 2)) / 184.1 = 13.0%

(ii) Investment gain ratio.

This is directly affected by the reporting error regarding PHS.

IGR = IG / Investable assets

IG = AS page 4 lines 9 and 10 for current year including capital gains tax

= 31.9 + 1.1 + 0.6 = 33.6

Investable assets = Mean LR + Mean UPR – Mean AB + Mean PHS

Mean LR = Mean of AS page 3 lines 1 and 2 = (289.5 + 248.9) / 2 = 269.2

Mean UPR = Mean of AS page 3 line 9 = (208.8 + 179.6) / 2 = 194.2

Mean AB = Mean of AS page 2 lines 15.1 and 15.2 = (54.7 + 48) / 2 = 51.35

Mean PHS = Mean of AS page 3 line 37 where current year is reduced by 20M

= ((209.4 – 20) + 209.1) / 2 = 199.25

IGR = 33.6 / (269.2 + 194.2 – 51.35 + 199.25) = 5.5%

(iii) Investment gain on funds attributable to insurance transactions for HO

This is indirectly affected by the reporting error regarding PHS as it uses the IGR which was directly affected.

$\mathrm{IG(IT)}_{\mathrm{HO}}$ = IGR × [Mean $\mathrm{LR}_{\mathrm{HO}}$ + Mean $\mathrm{UPR}_{\mathrm{HO}}$ × (1 – $\mathrm{PPE}_{\mathrm{HO}}$) – Mean $\mathrm{AB}_{\mathrm{HO}}$]

Mean $\mathrm{LR}_{\mathrm{HO}}$ = ((29.3 + 1.6 + 5.2) + (24.9 + 1.4 + 4.7)) / 2 = 33.55

Mean $\mathrm{UPR}_{\mathrm{HO}}$ = (98.7 + 81.8) / 2 = 90.25

Mean $\mathrm{AB}_{\mathrm{HO}}$ = (16.7 + 14.7) / 2 = 15.7

$\mathrm{IG(IT)}_{\mathrm{HO}}$ = .055 × [33.55 + 90.25 × (1 – 0.13) – 15.7] = 5.3

### Examiner Report

This question tests a candidate's knowledge of the IEE. This question uses information from the GI FREU Case Study.

This question required the candidate to use Excel. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use in their solution. The model solution for this question in this document does not represent the actual model solution. It is for explanatory purposes only. Refer to the Excel solution file for an example of a full credit solution in Excel.

Amounts in the solution are in millions (M).

The following abbreviations are used in this solution:

PPE = Prepaid expense ratio,

IG = Net investment gain, IGR = IG ratio,

AS = Annual Statement, HO = Homeowners,

IT = Insurance transactions,

WP = net written premium, UPR = Net unearned premium reserves,

LR = Net loss and loss adjustment expense reserves,

AB = Net agents balances,

Mean = Average of current and prior year amounts
