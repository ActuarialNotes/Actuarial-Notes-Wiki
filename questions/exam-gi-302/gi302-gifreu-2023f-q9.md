---
id: "gi302-gifreu-2023f-q9"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Risk-Based+Capital
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bec7822b22b4d47d89d8ce4bfb046a840f497ff6d63cf063372476dacab5d4d4
  sources:
    - "Exam GI 302 curated past exam questions, pp. 90-91, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 128-130, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab F23 Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
    - "NAIC, Risk-Based Capital (RBC) for Insurers Model Act (MO-312, January 2012), section 4, pp. 6-7, sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2023f-q9.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2023/fall/case-study/gifreu-case-study.pdf)

## Part a (2 points)

Complete the following table with respect to the NAIC RBC Ratio:

| Action Level | NAIC RBC Ratio Range | Action by Insurer | Action by Regulator |
|---|---|---|---|
| No Action | | No action required | No action required |
| Regulatory action level | | | |
| Mandatory control level | | | |

### Explanation

| Action Level | NAIC RBC Ratio Range | Action by Insurer | Action by Regulator |
|---|---|---|---|
| No Action | 200% or more | No action required | No action required |
| Regulatory action level | At least 100% but below 150% | Submit a plan to the insurance commissioner of the domiciliary state. The plan must explain how the company will obtain capital or reduce operations/risk exposure to | No action required |
| Mandatory control level | Below 70% | As directed by the commissioner | The commissioner must rehabilitate or liquidate the company. |

> [!note] Editor's note
> At the regulatory action level the regulator does have to act. The commissioner must require a risk-based capital plan, examine or analyze the insurer as needed, and issue a corrective order (NAIC Risk-Based Capital for Insurers Model Act, section 4B).

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

This question tested a candidate's understanding of NAIC RBC. It made use of information included in the GI FREU Case Study. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use.

## Part b (4.5 points)

You are given the following information for R-Dan's 2022 NAIC RBC calculation.

| Amount (in thousands) | Private Passenger Auto Liability (PPA) | Commercial Auto Liability (CA) | Auto Physical Damage (APD) | Special Property (SP) |
|---|---|---|---|---|
| Basic reserving charge | 28,175 | 48 | 343 | 0 |

| Annual Growth Rates | Premium Growth Rates, All Lines Combined Gross Written | Gross Earned | Net Written | Net Earned |
|---|---|---|---|---|
| Average last 3 | 10.09% | 9.31% | 10.18% | 9.36% |
| Average last 5 | 7.98% | 7.52% | 8.67% | 7.49% |

Calculate the following amounts for R-Dan's 2022 NAIC RBC:

(i) Homeowners/Farmowners (H/F) basic reserving charge

(ii) $R_{4}$ risk charge before adjustment for credit risk

### Explanation

(i) H/F basic reserving charge

Industry avg dev = 0.97

Co. avg dev = Current INCD(AY2013-22) / INCD@12mdev(AY2013-22)

= 0.966464

Co. adjustment factor = 0.966464 / 0.97 = 0.9964

Industry loss & LAE RBC % = 0.20

Co. adjusted loss & LAE RBC = 0.2 × (1 + 0.9964) × 0.5 = 0.19964

II factor = 0.95

Co. net loss & LAE reserves = 36,200

H/F basic reserving charge = ((1 + 0.19964) × 0.95 – 1) × 36,200 = 5,055

(ii) $R_{4}$ risk charge before adjustment for credit risk

Basic reserving charge = 33,621

Loss concentration factor = 0.7 + 0.3 × (248,300 / 288,800) = 0.9579

RBC before excess growth = 33,621 × 0.9579 = 32,207

3 yr GWP growth rate = 10.09%

Excess growth rate = 0.09%

Excess growth = 288,800 × 0.45 × 0.09% = 117

$R_{4}$ before credit adjustment = 32,207 + 117 = 32,324

### Examiner Report

AY = accident year, avg = average, dev = development, INCD = incurred, GWP = gross written premium, II = investment income, mdev = months of dev

Dollar amounts are presented in thousands.

## Part c (2.5 points)

You are given the following additional information:

| R-Dan's 2022 NAIC RBC Risk Charges | Amount (in thousands) |
|---|---|
| $R_{0}$ charge | 56 |
| $R_{1}$ charge | 8,817 |
| $R_{2}$ charge | 5,283 |
| $R_{3}$ charge before adjustment | 3,761 |
| $R_{3}$ charge after adjustment | 2,211 |
| $R_{5}$ charge | 47,009 |

| R-Dan's Catastrophe Model Results for 2022 Basis | Value at Risk (VaR) for Risk Level | Catastrophe VaR (in thousands) Earthquake (EQ) | Hurricane (HUR) | Wildfire (WF) |
|---|---|---|---|---|
| Gross of Reinsurance | 87.5% | 0 | 18,000 | 3,000 |
| | 99% | 5,000 | 27,000 | 8,000 |
| | 99.5% | 45,000 | 56,500 | 12,000 |
| Net of Reinsurance | 87.5% | 0 | 14,000 | 4,000 |
| | 99% | 3,500 | 24,000 | 7,000 |
| | 99.5% | 33,000 | 38,500 | 10,000 |

Calculate the following amounts for R-Dan's NAIC RBC:

(i) Total RBC after covariance and before basic operational risk

(ii) NAIC RBC Ratio

(iii) Range of policyholders surplus that would trigger regulatory action level

### Explanation

(i) Total RBC after covariance and before basic operational risk

$R_{0}$ = 56

$R_{1}$ = 8,817

$R_{2}$ = 5,283

$R_{3}$ (after adjustment) = 2,211

$R_{4}$ (after adjustment) = 32,324 + (3,761 – 2,211) = 33,874

$R_{5}$ = 47,009

$R_{\mathrm{cat}}$ = ($(3{,}500+0.048 \times 1{,}500)^{2}$ + $(24{,}000+0.048 \times 3{,}000)^{2}$)$^{0.5}$ = 24,407

Total RBC after covariance and before basic operational risk

= $R_{0}$ + ($R_{1}^{2}$ + $R_{2}^{2}$ + $R_{3}^{2}$ + $R_{4}^{2}$ + $R_{5}^{2}$ + $R_{\mathrm{cat}}^{2}$)$^{0.5}$ = 63,802

(ii) NAIC RBC Ratio

= adjusted policyholders' surplus / 50% of RBC

= 209,400 / (0.5 × 1.03 × 63,802)

= 637.29%

(iii) Range of policyholders surplus that would trigger regulatory action level

RBC Ratio range to trigger regulatory action level: 100% to 150%

Range of policyholders surplus that would trigger regulatory action level (100% to 150%) × (0.5 × 1.03 × 63,802)

= 32,857 to 49,286
