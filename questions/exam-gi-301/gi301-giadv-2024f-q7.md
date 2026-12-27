---
id: "gi301-giadv-2024f-q7"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cf2ca25080b25e408879bc508a7f76a44074c5b9660ed9289e268adca92405f1
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2024, Q7, pp. 120-121, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2024, Q7, pp. 156-157, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F24ADVQ07, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F24ADVQ07, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q7.md
---

A retrospective rating plan with an ultimate standard loss ratio of 65% uses the following:

| Retrospective Adjustment Period | Cumulative % of Total Losses Emerged | Insurance Charge at Retro Maximum | Insurance Savings at Retro Minimum | % of Losses Eliminated by a Per Accident Limit |
|---|---|---|---|---|
| First | 73.1% | 0.102 | 0.005 | 2.4% |
| Second | 86.2% | 0.120 | 0.004 | 3.0% |
| Third | 93.7% | 0.128 | 0.003 | 3.7% |
| Fourth | 98.0% | 0.134 | 0.003 | 4.5% |
| Subsequent | 100.0% | 0.144 | 0.002 | 5.0% |

## Part a (2 points)

Calculate the incremental loss capping ratio by retro adjustment period using the Teng and Perkins methodology.

### Explanation

For each retro adjustment t period calculate:

- EMLR = Standard LR × Cumulative EPLE
- PLEMM = Ins. Charge at Retro Max – Ins. Savings at Retro Min
- CLCR = 1 – PLEMM – % of Losses Eliminated by a Per Accident Limit

For t = 1

- $\mathrm{ILCR}_{1}$ = $\mathrm{CLCR}_{1}$

For t > 1

$\mathrm{ILCR}_{t}$ = ($\mathrm{EMLR}_{t}$ × $\mathrm{CLCR}_{t}$ – $\mathrm{EMLR}_{t-1}$× $\mathrm{CLCR}_{t-1}$ ) / ($\mathrm{EMLR}_{t}$ – $\mathrm{EMLR}_{t-1}$)

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F24ADVQ07*.

LR = Loss Ratio, EMLR = Emerged LR, ELR = Expected LR, TM = Tax Multiplier,

BPF = Basic Premium Factor, LCF = Loss Conversion Factor,

EPLE = Expected Percentage of Loss Emerged,

PLEMM = Expected Percentage of Losses Eliminated by Retro Min/Max,

CLCR = Cumulative Loss Capping Ratio, ILCR = Incremental Loss Capping Ratio

## Part b (1.5 points)

After consideration of the analysis from part (a) and historical loss elimination ratios, the following incremental loss capping ratios were selected for use in the calculation of the retrospective premium asset.

| Retro Adjustment Period | Selected Incremental Loss Capping Ratio |
|---|---|
| First | 85% |
| Second | 70% |
| Third | 65% |
| Fourth | 50% |
| Subsequent | 0% |

Additionally, you are given the following parameters for the retrospective rating formula:

| Expected Loss Ratio | 65% |
|---|---|
| Basic Premium Factor | 0.200 |
| Loss Conversion Factor | 1.200 |
| Tax Multiplier | 1.025 |

Calculate the implied PDLD ratios at each retro adjustment period based upon the retrospective rating parameters and the selected incremental loss capping ratios.

### Explanation

For retro adjustment period 1

- $\mathrm{PDLD}_{1}$ = (BPF × TM / (ELR × $\mathrm{EPLE}_{1}$)) + ($\mathrm{ILCR}_{1}$ × LCF ×TM)

For retro adjustment period t > 1

- $\mathrm{PDLD}_{t}$ = $\mathrm{ILCR}_{t}$ × LCF ×TM

## Part c (1.5 points)

You are given the following information for the policy period subject to its second retrospective adjustment as of December 31, 2023.

| | Amount in Millions |
|---|---|
| Expected future loss emergence | 72.65 |
| Premium booked from prior adjustment | 302.38 |
| Premium booked as of December 31, 2023 | 298.62 |

Calculate the premium asset as of December 31, 2023, for the policy period subject to the second retrospective adjustment using the PDLD ratios from part (b).

### Explanation

Premium Asset

= Estimated total premium – Premium booked

= [Expected future loss emergence × $\mathrm{CPDLD}_{2}$ + Premium booked from prior adjustment] – Premium booked

For retro adjustment period 1

- $\mathrm{EPLE}_{1}$ = Cumulative $\mathrm{EPLE}_{1}$

For retro adjustment period t > 1

- $\mathrm{EPLE}_{t}$ = $\mathrm{EPLE}_{t}$ - $\mathrm{EPLE}_{t-1}$

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q7-1.png)

Premium Asset

= [72.65 × 0.741 + 302.38] – 298.62

= 57.56

### Examiner Report

Amounts in millions
