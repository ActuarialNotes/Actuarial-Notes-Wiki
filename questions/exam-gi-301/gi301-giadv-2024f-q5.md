---
id: "gi301-giadv-2024f-q5"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Catastrophe Risk Load"
learning_objective: "Catastrophe Models and Risk Loads"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Catastrophe+Risk+Load
  - Concepts/Shapley+Value
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e7d41694341e4a0e72f280ac202983b84194bb2d74582bdf96744134f11e901d
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2024, Q5, p. 176, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2024, Q5, pp. 236-237, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F24ADVQ05, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F24ADVQ05, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024f-q5.md
---

WXY Insurance is quoting catastrophe insurance renewal premiums for three accounts (AA, BB, CC). WXY calculates catastrophe insurance premiums as the expected loss plus a risk load.

## Part a (1 point)

Explain why using a premium risk load based upon the Marginal Surplus method is problematic.

### Explanation

The Marginal Surplus method uses standard deviation of the risk. The square root operator is sub-additive. This means that the sum of the premiums calculated for each of the three accounts will be less than a premium calculated for the three accounts combined.

### Examiner Report

This question tested a candidate's ability to calculate property catastrophe risk loads based upon Mango's approach. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F24ADVQ05*.

The model solution is an example of a full credit solution.

## Part b (1 point)

WXY decides to use the Shapley Method to calculate premium risk loads.

Each account is exposed to a catastrophic risk that has six possible outcomes as follows:

| Outcome | Probability | Loss to Account AA | BB | CC |
|---|---|---|---|---|
| P | 0.925 | 0 | 0 | 0 |
| Q | 0.031 | 5,200 | 1,100 | 700 |
| R | 0.022 | 7,500 | 4,700 | 5,500 |
| S | 0.014 | 7,700 | 10,300 | 8,000 |
| T | 0.006 | 15,300 | 11,000 | 11,600 |
| U | 0.002 | 25,600 | 11,900 | 16,400 |

WXY will insure the losses to the accounts at a total premium in which the risk load is the variance of the portfolio times the risk load multiplier, λ, with λ set equal to 0.0001.

Calculate the total premium to be received by WXY.

### Explanation

L( J | K ) is the loss for outcome J , portfolio K

$p_{J}$ is the probility of outcome J

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q5-1.png)

Premium = Mean(all) + λ× Variance

## Part c (2.5 points)

Calculate the premium for each account using the Shapley method.

### Explanation

Calculate the premium for each account using the Shapley method. For each account K we have mean and variance as follows:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q5-2.png)

For each account pairing ($K_{1}$, $K_{2}$ ) combined we have:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q5-3.png)

Covariances for each account pairing are calulated

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024f-q5-4.png)

The Shapley values, SV, for each portfolio are calulated as:

SV(AA) = Var(AA) + Cov(AA, BB) + Cov(AA, CC)

SV(BB) = Var(BB) + Cov(AA, BB) + Cov(BB, CC)

SV(CC) = Var(CC) + Cov(AA, CC) + Cov(BB, CC)

Renewal Risk Load (RL) and premium for each account K is:

RL(K ) = SV(K ) × λ

Premium(K ) = Mean(K ) + RL(K )

L(J | AA+BB), L(J | AA+CC), and L(J | BB+CC)

## Part d (0.5 points)

Demonstrate that the Shapley method does not have the problem identified in part (a).

### Explanation

From part (b), the premium for all accounts combined is 4,366.

From part (c), if we sum the premiums across the three accounts ,we get 4,366 (1,811 + 1,283 + 1,272 = 4,366).

The sum of premiums across the accounts is equal to the total portfolio premium. Therefore, it does not have the problem that the Marginal Surplus method has as explained in part (a).

### Examiner Report

The model solution is an example of a full credit solution.
