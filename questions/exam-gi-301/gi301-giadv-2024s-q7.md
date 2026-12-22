---
id: "gi301-giadv-2024s-q7"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ebbf93276a07f4be213925b139810b0912bc6ee6940da34ed75ac4315c46d7f2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q7.md
---

You are estimating the premium asset for retrospectively rated polices using the PDLD method developed by Teng and Perkins. You are given the following information for a retrospectively rated book of business.

| Basic premium (BP) Standard premium (SP) | 31.5 million 140 million |
|---|---|
| Expected loss ratio (ELR) | 87.5% |
| Loss conversion factor (LCF) | 1.19 |
| Tax multiplier (TM) | 1.02 |

| Retrospective Adjustment | Expected percentage of loss emerged (EPLE) | Loss elimination ratio from per accident limit (LEPA) | Loss elimination ratio from retro formula max and min (LEMM) |
|---|---|---|---|
| First | 82.30% | 2.1% | 3.0% |
| Second | 91.10% | 2.6% | 4.6% |
| Third | 97.80% | 3.0% | 7.5% |
| Fourth | 100.00% | 3.2% | 9.0% |

## Part a (2.5 points)

Calculate the cumulative premium development to loss development (CPDLD) ratio for each retrospective adjustment period using the formula approach.

### Explanation

$\mathrm{IEPLE}_{i}$ = $\mathrm{EPLE}_{i}$ – $\mathrm{EPLE}_{i-1}$

$\mathrm{EMLR}_{i}$ = ELR × $\mathrm{EPLE}_{i}$

$\mathrm{CLCR}_{i}$ = 100% – $\mathrm{LEPA}_{i}$ – $\mathrm{LEMM}_{i}$

$\mathrm{ILCR}_{1}$ = $\mathrm{CLCR}_{1}$

For i = 2 to 4,

$\mathrm{ILCR}_{i}$ = ( $\mathrm{EMLR}_{i}$× $\mathrm{CLCR}_{i}$ – $\mathrm{EMLR}_{i-1}$× $\mathrm{CLCR}_{i-1}$) / ($\mathrm{EMLR}_{i}$ – $\mathrm{EMLR}_{i-1}$)

$\mathrm{PDLD}_{1}$ = (BPF × TM / ($\mathrm{EMLR}_{1}$)) + (TM × LCF × $\mathrm{ILCR}_{1}$)

For i = 2 to 4, $\mathrm{PDLD}_{i}$ = TM × LCF × $\mathrm{ILCR}_{i}$

For j = 1 to 4,

4 4

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q7-1.png)

### Examiner Report

This question tested a candidate's ability to calculate the premium asset on retrospectively rated policies. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

BP = Basic Premium, SP = Standard Premium, LCF = Loss Conversion Factor,

TM = Tax Multiplier, EPLE = Cumulative Expected Percentage of Loss Emerged,

IEPLE = Incremental Expected Percentage of Loss Emerged,

ELR = Expected Loss Ratio, EMLR = Emerged Loss Ratio, LCR = Loss Capping Ratio,

ILCR = Incremental LCR, CLCR = Cumulative LCR,

LEPA = Loss elimination ratio from per accident limit,

LEMM = Loss elimination ratio from retro formula maximum and minimum

## Part b (0.5 points)

State the formula to estimate the premium asset that includes the CPLD ratio as one of the elements in the formula.

### Explanation

As of the valuation date, for each policy year,

Premium Asset =

Expected Future Loss Emergence × CPDLD + Premium Booked from Prior Adjustment – Premium Booked as of the valuation date.

## Part c (0.5 points)

Identify two situations where an empirical approach to estimating PDLD ratios would be preferred to the formula approach.

### Explanation

- Different retrospective parameters apply to many different regions.
- Historical patterns of PDLD show stability.

### Examiner Report

There are several ways that this could be answered correctly. The model solution is an example of a full credit solution.

## Part d (0.5 points)

Provide a reason the PDLD method might be preferred to Fitzgibbon's method.

### Explanation

It follows the actual retrospective premium adjustment formula, so it's easier to explain and justify to underwriters.

### Examiner Report

There are several ways that this could be answered correctly. The model solution is an example of a full credit solution.
