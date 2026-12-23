---
id: "gi301-giadv-2022f-q6"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6380a264d3a1977b944b2e3aa15a87094bc944b63d961b57c5808992b8255527
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2022, Q6, pp. 56-57, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2022, Q6, pp. 69-70, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F22ADVQ6, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F22ADVQ6, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022f-q6.md
---

You are calculating a risk margin for insurance liabilities using the methodology set out in "A Framework for Assessing Risk Margins."

A balanced scorecard approach is used to determine the internal systemic risk coefficients of variation (CoVs) by line of business. You are given the following information:

| Amount | Motor | Home |
|---|---|---|
| Outstanding Claim Liabilities (CL) | 5,351,000 | 2,486,000 |
| Premium Liabilities (PL) | 4,215,000 | 3,993,000 |

| | Potential Risk Indicators for Internal Systemic Risk | Score for | |
|---|---|---|---|
| | | Motor CL | Home CL |
| 1 | Best predictors have been identified | 5 | 4 |
| 2 | Knowledge of past processes affecting predictors | 3 | 3 |
| 3 | Range of results produced by models | 6 | 2 |
| 4 | Number and importance of subjective adjustments to factors | 4 | 3 |
| 5 | Extent, timeliness, consistency and reliability of information from business | 3 | 5 |
| 6 | Value of predictors used | 5 | 3 |

| Internal Systemic Risk Correlation Matrix | Motor CL | Motor PL | Home CL | Home PL |
|---|---|---|---|---|
| Motor CL | 100% | 60% | 35% | 30% |
| Motor PL | 60% | 100% | 15% | 40% |
| Home CL | 35% | 15% | 100% | 50% |
| Home PL | 30% | 40% | 50% | 100% |

| Score from Balanced Scorecard Assessment | Motor CoV | Home CoV |
|---|---|---|
| 1.0 to 1.5 | 19.0% | 18.0% |
| 1.5 to 2.0 | 15.0% | 13.0% |
| 2.0 to 2.5 | 12.5% | 10.5% |
| 2.5 to 3.0 | 10.5% | 8.5% |
| 3.0 to 3.5 | 9.0% | 7.5% |
| 3.5 to 4.0 | 8.0% | 6.5% |
| 4.0 to 4.5 | 7.5% | 6.0% |
| 4.5 to 5.0 | 7.0% | 5.5% |
| 5.0 to 6.0 | 6.5% | 5.0% |

- Risk indicator weights are equal within each source of internal systemic risk.
- Risk indicator weights for each source of internal systemic risk are:
  - 25% for specification error,
  - 55% for parameter selection error, and
  - 20% for data error.

## Part a (2 points)

Calculate the internal systemic risk CoV for each of the following:

(i) Motor CL

(ii) Home CL

(iii) Total CL

### Explanation

For (i) and (ii), the first step is to know which source of risk is associated with each of the 6 potential risk indicators. 1 is parameter risk, 2 is data risk, 3 is specification risk, 4 is specification risk, 5 is data risk and 6 is parameter risk. Given the weights of 25% for specification risk, 55% for parameter risk and 20% for data risk and the fact that risk indicator weights are equal within each source of internal systemic risk (ISR), we have the following weights by potential risk indicator: 27.5% for each of 1 and 6, 10% for each of 2 and 5 and 12.5% for each of 3 and 4. This gives a weighted average score of 4.6 for Motor CL and 3.35 for Home CL. Using the scorecard table, this produces an ISR\_CoV of 7% for Motor CL and 7.5% for Home CL. For (iii), we note that the percentage of CL in Motor is 5,351 / (5,351 + 2,486) = 68.3% ($P_{M}$) and percentage of CL in Home is 1 –

68.3% = 31.7% ($P_{H}$). Then the Total CL internal systemic risk CoV is given by: [ISR\_$\mathrm{CoV}_{M}^{2}$ $P_{M}^{2}$ + ISR\_$\mathrm{CoV}_{H}^{2}$ $P_{H}^{2}$ + 2 × Correlation(Motor CL, Home CL) × ISR\_$\mathrm{CoV}_{M}$ ISR\_$\mathrm{CoV}_{H}$ $P_{M}$ $P_{H}$]${}^{0.5}$ = 6.04%.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F22ADVQ6*.

## Part b (2 points)

The internal systemic risk CoVs for PL are as follows:

| Motor PL | Home PL | Total PL |
|---|---|---|
| 6.50% | 6.00% | 5.24% |

Calculate the internal systemic risk CoV for total insurance liabilities, both lines combined.

### Explanation

This is the square root of the sum of the product of the following 3 matrices:

1. internal systemic risk correlation matrix of i and j

2. the $\mathrm{CoV}_{i}$ times $\mathrm{CoV}_{j}$ matrix

3. liability weight (W) matrix of $W_{i}$ time $W_{j}$

Matrix 1 is provided.

Matrix 2 is created from the ISR CoVs.

Matrix 3 is created from the weights by liability.

This results in the ISR\_CoV for total insurance liabilities, both lines combined, being equal to 5.01%.

## Part c (1 point)

You are given the following additional information:

| CoVs for total insurance liabilities | |
|---|---|
| Independent Risk | 5.25% |
| External Systemic Risk | 7.60% |

- The correlation between internal systemic risk and external systemic risk is assumed to be 20%.
- The total insurance liabilities are assumed to be normally distributed.
- The z-value of the 75th percentile of the Standard Normal distribution is 0.674.

Calculate the risk margin for the total insurance liabilities at the 75% adequacy level.

### Explanation

This is equal to:

z-value × the total insurance liabilities

× [CoV Independent Risk squared + CoV External Systemic Risk squared +

CoV Internal Systemic Risk squared + 2 × 20% × CoV External Systemic Risk × CoV Internal Systemic Risk]${}^{0.5}$

= z-value × 16,045,000 × 0.112089

= 1,213,047

### Examiner Report

The model solution uses the exact value of the z-value (0.67448975..). It was also acceptable to use the approximate value of 0.674.
