---
id: "gi301-giadv-2024s-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Aggregate+Loss+Model
  - Concepts/Loss+Corridors
  - Concepts/Sliding+Scale+Commissions
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:71b3560c779cca7e2e8c9ac46cc323c2c588e8eb9395e285f2cd8a4055217815
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q1, pp. 151-152, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q1, pp. 196-198, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ01, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ01, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q1.md
---

A reinsurer is pricing a proportional treaty and is considering various adjustable features to manage profitability.

You are given the following information:

- Aggregate loss distribution:

| Loss in Millions | Cumulative Probability |
|---|---|
| 1 | 0.0526 |
| 2 | 0.2119 |
| 3 | 0.4058 |
| 4 | 0.5815 |
| 5 | 0.7191 |
| 6 | 0.8182 |
| 7 | 0.8855 |
| 8 | 0.9295 |
| 9 | 0.9573 |
| 10 | 0.9746 |
| 11 | 0.9850 |
| 12 | 0.9913 |
| 13 | 0.9949 |
| 14 | 0.9971 |
| 15 | 0.9984 |
| 16 | 0.9991 |
| 17 | 0.9995 |
| 18 | 0.9997 |
| 19 | 0.9998 |
| 20 | 0.9999 |

- Ceding commission is 30%
- Brokerage fees are 5%
- Other Expenses are 2%
- Treaty Premium is 8,000,000

## Part a (1.5 points)

Calculate the probability of a combined ratio of more than 100%.

### Explanation

1. Set up columns for Loss, x, F(x) and p(x). F(x) is the cumulative probability. Then p(x), the probability of x, is the successive differences of the cumulative probability.

2. Set up columns for the reinsurance loss ratio (LR) and the reinsurance combined ratio (CR). The LR(x) is x times one million divided by the reinsurance premium of eight million. The CR(x) is the LR(x) plus the ceding commission (30%) plus brokerage fees (5%) plus other expenses (2%).

3. Find the CR just above and just below 100%, and its associated cumulative probability for the x that produces it.

| Reins. CR | F(x ) |
|---|---|
| 93.3% | 0.7191 |
| 105.8% | 0.8182 |

4. Using interpolation between the two points in step 3 above:

| Reins. CR | F(x ) |
|---|---|
| 100.0% | 0.7726 |

Therefore, the probability is 22.7% ( = 1 – .7726 in % form).

### Examiner Report

This question tested a candidate's ability to analyze aspects of a pricing analysis for a proportional treaty. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ01*.

Note that the question did not indicate whether the loss distribution provided was discreet or continuous. Assuming either form for the distribution was acceptable and would earn full credit if answered correctly with that assumption. The model solution assumes that the loss distribution is continuous. Because of this assumption, x is set to the midpoint of loss amounts. Note that if the assumption was a discrete loss distribution, x would be set to the loss amount.

## Part b (1 point)

You are considering using a loss corridor with the following feature:

Ceding company will reassume 75% of the losses in the loss ratio layer from 60% to 100%.

Calculate the expected loss ratio after the loss corridor.

### Explanation

1. Set up columns for the losses in the loss corridor at x and the associated revised reinsured LR(x).

Losses in the corridor at x equal the maximum of 0% and (LR(x) from part (a) minus 60%) capped at 40% (i.e., the full amount in the corridor from 60% to 100% for LR(x) greater than 100%).

The revised reinsured LR(x) is LR(x) from part (a) minus 75% of the losses in the corridor at x.

2. The expected LR is the sum of the revised reinsured LR(x) times the p(x) from part (a) divided by the sum of p(x) for all x.

The expected LR is 45.0%.

### Examiner Report

This is based upon the assumption from part (a). Using the alternative assumption would provide a different acceptable answer.

## Part c (1.5 points)

You are further considering a sliding scale commission, to apply to loss ratios calculated after the loss corridor. The sliding scale commission has the following features:

- Provisional commission is 30%
- Minimum commission is 15% at a 70% loss ratio
- Commission sliding 1:1 to 25% at a 60% loss ratio
- Commission sliding 0.5:1 to a maximum of 35% at a 40% loss ratio

Calculate the expected combined ratio.

### Explanation

1. Set up columns for the commission at x, (from the sliding scale based upon the revised LR(x) from part (b)) and the revised combined ratio CR(x).

- If the revised LR(x) is less than, or equal to 40%, the commission is 35%
- If the revised LR(x) is greater than, or equal to 70%, the commission is 15%
- If the revised LR(x) is between 60% and 70%, the commission is 15% plus (70% minus LR(x))
- If the revised LR(x) is between 40% and 60%, the commission is 25% plus one half of (LR(x) minus 40%).

The revised reinsured CR(x) is the sum of the revised LR(x) from part (b), the commission at x as determined by the scale (as noted in the bullet points above), brokerage fees (5%) and other expenses (2%).

2. The expected CR is the sum of the revised reinsured CR(x) from step 1 times the p(x) from part (a) divided by the sum of p(x) for all x.

The expected CR is 81.1%.

> [!note] Editor's note
> For loss ratios between 40% and 60% the commission is $25\% + 0.5 \times (60\% - LR)$, not $(LR - 40\%)$. It falls as the loss ratio rises, from 35% to 25%. The SOA's results use the right version.

### Examiner Report

This is based upon the assumption from part (a). Using the alternative assumption would provide a different acceptable answer.

## Part d (1 point)

Assess whether the sliding scale commission is balanced.

### Explanation

The expected commission is the sum of the commission at x from part (c) times the p(x) from part (a) divided by the sum of p(x) for all x.

If the expected commission is approximately equal to the provisional commission, it is balanced.

| Expected commision | 29.1% |
|---|---|
| Provisional commission | 30.0% |
| Difference (%) | -3.02% |

These appear different enough, so the scale may be considered as imbalanced.

### Examiner Report

This is based upon the assumption from part (a). Using the alternative assumption would provide a different acceptable answer.
