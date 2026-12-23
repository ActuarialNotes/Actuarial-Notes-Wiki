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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a418aa9e830a78e8be20abbd848a22db0ed1d6552ca865565c8e351185d87864
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q7, p. 116, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q7, pp. 147-148, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ07, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ07, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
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

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q7-1.png)

### Examiner Report

This question tested a candidate's ability to calculate the premium asset on retrospectively rated policies. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ07*.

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
