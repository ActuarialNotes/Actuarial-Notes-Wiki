---
id: "f3pc-an-027"
exam: "Exam F3PC"
topic: "Specific Risk"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Specific+Risk
  - Concepts/Risk+Diversification
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:31d8e8009a6163e13fc751bab483d0e8cb25e505c98aacd448715a27e3be8693
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), paragraphs 5.16-5.18, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-027.md
---

Every share an insurer can buy has a common standard deviation of 10%, which is the same for all shares, and an independent specific standard deviation of 30%. The insurer invests equal amounts in $n$ shares.

## Part a (3 points)

Calculate the standard deviation of the portfolio's return for 1, 25 and 100 shares.

### Explanation

$$\sigma_P = \sqrt{0.10^2 + \frac{0.30^2}{n}}$$

- $n = 1$: $\sqrt{0.01 + 0.09} = 31.6\%$.
- $n = 25$: $\sqrt{0.01 + 0.0036} = 11.7\%$.
- $n = 100$: $\sqrt{0.01 + 0.0009} = 10.4\%$.

## Part b (2 points)

Find the smallest number of shares that keeps the standard deviation at or below 11%.

### Explanation

$$0.01 + \frac{0.09}{n} \le 0.11^2 = 0.0121 \quad\Rightarrow\quad n \ge \frac{0.09}{0.0021} = 42.9$$

The insurer needs **43** shares.

## Part c (2 points)

The investment manager asks for approval to hold 1,000 shares to bring the standard deviation below 9%. Respond.

### Explanation

It cannot be done by adding shares. As $n$ grows, the standard deviation falls towards the common part, 10%, and never below it. From 100 shares to 1,000 the gain is only from 10.4% to about 10.0%.

To get below 9%, the insurer must reduce the common risk. It could hold fewer shares and more bonds, hedge the market, or add assets that do not share the same common risk.
