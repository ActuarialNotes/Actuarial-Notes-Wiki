---
id: "gi301-giadv-2022s-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a55d65a9eb0fd0f4d4f924fca55df4916fdfadaeac16018b8a1e8317890affa7
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2022, Q5, p. 171, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2022, Q5, pp. 226-228, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S22ADVQ5, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S22ADVQ5, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022s-q5.md
---

An insurer is renewing two portfolios of business, A and B, each of which is exposed to six independent loss events as follows:

| Event(i) | p(i) | Loss to Portfolio A | Loss to Portfolio B |
|---|---|---|---|
| 1 | 0.010 | 1,350,000 | 250,000 |
| 2 | 0.005 | 2,575,000 | 1,795,000 |
| 3 | 0.004 | 3,210,000 | 475,000 |
| 4 | 0.015 | 450,000 | 850,000 |
| 5 | 0.006 | 225,000 | 3,420,000 |
| 6 | 0.003 | 1,985,000 | 6,155,000 |

- p(i) represents the probability of event i.
- The risk load multiplier, λ, is 2.4 × $10^{-7}$.

## Part a (1.5 points)

Calculate the following for each portfolio and for the two portfolios combined:

(i) Expected losses

(ii) Variance of losses

(iii) Coefficient of variation

### Explanation

- Expected losses = the sum over i of p(i) times the loss to the portfolio for i
- Variance (Var) of losses = the sum over i of p(i) times (1 – p(i)) times the square of the loss to the portfolio for i
- Coefficient of variation = the square root of the variance of the losses divided by the expected losses

| | Portfolio A | Portfolio B | Portfolio A+B |
|---|---|---|---|
| (i) Expected losses | 53,270 | 65,110 | 118,380 |
| (ii) Var of losses | 107,160,721,750 | 211,290,600,250 | 476,840,776,600 |
| (iii) CoV | 615% | 706% | 583% |

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S22ADVQ5*.

## Part b (3 points)

Calculate the renewal risk load by portfolio using each of the following methods:

(i) Marginal Variance

(ii) Shapley

(iii) Covariance Share

### Explanation

For (i), Risk Load = λ× Change in Var

- Change in Var for A is Var for A+B minus Var for B
- Change in Var for B is Var for A+B minus Var for A

| | A | B |
|---|---|---|
| Change in Var | 265,550,176,350 | 369,680,054,850 |
| Risk Load | 63,732 | 88,723 |

For (ii), Risk Load = λ× Shapley Value

- Shapley Value for A is the Var for A plus the Covariance of A and B
- Shapley Value for B is the Var for B plus the Covariance of A and B
- Covariance of A and B is the sum over i of loss to A for i times loss to B for i times p(i) times (1 – p(i))

| Covariances | A | B |
|---|---|---|
| A | 107,160,721,750 | 79,194,727,300 |
| B | 79,194,727,300 | 211,290,600,250 |
| | A | B |
| Shapley Value | 186,355,449,050 | 290,485,327,550 |
| Risk Load | 44,725 | 69,716 |

For (iii), Risk Load = λ× (Var + Covariance to Share)

- Covariance to Share for A is the sum over i of Covariance(i) times loss to A for i / loss to A+B for i
- Covariance to Share for B is the sum over i of Covariance(i) times loss to B for i / loss to A+B for i

| | A | B |
|---|---|---|
| Var + Cov to Share | 172,783,414,690 | 304,057,361,910 |
| Risk Load | 41,468 | 72,974 |

## Part c (0.5 points)

Demonstrate for each method in part (b) whether or not the risk load is renewal additive.

### Explanation

The risk load for the portfolio of A and B combined is λ× Var for A and B combined = λ× 476,840,776,600 = 114,442.

For the Marginal Variance method, the total renewal risk load = 63,732 +

88,723 = 152,455. This does not equal the risk load for the portfolio of A and B combined, so the method is not renewal additive.

For the Shapley method, the total renewal risk load = 44,725 + 69,716 = 114,442. This equals the risk load for the portfolio of A and B combined, so the method is renewal additive.

For the Covariance Share method, the total renewal risk load = 41,468 +

72,974 = 114,442. This equals the risk load for the portfolio of A and B combined, so the method is renewal additive.
