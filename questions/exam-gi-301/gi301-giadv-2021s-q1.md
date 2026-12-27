---
id: "gi301-giadv-2021s-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Increased+Limits
  - Concepts/Layer+of+Insurance
  - Concepts/Reinsurance
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f4037fb4d4398fffe7cf1ffdd7068da601917692cf1ba9f632c794b8a0a38c5
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2021, Q1, pp. 128-129, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2021, Q1, pp. 168-169, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S21ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S21ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021s-q1.md
---

Casualty R Us Reinsurance Company is evaluating a proposed casualty per occurrence excess treaty.

You are developing increased limits factors (ILFs) using a lognormal model.

The underlying losses have the following characteristics:

- Mean 300
- Standard Deviation 1,200

The estimated parameters of the lognormal distribution based on the method of moments are:

- mu (μ) 4.287
- sigma (σ) 1.683

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *S21ADVQ1*.

## Part a (1 point)

Demonstrate that this is true.

### Explanation

sigma = ln[(1,200/300)^2+1]^0.5 = 1.683

mu = ln(300) - (1.683^2)/2 = 4.287

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S21ADVQ1*.

The appropriate formulas for the lognormal distribution are sigma = (ln[(sd/mean)^2+1])^0.5 and mu = ln(mean)-(sigma^2)/2. Using these formulas one can demonstrate that mu and sigma are as shown. An alternative solution is to use the estimated parameters to calculate the mean and standard deviation.

## Part b (1.5 points)

The limited expected loss function for a lognormal distribution is given by:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021s-q1-1.png)

Φ(x) is the cumulative distribution function for a standard normal variable, N(0,1). It can be produced by the Excel function NORM.S.DIST(x,TRUE).

The following increased limits factors were generated:

| Policy Limit | Increased Limits Factor |
|---|---|
| 500 | 1.00 |
| 1,000 | 1.28 |
| 1,500 | 1.44 |
| 2,000 | 1.53 |

Demonstrate that the ILF at policy limit 1,500 is 1.44.

### Explanation

E[x; 500] = 151.59 and E[x; 1,500] = 217.78

ILF[500; 1,500] = 217.78 / 151.59 = 1.44

### Examiner Report

The appropriate formula for the ILF[L, U] is E[x; U] / E[x; L] where E[x; A] in Excel is EXP(mu + (sigma^2)/2)

× NORM.S.DIST((LN(A) – mu - sigma^2)/sigma, TRUE)

+ A × (1 - NORM.S.DIST((LN(A) - mu)/sigma, TRUE)).

The model solution in the Excel solutions spreadsheet uses the values of sigma and mu as presented in the question (i.e., rounded to 3 decimal places) to calculate the ILF. It was equally acceptable to use the mu and sigma values calculated in part (a) for this calculation.

## Part c (2.5 points)

You are pricing the layer 1,000 excess of 500.

The following information has been provided:

| Subject Premium | Underlying Limit | Policy Limit |
|---|---|---|
| 2,000 | 0 | 1,000 |
| 2,500 | 0 | 1,500 |
| 4,000 | 500 | 1,000 |
| 4,500 | 500 | 1,500 |

The expected loss ratio is 55%.

Calculate the expected losses in the layer using an exposure rating approach.

### Explanation

Expected losses in reinsured layer calculation

- Calculate reinsurance exposure factors for each of the four UL/PL combinations
- (E[x; 1,000] – E[x; 500]) / (E[x; 1,000] – E[x; 0]) = (1.28 – 1.00) /

(1.28 – 0) = 0.219

- (E[x; 1,500] – E[x; 500]) / (E[x; 1,500] – E[x; 0]) = (1.44 – 1.00) /

(1.44 – 0) = 0.306

- (E[x; 1,500] – E[x; 1,000]) / (E[x; 1,500] – E[x; 500]) = (1.44 – 1.28) /

(1.44 – 1.00) = 0.364

- (E[x; 2,000] – E[x; 1,000]) / (E[x; 2,000] – E[x; 500]) = (1.53 – 1.28) /

(1.53 – 1.00) = 0.472

- Calculate reinsurance exposure factor times premium for each of the four UL/PL combinations
- 0.219 × 2,000 = 438
- 0.306 × 2,500 = 764
- 0.364 × 4,000 = 1,455
- 0.472 × 4,500 = 2,123
- Total exposed premium is 4,779 (= 438 + 764 + 1,455 + 2,123)
- Calculate expected loss as expected loss ratio times the total exposed premium: 4,779 × 55% = 2,628
