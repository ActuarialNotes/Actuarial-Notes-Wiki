---
id: "gi301-gifreu-2021f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIFREU"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 3.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7a626ba128fd9350830c1aa4bc1cb0d6d5bf702216c2020ee38386bc73dc94fd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-gifreu-2021f-q5.md
---

Statement of Statutory Accounting Principles (SSAP) No. 66 establishes statutory accounting principles for retrospectively rated contracts.

*Part (a) is no longer on this exam and left out.*

## Part b (0.5 points)

In calculating the premium asset on retrospectively rated polices, Teng and Perkins describe an approach using Premium Development to Loss Development (PDLD) ratios. These PDLD ratios may be determined using a formula approach with the retrospective rating parameters or an approach using historical data.

Describe a benefit of using the formula approach over an approach using historical data for calculating PDLD ratios.

### Explanation

Policy terms may have changed since the policies included in the historical data were written. The formula approach ensures that the PDLD ratios reflect current terms.

### Examiner Report

This question tests a candidate's understanding of the accounting for retrospectively rated policies and the ability to calculate the premium asset on them. This question required the candidate to respond in Excel for parts (c), (d) and (e). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (c), (d) and (e) are for explanatory purposes only.

There are several benefits to using the formula approach. Only one benefit was required for full credit. The model solution is an example of a full credit solution.

## Part c (1.5 points)

You are given the following retrospective rating parameters:

| Basic premium factor | 0.225 |
|---|---|
| Expected loss ratio | 0.700 |
| Loss conversion factor | 1.200 |
| Tax multiplier | 1.035 |
| Loss capping ratio at the first retrospective adjustment | 0.875 |
| Incremental loss capping ratio for the second retrospective adjustment period | 0.590 |
| Expected percentage of loss emerged for the first retro adjustment | 85% |

Calculate the Premium Development to Loss Development (PDLD) ratios under the formula approach for the first and second retrospective premium adjustments.

### Explanation

$\mathrm{PDLD}_{1}$ = [BPF × TM / (ELR × %$\mathrm{Loss}_{1}$)] + [(CL1/L1) × LCF × TM] [0.225 × 1.035 / (0.7 × 85%)] + [0.875 × 1.20 × 1.035]

= 1.478

$\mathrm{PDLD}_{2}$ = ICAP2 × LCF × TM = 0.59 × 1.20 × 1.035

= 0.733

### Examiner Report

BPF = basic premium factor, ELR = expected loss ratio, TM = tax multiplier, %$\mathrm{Loss}_{x}$

= expected percentage of loss emerged for the x retro adjustment, (CL1/PL1) = Loss capping ratio at the first retrospective adjustment, LCF = loss conversion factor,

ICAP2 = Incremental loss capping ratio for the second retrospective adjustment period

## Part d (1 point)

You are given the following information regarding the retrospective rated policies:

| Retro Adjustment Period | % Loss Emerged |
|---|---|
| First | 85% |
| Second | 13% |
| Third | 2% |

The PDLD ratio for the third retrospective adjustment period is 0.

Calculate the cumulative PDLD (i.e., CPDLD) ratios for the first and second retrospective premium adjustments.

### Explanation

$\mathrm{CPDLD}_{1}$ = ($\mathrm{PDLD}_{1}$ × %$\mathrm{Loss}_{1}$ + $\mathrm{PDLD}_{2}$ × %$\mathrm{Loss}_{2}$ + $\mathrm{PDLD}_{3}$ × %$\mathrm{Loss}_{3}$) /

(%$\mathrm{Loss}_{1}$ + %$\mathrm{Loss}_{2}$ + %$\mathrm{Loss}_{3}$)

= (1.478 × 85% + 0.733 × 13% + 0 × 2%) / 1

= 1.352

$\mathrm{CPDLD}_{2}$ = ($\mathrm{PDLD}_{2}$ × %$\mathrm{Loss}_{2}$ + $\mathrm{PDLD}_{3}$ × %$\mathrm{Loss}_{3}$) / (%$\mathrm{Loss}_{2}$ + %$\mathrm{Loss}_{3}$)

= (0.733 × 13% + 0 × 2%) / 0.15

= 0.635

## Part e (0.5 points)

You are given the following premium and loss information for policy years 2019 and 2020 combined as of December 31, 2020.

| Expected Future Loss emergence | Premiums Booked from Prior Adjustment | Premiums Booked as of 12/31/20 | Completed Retro Adjustments as of 12/31/2020 |
|---|---|---|---|
| 479,250 | 0 | 573,750 | 0 |

Calculate the premium asset on retrospectively rated polices for policy years 2019 and 2020 combined as of December 31, 2020.

### Explanation

Premium Asset = Estimated Total Premium ̶ Premium Booked as of 12/31/20

Estimated Total Premium = Premium Booked from Prior + Expected Future Premium

= [0 + Expected Future Loss Emergence × CPDLD Ratio]

Premium Asset = [0 + 479,250 × 1.352] – 573,750 = 74,041
