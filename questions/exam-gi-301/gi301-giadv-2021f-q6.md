---
id: "gi301-giadv-2021f-q6"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Unpaid+Claims
  - Concepts/Stochastic+Reserving
  - Concepts/Internal+Systemic+Risk
  - Concepts/External+Systemic+Risk
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e83f1b4792f0480725496350b07ca33c2b373f326d8bdb14ebb5ce40f74740c4
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2021, Q6, pp. 53-54, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2021, Q6, pp. 65-66, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F21ADVQ6, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F21ADVQ6, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q6.md
---

You are calculating a risk margin for the insurance liabilities of an insurer writing only one line of business using the methodology set out in "A Framework for Assessing Risk Margins" by Marshall et al.

They categorize risk into the following sources of uncertainty:

- I. Independent Risk
- II. Internal Systemic Risk
- III. External Systemic Risk

## Part a (1.5 points)

Identify the source of uncertainty to which each of the following belongs:

(i) uncertainty from changes to the process of setting up case reserves

(ii) insurance process too complex for any model to fully capture

(iii) unavailability of data required to conduct a credible valuation

(iv) randomness associated with the insurance process compromising the ability to select appropriate parameters

(v) uncertainty of claim costs arising from catastrophes

(vi) pure effect of the randomness associated with the insurance process

### Explanation

(i) III (external systemic risk)

(ii) II (internal systemic risk)

(iii) II (internal systemic risk)

(iv) I (independent risk)

(v) III (external systemic risk)

(vi) I (independent risk).

### Examiner Report

This question required the candidate to respond in Excel for parts (c) and (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (c) and (d) are for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F21ADVQ6*.

## Part b (1 point)

Provide two reasons why stochastic modeling techniques do not enable a complete analysis of all sources of uncertainty.

### Explanation

A good stochastic model will fit the past data well and, in doing so, fit away most past systemic episodes of risk external to the valuation process, leaving behind largely random sources of uncertainty.

A stochastic model is highly unlikely to incorporate uncertainty arising from sources internal to the actuarial valuation process, i.e., internal systemic risk.

### Examiner Report

There are several reasons that can be provided. Only two reasons were required for full credit. The model solution is an example of a full credit solution providing two reasons.

## Part c (1.5 points)

The risk margin is to be calculated at the 75% adequacy level and is to be based on the following information:

| Type of Liabilities | Amount of Liabilities | Coefficients of Variation Independent Risk | Internal Systemic Risk | External Systemic Risk |
|---|---|---|---|---|
| Outstanding Claims Liabilities (CL) | 9,000 | 6% | 5% | 3% |
| Premium Liabilities (PL) | 6,000 | 4% | 3% | 8% |

| | Independent Risk | Internal Systemic Risk | External Systemic Risk |
|---|---|---|---|
| Correlation between CL and PL | 0% | 50% | 25% |

- The sources of uncertainty are assumed to be mutually independent.
- Claims are assumed to be normally distributed.
- The z-value of the 75th percentile of the normal distribution is 0.674.

Calculate the coefficient of variation for each risk source for the total insurance liabilities.

### Explanation

For each risk source, CoV for CL and PL combined is given by:

[CoV(CL$)^{2}$ × (A(CL)/A$)^{2}$ + CoV(PL$)^{2}$ × (A(PL)/A$)^{2}$

+ 2 × ρ(X) × CoV(CL) × CoV(PL) × (A(CL)/A) × (A(PL)/A)]^0.5

| | IND | INT | EXT |
|---|---|---|---|
| CoV by risk source | 3.94% | 3.75% | 4.04% |

### Examiner Report

The following abbreviations are used here: IND = independent risk, INT =

internal systemic risk, EXT = external systemic risk, CoV = coefficient of variation, ρ(X) is the correlation between CL and PL for risk source X, A(CL) and A(PL) represent the amount of liabilities for CL and PL respectively, and A = A(CL) + A(PL).

## Part d (1 point)

Calculate the amount of the risk margin for the total insurance liabilities at the 75% adequacy level.

### Explanation

Total CoV = [3.94%^2 + 3.75%^2 + 4.04%^2]^0.5 = 6.78%

Risk Margin = A × Total CoV × z-value at 75th percentile of normal distribution

= 15,000 × 6.78% × 0.674 = 685.1
