---
id: "gi301-giadv-2024f-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Exposure+Curves
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f2cd471738b3fd10d7f689a63ac08ddd94e1985743b64e7bf72157274a5d1384
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2024, Q1, p. 155, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2024, Q1, pp. 203-204, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F24ADVQ01, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F24ADVQ01, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q1.md
---

You are exposure rating a workers compensation treaty.

You are given the following:

- The treaty covers the layer 300,000 excess of 100,000 for losses from two states, X and Y.

| State | Expected Loss Ratio |
|---|---|
| X | 50% |
| Y | 70% |

| State | Hazard Group | Standard Premium |
|---|---|---|
| X | J | 70,000 |
| X | K | 120,000 |
| Y | J | 110,000 |
| Y | K | 100,000 |

Both states have the following NCCI excess loss factors (ELF):

| Loss Size | Hazard Group J | Hazard Group K |
|---|---|---|
| 200,000 | 0.030 | 0.069 |
| 1,000,000 | 0.006 | 0.019 |

You approximate the NCCI ELF curves with an inverse power curve of the form $\mathrm{ELF}_{L}$ = a $L^{-b}$.

## Part a (1 point)

Calculate the values of a and b for each hazard group.

### Explanation

Step 1: Calculate ELF[200,000] / ELF [1,000,000] for J and K using the provided

ELF tables. We get 5.000 for J and 3.6316 for K.

Step 2: Calculate the natural logarithm of the step 1 amounts for J and K. We get

1.6094 for J and 1.2897 for K.

Step 3: Calculate the natural logarithm of 200,000 / 1,000,000. We get -1.6094

Step 4: Calculate b as (-step 2 amounts) divided by step 3 amount.

We get 1.0000 for J and 0.8013 for K.

Step 5: Calculate a as ELF[200,000] divided [$200{,}000^{(-\text{step 4 amounts})}$].

We get 6,000 for J and 1,220.8056 for K.

### Examiner Report

This question tested a candidate's ability to analyze aspects of a pricing analysis for workers compensation excess of loss reinsurance. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F24ADVQ01*.

## Part b (2.5 points)

Calculate the loss cost rate for the treaty.

### Explanation

Step 1: Calculate the ELFs for amounts 100,000 and 400,000 for each of J and K

as a × $\mathrm{amount}^{-b}$. We get

| Loss Size | J | K |
|---|---|---|
| 100,000 | 0.060 | 0.120 |
| 400,000 | 0.015 | 0.040 |

Step 2: Calculate the layer ELF each of J and K using amounts from step 1 as

ELF[100,000] – ELF[400,000]

Step 3: Calculate the Treaty Loss for each State and Hazard combination as

Standard Premium (SP) × Expected Loss Ratio (ELR) × layer ELF

| State | Hazard | SP | Treaty Loss |
|---|---|---|---|
| X | J | 70,000 | 1,575 |
| X | K | 120,000 | 4,839 |
| Y | J | 110,000 | 3,465 |
| Y | K | 100,000 | 5,646 |

Step 4: Treaty Loss Cost is total Treaty Loss divided total SP.

We get 15,525 / 400,000 = 3.9%

## Part c (0.5 points)

Explain how excluding state X will affect the loss cost rate for the treaty.

### Explanation

For state Y only, we get a loss cost of 9,111 / 210,000 = 4.3%.

Therefore, excluding state X would increase the loss cost from 3.9% to 4.3% which is an 11.8% increase in the rate.

### Examiner Report

The model solution is an example of a full credit solution.
