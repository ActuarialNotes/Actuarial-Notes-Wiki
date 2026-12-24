---
id: "gi301-giadv-2023f-q7"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Retrospective Premium Reserve"
learning_objective: "Specialized Ratemaking Topics"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Retrospective+Premium+Reserve
  - Concepts/Retrospective+Rating
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8c89da769409e29efa2e4b148d90fcf57dfd48a15e4a093a9e43ef33856e2783
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q7, p. 111, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q7, pp. 139-140, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ7, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ7, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q7.md
---

You are given the following information for a general insurance company that writes retrospectively rated policies:

| Retrospective Rating Parameters | |
|---|---|
| Basic premium factor (BPF) | 0.225 |
| Expected ultimate loss divided by standard premium (ELR) | 65% |
| Loss conversion factor (LCF) | 1.255 |
| Tax multiplier (TM) | 1.035 |

| Retrospective Adjustment | Cumulative Expected Percentage of Loss Emerged | Incremental Loss Capping Ratio |
|---|---|---|
| First | 79% | 87.5% |
| Second | 92% | 61.4% |
| Third | 98% | 20.2% |
| Fourth | 100% | 18.8% |

| Policy Year | Ultimate Losses | Losses Reported at Prior Retro Adjustment | Premium Booked from Prior Adjustment | Premium Booked as of 12/31/22 | Completed Retro Adjustments as of 12/31/22 |
|---|---|---|---|---|---|
| 2019 | 234,150 | 199,950 | 345,790 | 351,120 | 2 |
| 2020 | 228,660 | 172,530 | 339,570 | 345,680 | 1 |
| 2021 | 289,800 | 0 | 0 | 385,644 | 0 |

## Part a (2 points)

Calculate the implied Cumulative Premium Development to Loss Development (CPDLD) ratios for the first to fourth retrospective rating adjustments using the formula approach.

### Explanation

$\mathrm{PDLD}_{1}$ = (BPF × TM / (ELR × $\mathrm{EPLE}_{1}$)) + (TM × LCF × $\mathrm{ILCR}_{1}$)

For i = 2 to 4, $\mathrm{PDLD}_{i}$ = TM × LCF × $\mathrm{ILCR}_{i}$

$\mathrm{IEPLE}_{i}$ = $\mathrm{EPLE}_{i}$ – $\mathrm{EPLE}_{i-1}$

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023f-q7-1.png)

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ7*.

EPLE = Cumulative Expected Percentage of Loss Emerged, IEPLE = Incremental EPLE,

ILCR = Incremental Loss Capping Ratio

## Part b (1 point)

Provide two situations in which one would favor the formula approach to estimating PDLD ratios over the empirical approach assuming there is sufficient data to use the empirical approach.

### Explanation

1. Retro rating parameters are changing significantly over time.

2. Historical EPLEs are not indicative of current EPLEs.

## Part c (1 point)

Calculate the premium asset on retrospectively rated policies as of December 31, 2022.

### Explanation

For each policy year:

Expected Future Loss Emergence

= Ultimate Losses – Losses Reported at Prior Retro Adjustment

Estimated Future Premium

= Expected Future Loss Emergence × CPDLD

Estimated Total Premium

= Estimated Future Premium + Premium Booked from Prior Adjustment

Premium Asset

= Estimated Total Premium - Premium Booked as of Dec. 31, 2022
