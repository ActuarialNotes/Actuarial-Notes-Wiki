---
id: "gi301-giadv-2023s-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:27f42cd2aeaa6a127b6ec1b5dd31e35119b37a95f8c913a87e50f834da5394d3
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q8, pp. 58-59, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q8, pp. 71-72, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S23ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q8.md
---

In "A Framework for Assessing Risk Margins," Marshall et al. (Marshall) list nine components of their risk margin framework. This includes independent risk analysis, internal systemic risk analysis and external systemic risk analysis.

## Part a (1 point)

Describe two of these components, other than the three listed above.

### Explanation

- Portfolio preparation: Determine valuation portfolio, claim groups and techniques to deploy for each claim group.
- Analysis of correlation effects: Select correlation coefficients between valuation classes and between outstanding claim and premium liabilities for internal systemic risk and for each external systemic risk category.

### Examiner Report

This question required the candidate to respond in Excel for part (c). An example of a full credit solution for this part is in the Excel solutions spreadsheet. The solution in this file for part (c) is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S23ADVQ8*.

There are many components. Only two were required for full credit. The model solution is an example of a full credit solution.

## Part b (1 point)

Marshall outlines a balanced scorecard approach to analyze internal systemic risk. This approach requires subjective decisions to be made.

Identify four subjective decisions that are required in this approach.

### Explanation

- risk indicators
- measurement and scoring criteria
- importance afforded to each risk indicator
- CoVs that map to each score from the balanced scorecard

## Part c (2 points)

You are employing the approach set out in Marshall and are given the following:

| Valuation Class | Proportion of Total Insurance Liabilities Outstanding Claims | Premium Liabilities |
|---|---|---|
| Auto | 22.5% | 30.0% |
| Liability | 40.0% | 7.5% |

| Valuation Class | Coefficient of Variation (CoV) Independent Risk Outstanding Claims | Premium Liabilities | Internal Systemic Risk Outstanding Claims | Premium Liabilities | External Systemic Risk |
|---|---|---|---|---|---|
| Auto | 8.00% | 5.00% | 4.00% | 6.00% | 3.50% |
| Liability | 6.00% | 10.00% | 10.00% | 12.50% | 6.00% |
| Total | X | | 7.05% | Y | Z |

- Assume the same correlation between the two valuation classes for both outstanding claims and premium liabilities with respect to internal systemic risk.
- The correlation between the two valuation classes for external systemic risk is 0.3.

Calculate the following:

(i) Total independent risk CoV for both valuation classes combined (X)

(ii) Correlation between the valuation classes for outstanding claims for internal systemic risk

(iii) Internal systemic risk CoV for premium liabilities for both valuation classes combined (Y)

(iv) Total external systemic risk CoV for both valuation classes combined (Z)

### Explanation

(i) X = square root of the sum of the squares (over VC and type of liability) of the % of total liabilities × independent risk CoV

(ii) Correlation between the VCs for OC for ISR = [(square of total ISR CoV for OC × % of OC in total liabilities) - (sum over VC of the squares of OC ISR CoV × % of OC in total liabilities)] ÷ [2 × (OC ISR CoV for AUT × % AUT OC in total liabilities) × (OC ISR CoV for LIA × % LIA OC in total liabilities)]

(iii) Y = square root of [sum over VC of the squares of (ISR CoV for PL × % PL in total liabilities) + 2 × (ISR CoV for AUT PL × % AUT PL in total liabilities) × (ISR CoV for LIA PL × % LIA PL in total liabilities) × amount from part (ii)] ÷ % PL in total liabilities

(iv) Z = square root of [square of (ESR CoV for AUT × % AUT in total liabilities) + square of (ESR CoV for LIA × % LIA in total liabilities) + 2 × ESR correlation × (AUT ESR CoV × % AUT in total liabilities) × (LIA ESR CoV times % LIA in total liabilities)]

### Examiner Report

OC = Outstanding Claims, PL = Premium Liabilities, VC = Valuation Class,

AUT = Auto VC, LIA= Liability VC

IND = Independent Risk, ISR = Internal Systemic Risk,

ESR = External Systemic Risk
