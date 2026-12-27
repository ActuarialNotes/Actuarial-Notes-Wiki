---
id: "ila101-ilalpm-2022s-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Term Conversion"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Term+Conversion
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:eaa52332c11077a5d1b15a25b89721e378f7e8651e6abb327f1d7ac5f1db6a0b
  sources:
    - "ILA101 Questions, Spring 2022 LPM Question 2, p.61-64, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2022 LPM Question 2, p.117-123, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022s-q2.md
---

Your company is launching a new 10-year level premium term product with annually increasing renewable premiums after 10 years. The pricing actuary has developed three potential premium scales for the product.

You have been provided the following:

| Premium Scale | Lifetime IRR | GAAP ROI at Issue |
|---|---|---|
| A | 20% | 11% |
| B | 18% | 14% |
| C | 15% | 12% |

*Parts (a), (b), (d) are no longer on this exam and left out.*

## Part c (4 points)

The term product also allows the policyholders to convert to a whole life policy without additional underwriting. Conversion can only be exercised within the first 10 policy years. Your team is reviewing the cost of term conversions. You are given the following:

| Annual Lapse Rate (policy years 1-10) | 2.5% |
|---|---|
| Conversion Mortality Multiple | 1.1 |
| Discount Rate | 3% |

| Duration | $q_{x}$ |
|---|---|
| 1 | 0.038 |
| 2 | 0.044 |
| 3 | 0.051 |
| 4 | 0.059 |
| 5 | 0.068 |
| 6 | 0.078 |
| 7 | 0.090 |
| 8 | 0.104 |
| 9 | 0.120 |
| 10 | 0.138 |

(i) (3 points) Calculate the term conversion premium rate per thousand of face amount at issue using the given assumptions.

(ii) (1 point) Explain what concerns could exist about the cost of term conversions.

### Explanation

(i)

**Non-Converted Premium:**

| Duration (t) | Lapse | Mortality | $q_{x}$(total) | $p_{x}$ | Abar | DB per \$1,000 | EOY PVFB |
|---|---|---|---|---|---|---|---|
| 0 | | | | | 1 | | |
| 1 | 2.5% | 0.038 | 0.062 | 0.938 | 0.695 | 26.4 | 25.7 |
| 2 | 2.5% | 0.044 | 0.068 | 0.932 | 0.639 | 28.1 | 26.5 |
| 3 | 2.5% | 0.051 | 0.075 | 0.925 | 0.612 | 31.2 | 28.6 |
| 4 | 2.5% | 0.059 | 0.083 | 0.917 | 0.581 | 34.3 | 30.5 |
| 5 | 2.5% | 0.068 | 0.091 | 0.909 | 0.543 | 37.0 | 31.9 |
| 6 | 2.5% | 0.078 | 0.101 | 0.899 | 0.498 | 38.8 | 32.5 |
| 7 | 2.5% | 0.090 | 0.113 | 0.887 | 0.441 | 39.7 | 32.3 |
| 8 | 2.5% | 0.104 | 0.126 | 0.874 | 0.370 | 38.5 | 30.4 |
| 9 | 2.5% | 0.120 | 0.142 | 0.858 | 0.279 | 33.5 | 25.7 |
| 10 | 2.5% | 0.138 | 0.160 | 0.840 | 0.160 | 22.0 | 16.4 |

Where:

Lapse rate = provided

Mortality rate = provided

$q_{x}$ = =1-(1-mortality rate)\*(1-lapse rate)

$p_{x}$ = 1- $q_{x}$ (credit was also given for calculating ${}_tp_{x}$)

Abar = any reasonable attempt at calculating Abar was given full credit. A precise formula was not needed.

DB per \$1,000 = 1,000 \* mortality rate \* Abar

EOY PVFB = DB per \$1,000 / (1.03)^t

Non-Converted Premium = SUM(EOY PVFB) = 280.3

**Converted Premium:**

| Duration (t) | Lapse | Mortality | $q_{x}$(total) | $p_{x}$ | Abar | DB per \$1,000 | EOY PVFB |
|---|---|---|---|---|---|---|---|
| 0 | | | | | 1 | | |
| 1 | 2.5% | 0.042 | 0.066 | 0.934 | 0.690 | 28.8 | 28.0 |
| 2 | 2.5% | 0.048 | 0.072 | 0.928 | 0.668 | 32.3 | 30.5 |
| 3 | 2.5% | 0.056 | 0.080 | 0.920 | 0.642 | 36.0 | 33.0 |
| 4 | 2.5% | 0.065 | 0.088 | 0.912 | 0.611 | 39.6 | 35.2 |
| 5 | 2.5% | 0.075 | 0.098 | 0.902 | 0.573 | 42.9 | 37.0 |
| 6 | 2.5% | 0.086 | 0.109 | 0.891 | 0.527 | 45.2 | 37.9 |
| 7 | 2.5% | 0.099 | 0.122 | 0.878 | 0.469 | 46.4 | 37.8 |
| 8 | 2.5% | 0.114 | 0.137 | 0.863 | 0.396 | 45.3 | 35.7 |
| 9 | 2.5% | 0.132 | 0.154 | 0.846 | 0.300 | 39.6 | 30.4 |
| 10 | 2.5% | 0.152 | 0.173 | 0.827 | 0.173 | 26.3 | 19.5 |

Where:

Lapse rate = provided

Mortality rate = provided \* 1.1

$q_{x}$ = =1-(1-mortality rate)\*(1-lapse rate)

$p_{x}$ = 1- $q_{x}$ (credit was also given for calculating ${}_tp_{x}$)

Abar = any reasonable attempt at calculating Abar was given full credit. A precise formula was not needed.

DB per \$1,000 = 1,000 \* mortality rate \* Abar

EOY PVFB = DB per \$1,000 / (1.03)^t

Converted Premium = SUM(EOY PVFB) = 324.9

Term Conversion Premium = Converted Premium – Non-Converted Premium = 324.9 – 280.3 = 44.6

(ii)

1. Anti-selective behavior: The conversion decision is generally one of self-selection: based only on information known to the policyholder, of which none is known to the insurer. This will increase mortality costs.

2. Company must consider who should bear the cost of conversions: the originating term product or the converted WL product.

### Examiner Report

This question tested the candidates' knowledge of topics related to level term products, including conversion and post-level term experience, premiums, and post-level term optimization. Candidates who did well provided recommendations with justification where asked. Candidates generally did well on parts b and d but struggled with part c.

Candidates generally struggled with part (i) but did well on part (ii).

For part (i), candidates were expected to calculate premium for a converted policy and a non-converted policy separately and calculate the difference as the term conversion premium. Many candidates calculated one premium using the differenced in the converted and non-converted mortality rates as the mortality rate. Many candidates struggled with calculating survival probability incorporating the expected lapse rate. Credit was given to candidates for reasonable attempts at calculating ABAR and death benefit per \$1,000 even if they didn't match the model solution precisely.

For part (ii), candidates who provided 2 or more concerns, one of which must have been related to mortality/anti-selection, were given full credit. Partial credit was given for providing only one concern or for not mentioning mortality/anti-selection of conversions. Examples are provided below but other reasonable responses were accepted for full or partial credit.
