---
id: "gi302-gifreu-2020f-q10"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Risk-Based+Capital
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9e5e47eb2d8ecb5cf8bfbbb962e241117cc21d35f9c460fa4734fe213da569ed
  sources:
    - "Exam GI 302 curated past exam questions, p. 25, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 38-39, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab F20 Q10, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2020f-q10.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2020/fall/intro-study-notes/fall-2020-exam-gifreu-case-study.pdf)

You are given the following information for R-Dan's NAIC RBC calculation as of December 31, 2018:

| Risk Charge category | Calculated Risk Charge (in thousands) |
|---|---|
| $R_{0}$ charge | 60 |
| $R_{2}$ charge | 5,280 |
| $R_{4}$ charge (before conditional adjustment) | 34,650 |
| $R_{5}$ charge | 53,110 |
| $R_{\mathrm{CAT}}$ charge | 20,100 |

| Bond Categories | Calculated Risk Charge (in thousands) |
|---|---|
| Federal government issued bonds | 0 |
| Class 1 bonds, issued by a U.S. government agency (USGA) | 40 |
| Class 1 bonds, not issued by a USGA | 500 |
| Class 2 bonds | 1,040 |
| Class 3 bonds | 730 |
| Class 4 bonds | 1,100 |
| Class 5 bonds | 1,220 |
| Class 6 bonds | 1,830 |

- The asset concentration charge for fixed-income securities is calculated as 650,000.

Calculate the following for R-Dan's 2018 NAIC RBC:

(i) $R_{1}$

(ii) $R_{3}$ after conditional adjustment [modify to add in required information for revised calculations-OK]

(iii) RBC Ratio

### Explanation

(i) $R_{1}$ = Fixed income risk charge

= (Bond charges for bonds not issued by USGA × bond size adjustment factor)

\+ Bond charges from USGA bonds

\+ (Cash & other short-term investments × 0.3%)

\+ (Mortgage/collateral loans × 5%)

\+ (Investments in non-insurance subsidiaries × 22.5%)

\+ Asset concentration charge for fixed-income securities

- Bond charges (bonds exc. USGA) = 500 + 1,040 + 730 + 1,100 + 1,220 + 1,830 = 6,420
- Bond size adjustment factor = 2.5 for the first 50, 1.3 for the next 50, 1 for the next 900 where the counts exclude USGA bonds.
- 380 bonds in total, but 35 are from USGA. Therefore, the count is 345 ( 380 – 35)
- Bond size adjustment factor = ((2.5 × 50) + (1.3 × 50) + (1 × 245)) / 345 = 1.261
- Asset Concentration = 1% ×15,046 + 2% × 8,079 + 4.5% × 2,844 + 10% × 2,091

= 649

$R_{1}$ = ((6,420 × 1.261) + 40) + (6,700 × 0.3%) + (0 × 5%) + (0 × 22.5%) + 649

= 8,135 + 20 + 649

= 8,804

(ii) Modified to use the $R_{3}$ formula from the fifth edition of the textbook.

$R_{3}$ = Credit risk charge

$R_{3}$ before conditional adjustment

= Investment income due and accrued × 1% [page 2, line 14 column 3]

\+ Federal tax recoverables × 5% [page 2, line 18.1 column 3]

\+ Guaranty fund receivables × 5% [page 2, line 19 column 3]

\+ Recoverable from affiliates × 5% [page 2, line 23 column 3]

\+ Reinsurance recoverables for unrated authorized uncollateralized × 10%

[Schedule F Part 6, line 6 column 2]

= (9,100 × 1%) + (9,300 × 5%) + (0 × 5%) + (2,100 × 5%) + (120% × 31,000 × 10%)

= 91 + 465 + 0 + 105 + 3,720 = 4,381

- Conditional adjustment is 50% of credit charge for reinsurance credit risk. It applies if the calculated reserve risk charge exceeds the total calculated credit risk charge. The calculated $R_{4}$ value is well above the calculated $R_{3}$ value so the conditional adjustment is 50% × 3,720 = 1,860

$R_{3}$ = 4,381 – 1,860 = 2,521

(iii) RBC Ratio = Total Adjusted Capital / Authorized Control Level (ACL)

ACL = 50% of Total RBC

Total RBC = $R_{0}$ + [$R_{1}^{2}$ + $R_{2}^{2}$ + $R_{3}^{2}$ + $R_{4}^{2}$ + $R_{5}^{2}$ + $R_{\mathrm{CAT}}^{2}$]${}^{0.5}$

= 60 + [$8{,}804^{2}$ + $5{,}280^{2}$ + $2{,}521^{2}$ + $(34{,}650 + 1{,}860)^{2}$ + $53{,}110^{2}$ + $20{,}100^{2}$]${}^{0.5}$

= 68,393

- Total adjusted capital = policyholders' surplus for R-Dan because R-Dan has no nontabular discount.

RBC Ratio = 209,400 / (0.5 × 68,393) = 612%

> [!note] Editor's note
> The SOA's workbook gives a slightly different result, with an $R_3$ of 2,211 and a ratio of 613.9%. It still uses the $R_3$ formula from before the fifth edition of the textbook, and this answer uses the later one.

### Examiner Report

This question tests a candidate's knowledge of the RBC calculation. This question uses information from the GI FREU Case Study. This question required the candidate to use Excel. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use in their solution. The model solution for this question in this document does not represent the actual model solution. It is for explanatory purposes only. Refer to the Excel solution file for an example of a full credit solution in Excel.
