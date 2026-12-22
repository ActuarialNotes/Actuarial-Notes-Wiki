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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:070d49b063c4959a099096167c41b97a415ff4ae1cf35fcf8c5547ebecb2f946
  sources: []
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
