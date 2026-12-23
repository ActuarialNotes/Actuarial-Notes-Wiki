---
id: "gi301-giadv-2024s-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6fc4b48a6a9dcbcc8e17c6a3ad6ce85d734988c98b19fe47029cf8c00a50c666
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q5, p. 175, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q5, pp. 234-235, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ05, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ05, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q5.md
---

A reinsurance company is renewing three accounts, X, Y and Z, each of which is exposed to three possible claim events, 1, 2 and 3, which are independent of each other.

| Event (i) i | p(i) | Loss for Account X | Y | Z |
|---|---|---|---|---|
| 1 | 0.5% | 40,000 | 20,000 | 10,000 |
| 2 | 1.1% | 20,000 | 10,000 | 5,000 |
| 3 | 2.1% | 5,000 | 1,000 | 500 |

- p(i) represents the probability of event i.
- The risk load multiplier, λ, equals 0.000024.

## Part a (3.5 points)

Calculate the renewal risk load for each account using the following methods:

(i) Marginal Variance

(ii) Shapley

### Explanation

(i) Marginal Variance

For each account j, the variance is equal to the sum over the events of

$\mathrm{Loss}_{j}$(i$)^{2}$ × p(i) × [1 - p(i)].

For the three accounts combined, the variance is calculated in a similar manner. For each account, the marginal variance is the variance for the three accounts

combined minus the sum of the variance for the other two accounts.

For each account, the risk load is the marginal variance for the account times λ.

(ii) Shapley

Create a variance-covariance matrix for the three accounts as follows:

For each cell (j, k) in the 3×3 matrix representing account j and account k the value is the sum over events i of $\mathrm{Loss}_{j}$(i) × $\mathrm{Loss}_{k}$(i$)^{2}$ × p(i) × [1 - p(i)].

For each account, the Shapley value is the sum of its variance and the covariances

with the other two accounts (i.e., sum of the account column)

For each account, the risk load is the Shapley value for the account times λ.

> [!note] Editor's note
> Two corrections. In (i), the variance subtracted is that of the other two accounts combined, which includes the covariance between them. In (ii), a covariance multiplies the two losses once each, so $\text{Loss}_k(i)$ should not be squared.

### Examiner Report

This question tested a candidate's ability to calculate property catastrophe risk loads based upon Mango's approach. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ05*.

Note that the events are independent when calculating variance for the accounts.

## Part b (0.5 points)

Demonstrate that the Shapley method is renewal additive.

### Explanation

Calculate the variance for the three accounts combined as follows:

For each event i, the loss, L(i) is the sum of the losses for each account. The variance for the three accounts combined is equal to the sum over the

events i of Loss(i$)^{2}$ × p(i) × [1 - p(i)].

The risk load for the three accounts combined is the variance for the three

accounts combined times λ.

Add the risk load for the three accounts from the Shapley method.

These two risk load amounts should be equal which demonstrates that the Shapley

method is renewal additive.
