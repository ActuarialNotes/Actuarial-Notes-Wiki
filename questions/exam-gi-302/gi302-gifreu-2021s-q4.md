---
id: "gi302-gifreu-2021s-q4"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Catastrophe+Risk
  - Concepts/Solvency+II
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:692034423141d9c7634f82074d006e30f9654d447347deb8f3074f27afac1c59
  sources:
    - "Exam GI 302 curated past exam questions, pp. 32-33, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 49-50, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S21 Q04, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2021s-q4.md
---

You are given the following catastrophe loss modeling results for a general insurer domiciled in the U.S.:

| Basis | Return Period (1/x years) | Catastrophe Loss (\$000) Earthquake Internal Model | EQECAT Model | Hurricane Internal Model | RMS Model | Terrorism Internal Model | AIR Model |
|---|---|---|---|---|---|---|---|
| Gross of Reinsurance | 1/100 | 158 | 175 | 105 | 700 | 15 | 25 |
| | 1/200 | 214 | 238 | 143 | 950 | 38 | 45 |
| | 1/500 | 270 | 300 | 180 | 1,200 | 55 | 100 |
| Net of Reinsurance | 1/100 | 17 | 19 | 11 | 75 | 5 | 6 |
| | 1/200 | 28 | 30 | 19 | 125 | 10 | 12 |
| | 1/500 | 54 | 60 | 36 | 240 | 15 | 38 |

- EQECAT, RMS and AIR are commercially available catastrophe models.
- The insurer's internal catastrophe models have not been reviewed by its domiciliary insurance regulator.

## Part a (2 points)

Calculate the NAIC RBC catastrophe risk for this general insurer.

### Explanation

$R_{\mathrm{CAT}}$ = [ (75 + 0.048 × (700 - 75)$)^{2}$ + (19 + 0.048 × (175 - 19)$)^{2}$ ]${}^{0.5}$

$R_{\mathrm{CAT}}$ = 108.289

### Examiner Report

This question tests a candidate's understanding of catastrophe risk in the NAIC RBC formula and the Solvency II SCR formula. This question required the candidate to respond in Excel for part (a). An example of a full credit solution for this part is in the Excel solutions spreadsheet. The model solution in this file for part (a) is for explanatory purposes only.

The NAIC RBC uses net amounts at the 1 in 100-year event level from a recognized model. It is for hurricane (HU) and earthquake (EQ) only.

## Part b (0.5 points)

The NAIC RBC filing for a company must include explanations for a number of assumptions relating to their modeling of catastrophe losses.

Identify two assumptions requiring mandatory explanations.

### Explanation

- fire following for EQ
- secondary uncertainty

### Examiner Report

There are more than two assumptions requiring mandatory explanations. Only two were required for full credit. The model solution is an example of a full credit solution

## Part c (1 point)

Explain how double counting of catastrophe risk is avoided in the overall NAIC RBC formula.

### Explanation

Historical HU and EQ losses must be removed from the industry and company loss numbers used in calculating the underwriting premium risk charge ($R_{5}$) in the RBC formula.

## Part d (1.5 points)

The standard formula for the Solvency Capital Requirement (SCR) under Solvency II also includes a charge for catastrophe risks.

Compare the catastrophe risk charge included in the Solvency II SCR to that in the NAIC RBC formula with respect to each of the following:

(i) Return period used for catastrophe loss modeling

(ii) Natural catastrophe risks included in the formula [SCR from GI 201]

(iii) Man-made catastrophe risks included in the formula

(iv) Correlations between catastrophe risks included in the formula [SCR from GI 201]

### Explanation

(i) RBC uses a 100-year return period.

SCR uses 200-year return period.

(ii) RBC includes only HU and EQ.

SCR includes HU and EQ, plus other natural catastrophes (e.g., flood, hail).

(iii) RBC excludes man-made catastrophes.

SCR includes several man-made catastrophes.

(iv) RBC assumes HU and EQ are not correlated.

SCR assumes correlations between natural catastrophes and that man-made catastrophes are not correlated to each other or natural catastrophes.
