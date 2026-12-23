---
id: "gi301-giadv-2022f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Types+of+Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Clash+Cover
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d8bbe036b30e95573ffb9ef86fd2a36c56c8f6e798f33ed77bad2a362f26b9d8
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2022, Q1, p. 139, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2022, Q1, pp. 180-181, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F22ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F22ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q1.md
---

You are using exposure rating to price a workers compensation treaty. The treaty covers the layer 500,000 excess of 250,000. You are given the following:

| State | Expected Loss Ratio |
|---|---|
| X | 55% |
| Y | 65% |

| State | Hazard Group | Standard Premium |
|---|---|---|
| X | C | 200,000 |
| X | D | 180,000 |
| Y | C | 170,000 |
| Y | D | 230,000 |

You assume that the NCCI excess loss factor (ELF) curves can be approximated by an inverse power curve of the form $\mathrm{ELF}_{L}$ = a $L^{-b}$.

| NCCI ELF Curve Estimation Parameter | Hazard Group C | Hazard Group D |
|---|---|---|
| a | 8,000 | 1,200 |
| b | 1.00 | 0.75 |

## Part a (2.5 points)

Calculate the loss cost rate for the treaty.

### Explanation

1. Calculate the ELF at the bottom of the layer (250,000) and the top of the layer (750,000) for each state/hazard group using the NCCI ELF parameters for the appropriate hazard group.

2. Calculate the layer loss cost for each state/hazard group as the ELF difference (bottom of the layer minus top of the layer) times the standard premium for the state/hazard group times the expected loss ratio for the state.

3. Calculate the loss cost rate for the treaty as the total loss cost divided by the total standard premium. This equals 2.52%.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F22ADVQ1*.

## Part b (1 point)

Casualty per occurrence excess treaties are often separated into three categories.

Describe the characteristics of the following categories:

(i) Working Layer

(ii) Exposed Excess

(iii) Clash Cover

### Explanation

(i) Working Layer: Layer that regularly has claims over the experience period.

(ii) Exposed Excess: Layer likely to have a small number of claims over the experience period.

(iii) Clash Cover: Layer may have only a few claims, or no claims over the experience period.

### Examiner Report

The model solution is an example of a full credit solution.

## Part c (0.5 points)

Compare the use of experience rating in pricing treaties in the three categories.

### Explanation

(i) Working Layer: Experience rating is generally used and is likely to give a rate representative of the risk.

(ii) Exposed Excess: Experience rating is of limited usefulness.

(iii) Clash Cover: Experience rating is generally not useful.

### Examiner Report

The model solution is an example of a full credit solution.
