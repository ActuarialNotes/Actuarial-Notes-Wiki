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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:46381058f7e7742f443ef1e7c03ade58b4ef8c3e05bcf15f7853f1570b141a74
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q6.md
---

You are calculating a risk margin for the insurance liabilities of an insurer writing only one line of business using the methodology set out in "A Framework for Assessing Risk Margins" by Marshall et al.

They categorize risk into the following sources of uncertainty:

I. Independent Risk

| | |
|---|---|
| II. | Internal Systemic Risk |
| III. | External Systemic Risk |

## Part a (1.5 points)

Identify the source of uncertainty to which each of the following belongs:

(i) uncertainty from changes to the process of setting up case reserves

(ii) insurance process too complex for any model to fully capture

(iii) unavailability of data required to conduct a credible valuation

(iv) randomness associated with the insurance process compromising the ability to select appropriate parameters

(v) uncertainty of claim costs arising from catastrophes

(vi) pure effect of the randomness associated with the insurance process

(i)

(ii)

(iii)

(iv)

(v)

(vi)

### Explanation

(i) III (external systemic risk)

(ii) II (internal systemic risk)

(iii) II (internal systemic risk)

(iv) I (independent risk)

(v) III (external systemic risk)

(vi) I (independent risk).

### Examiner Report

This question required the candidate to respond in Excel for parts (c) and (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (c) and (d) are for explanatory purposes only.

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
