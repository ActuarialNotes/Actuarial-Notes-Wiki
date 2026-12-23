---
id: "cas6i-sample-10"
exam: "Exam 6I"
topic: "Capital Required"
learning_objective: "Solvency"
difficulty: medium
type: multi-part
wiki_link:
  - Concepts/Capital+Required
  - Concepts/Capital+Adequacy
  - Concepts/Capital+Measures
  - Concepts/Capital+Available
  - Concepts/Risk+Diversification
points: 1.75
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a249fe3f6eba15021ddec892f78d4a174852e509949ebebbde0a7eeea40a9323
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-sample-10.md
---

The following information is available for a property and casualty insurance company. All amounts are in thousands of dollars (\$000s).

| Line of Business (LOB) | Expected Loss: Liabilities for Unexpired Risks | Expected Loss: Liabilities for Outstanding Claims | Standardized Solvency Risk Factor |
|---|---|---|---|
| Personal Property | 152,000 | 625,000 | 0.40 |
| Auto | 843,500 | 913,000 | 0.35 |

Sources of capital available:

| Common shares | 875,000 |
|---|---|
| Retained earnings | 350,000 |

The following information is also available:

- The minimum capital requirements are determined using a factor-based approach, where risk factors are applied to both liabilities for unexpired risks and liabilities for outstanding claims.
- Diversification between the different LOBs is allowed using the following formula with a correlation coefficient of 50% between each LOBs.
- There is no confidence factor nor size factor.
- The insurance company assumes underwriting risk only.
- The supervisory solvency target is met when capital available is 1.5 times the minimum capital required.

## Part a (0.5 points)

Calculate the minimum capital required before diversification for each LOB.

### Explanation

IAA Solvency

page 51

| Capital required before diversification = Sum of (Liabilities x Risk Factor) |  | Premium | Claims |  |
|---|---|---|---|---|
|  | Personal Property: | 60,800 | 250,000 | 310,800 |
|  | Auto: | 295,225 | 319,550 | 614,775 |
|  | Total: | 356,025 | 569,550 | 925,575 |

## Part b (0.5 points)

Calculate the minimum capital required after diversification.

### Explanation

page 51 and 42

Capital required after diversification = SQRT (sum of (Capital Required)^2 + Sum of (Correlation x Capital Required i x Capital Required j))

Solution 1: Calculation by LOB

Capital required after diversification: 815,854

Solution 2: Calculation by LOB x Liability

| Sum of capital Required^2 | 255,466,643,125 |
|---|---|
| Sum of Correlation x Capital Required i x Capital Required j, between LOBs (50%) | 191,072,070,000 |
| Sum of Correlation x Capital Required i x Capital Required j, within LOBs (100%) | 219,078,297,500 |
| Capital Required after diversification: | 815,854 |

Solution 3: with detailed correlation matrix

|  | 60,800 | 250,000 | 295,225 | 319,550 |
|---|---|---|---|---|
| 60,800 | 1 | 1 | 0.5 | 0.5 |
| 250,000 | 1 | 1 | 0.5 | 0.5 |
| 295,225 | 0.5 | 0.5 | 1 | 1 |
| 319,550 | 0.5 | 0.5 | 1 | 1 |

| 3,696,640,000 | 15,200,000,000 | 8,974,840,000 | 9,714,320,000 |  |  |
|---|---|---|---|---|---|
| 15,200,000,000 | 62,500,000,000 | 36,903,125,000 | 39,943,750,000 |  |  |
| 8,974,840,000 | 36,903,125,000 | 87,157,800,625 | 94,339,148,750 |  |  |
| 9,714,320,000 | 39,943,750,000 | 94,339,148,750 | 102,112,202,500 | Capital Required: | 815,854 |

## Part c (0.75 points)

Assess whether the insurance company meets the solvency target expectations.

### Explanation

Include Common shares and Retained earnings because highest capital quality.

| Capital available = | 1,225,000 |
|---|---|
| Capital Required x 1.5 | 1,223,780 |

Capital Available is greater than 1.5 x Capital required, therefore Solvency requirements are met.
