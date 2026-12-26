---
id: "gi302-gifreu-2022s-q10"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Annual+Statement+Schedules
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:396f0406fa33e5c5e2831b14c51e2c7780d9bde12810b77c51d47f30b039811a
  sources:
    - "Exam GI 302 curated past exam questions, pp. 56-57, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 83-85, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S22 Q10, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2022s-q10.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2022/spring/2022-gifreu-spring-case-study.pdf)

## Part a (2.5 points)

Calculate R-Dan's 2021 NAIC Risk-Based Capital (RBC) base loss and LAE reserve risk charge for Homeowners/Farmowners (H/F).

### Explanation

Amounts in \$000

- Held reserves = 36,200
- Industry average development = 0.970
- Company average development = 0.9665 [= (19,500+31,200+ ...+93,700) / (18,900+42,000+...+94,100) (= Schedule P Part 2A, sum of amounts at 12/31/21 divided by sum of initial reported amount for all but the current accident year)
- Company adjustment factor = 0.9665 / 0.970 = 0.9964
- Industry loss & LAE RBC % = 0.2
- Company adjusted loss & LAE RBC% = 0.2 × 0.5 × (1 + 0.9964) = 0.1996
- Investment income factor = 0.95

Base charge = 36,200 × ((1 + 0.1996) × 0.95 – 1)

= 5,055

### Examiner Report

This question tested a candidate's knowledge of the NAIC RBC calculation using information from the GI FREU Case Study. This question required the candidate to respond in Excel. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use in their solution. An example of a full credit solution is in the Excel solutions spreadsheet. The model solution in this file is for explanatory purposes only.

## Part b (2 points)

R-Dan's 2021 RBC base loss and LAE reserve risk charge by line of business, excluding H/F, is as follows:

| Item | Amount (000) |
|---|---|
| Private Passenger Liab./Med. (PPL) | 28,180 |
| Commercial Auto/Truck Liab./Med. (CAL) | 50 |
| Auto Physical Damage (APD) | 340 |
| Special Property (SP) | 0 |

Calculate R-Dan's NAIC RBC underwriting risk charge for reserve risk before conditional adjustment.

### Explanation

| Amounts (\$000) | Base reserve charge | Reserves from Schedule P | Loss Concentration |
|---|---|---|---|
| H/F | 5,055 | 36,200 | 12.53% |
| PPL | 28,180 | 248,300 | 85.98% |
| CAL | 50 | 600 | 0.21% |
| APD | 340 | 3,700 | 1.28% |
| SP | 0 | 0 | 0% |
| TOTAL | 33,625 | 288,800 | |

Amounts in \$000

- No loss sensitive adjustment is required
- Loss concentration factor = 70% + 30% × 85.98% = 95.793%
- Reserve charge before excess growth and conditional adjustment = 33,625 × 0.95793 = 32,210

- Gross Written Premium growth rates [13.6%, 10.3%, 6.4%]
- RBC Average Growth Rate = average growth rate in excess of 10% = 0.085%
- Excessive Premium Growth Charge = 288,800 × 45% × 0.085% = 111

Reserve charge before conditional adjustment = 32,210 + 111

= 32,321

## Part c (1 point)

The components of R-Dan's 2021 NAIC RBC credit risk charge before conditional adjustment are as follows:

| Item | Amount (000) |
|---|---|
| Investment income due and accrued | 90 |
| Federal tax recoverables | 470 |
| Recoverable from affiliates | 100 |
| Reinsurance recoverables | 3,100 |

Calculate R-Dan's 2021 NAIC RBC charge $R_{3}$ (credit risk charge after conditional adjustment).

### Explanation

Amounts in \$000

- The reserve charge before conditional adjustment (32,321) is greater than the credit risk charge for reinsurance recoverables (3,100). Therefore, a credit adjustment is required in the amount of 50% of the credit risk charge for reinsurance recoverables.

$R_{3}$ = 90 + 470 +100 + 3,100 – (0.5 × 3,100)

= 2,210

## Part d (0.5 points)

Explain why the RBC calculation includes the conditional adjustment.

### Explanation

This is done to account for the fact that there is positive correlation between reinsurance credit risk and underwriting risk.

## Part e (1 point)

You are given the following additional information regarding R-Dan's 2021 NAIC RBC calculation:

| Item | Amount (000) |
|---|---|
| $R_{0}$ RBC Charge | 60 |
| $R_{1}$ RBC Charge | 8,820 |
| $R_{2}$ RBC Charge | 5,280 |
| $R_{4}$ RBC Charge (after conditional adjustment) | 33,860 |
| $R_{5}$ RBC Charge | 47,000 |
| $R_{\mathrm{CAT}}$ RBC Charge | 21,860 |

Calculate R-Dan's 2021 NAIC RBC Ratio.

### Explanation

Amounts in \$000

- RBC before Operational Risk = 60 + ($8{,}820^{2}$ + $5{,}280^{2}$ + $2{,}210^{2}$ + $33{,}860^{2}$ + $47{,}000^{2}$ + $21{,}860^{2}$)$^{0.5}$ = 62,861

- RBC = 1.03 × 62,861 = 64,746
- Total Adjusted Surplus = 209,400
- ACL = 0.5 × RBC = 32,373

RBC Ratio = 209,400 / 32,373

= 647%
