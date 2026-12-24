---
id: "gi301-giadv-2020f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Catastrophe+Risk+Load
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:060d7e821ef17da8cdb60cac12f8ceb2514e81ad8d2813c34b52c2595e588823
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q5, p. 168, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q5, pp. 220-221, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F20ADVQ5, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F20ADVQ5, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q5.md
---

Big Reinsurance Company (BRC) is renewing two accounts, X and Y, each of which is exposed to three independent claim events, 1, 2 and 3. You are given the following information:

| Event (i) i | p(i) | Loss for Account X | Y |
|---|---|---|---|
| 1 | 1% | 20,000 | 5,000 |
| 2 | 2% | 10,000 | 8,000 |
| 3 | 4% | 5,000 | 2,000 |

- p(i) represents the probability of Event i.
- The risk load multiplier, λ, is 0.000024.

Responses for all parts of this question are to be provided in the Excel spreadsheet.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F20ADVQ5*.

## Part a (2 points)

Calculate the renewal risk load for each account using the Marginal Variance method.

### Explanation

- The risk load for each account is the account marginal variance times λ.
- Account marginal variance is the total variance less the variance of the other account.
  - Var(X+Y) = $\Sigma _{i}$ Var($X_{i}$+$Y_{i}$) = $\Sigma _{i}$ $(X_{i}+Y_{i})^{2}$ × p(i) × (1-p(i)) = 14,419,500
  - Var(X) = $\Sigma _{i}$ Var($X_{i}$) = $\Sigma _{i}$ $(X_{i})^{2}$ × p(i) × (1-p(i)) = 6,880,000
  - Var(Y) = $\Sigma _{i}$ Var($Y_{i}$) = $\Sigma _{i}$ $(Y_{i})^{2}$ × p(i) × (1-p(i)) = 1,655,500
  - X marginal variance = 14,419,500 – 1,655,500 = 12,764,000
  - Y marginal variance = 14,419,500 – 6,880,000 = 7,539,500
- X renewal risk load = 12,764,000 × λ = 306.34
- Y renewal risk load = 7,539,500 × λ = 180.95

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F20ADVQ5*.

## Part b (0.5 points)

Demonstrate that the Marginal Variance method is not renewal additive.

### Explanation

- Risk load for both accounts combined = 14,419,500 × λ = 346.06
- The risk load from account X plus the risk load from account Y = 487.28
- The risk load for both accounts combined does not equal the sum of the risk loads for each account.

## Part c (1.5 points)

BRC is considering using the Covariance Share method to calculate risk loads. The shared covariance of each event will be allocated to each account in proportion to its loss for that event.

Calculate the risk load for each account using the Covariance Share method.

### Explanation

For each event (i) calculate:

- Covariance to share as Cov(i) = Var($X_{i}$+$Y_{i}$) - Var($X_{i}$) - Var($Y_{i}$)
- X-share of Cov(i) = Cov(i) × $X_{i}$ / ($X_{i}$ + $Y_{i}$)
- Y-share of Cov(i) = Cov(i) × $Y_{i}$ / ($X_{i}$ + $Y_{i}$)

X risk load = λ × $\Sigma _{i}$ [Var($X_{i}$) + X-share of Cov(i)] = 258.12

Y risk load = λ × $\Sigma _{i}$ [Var($Y_{i}$) + Y-share of Cov(i)] = 87.95
