---
id: "gi301-giadv-2023s-q1"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Reinsurance
  - Concepts/Layer+of+Insurance
  - Concepts/Sliding+Scale+Commissions
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:13ee9a3d0a1e4832efe0b7966191f3c721706cbe5ce1a412de0e21b151f784fb
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2023, Q1, pp. 141-142, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2023, Q1, pp. 184-185, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S23ADVQ1, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S23ADVQ1, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023s-q1.md
---

Your reinsurance company is evaluating a proposed casualty per occurrence excess treaty covering the layer 3,000,000 excess of 1,000,000. The following information has been provided:

| Subject Premium | Underlying Limit | Policy Limit |
|---|---|---|
| 3,000,000 | 0 | 1,000,000 |
| 4,000,000 | 0 | 2,000,000 |
| 5,000,000 | 1,000,000 | 3,000,000 |
| 2,000,000 | 1,000,000 | 2,000,000 |
| 6,000,000 | 0 | 5,000,000 |

| Policy Limit | Increased Limits Factor |
|---|---|
| 1,000,000 | 1.00 |
| 2,000,000 | 1.16 |
| 3,000,000 | 1.28 |
| 4,000,000 | 1.38 |
| 5,000,000 | 1.46 |

The expected loss ratio is 60%.

## Part a (3 points)

Calculate the expected losses in the layer using an exposure rating approach.

### Explanation

For each of the five rows in the table:

Step 1: The coverage starts at the underlying limit and ends at the underlying

limit plus the policy limit.

Step 2: The reinsured layer starts at 1 million plus the underlying limit and

ends at the minimum of 4 million plus the underlying limit and the policy limit plus the underlying limit.

Step 3: The reinsurance exposure factor is [ILF at reinsurance end point – ILF

at reinsurance start point] divided by [ILF at policy end point – ILF at policy start point].

Step 4: Expected loss in layer is the expected loss ratio times the subject

premium times the reinsurance exposure factor.

The sum of the expected loss in layer over the five rows is the total expected loss in layer.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S23ADVQ1*.

This part required understanding how an underlying limit affects the pricing for an excess layer. ILF = increased limits factor.

## Part b (1 point)

You are also evaluating a proportional treaty with a sliding scale commission. You are given the following information:

| Loss Ratio | Probability |
|---|---|
| 40% | 15% |
| 50% | 35% |
| 60% | 25% |
| 70% | 15% |
| 80% | 8% |
| 90% | 2% |

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2023s-q1-1.png)

Calculate the expected technical ratio (loss ratio plus commission ratio) for the treaty.

### Explanation

The commission at each loss ratio (LR) is determined by the sliding scale. The commission "slides" from 30% at a 50% LR to 10% at a 90% LR in which the commission reduces by 0.5% for every 1% incremental increase in LR. The expected technical ratio is the sum over all possibilities of the probability of a LR times the technical ratio (LR plus commission ratio) at that LR.

## Part c (1 point)

Assess whether the sliding scale commission is balanced.

### Explanation

ELR = 57.2% [= 40% × 15% + 50% × 35% + ... + 90% × 2%]

Commission at ELR = 26.4% [using the scale for a 57.2% LR]

Expected commission = 25.7% [= 30% × 15% + 30% × 35% + ... + 10% × 2%]

Yes, the scale is balanced because the expected commission is close to the commission at the ELR.

### Examiner Report

This may be done by comparing the commission at the expected LR (ELR) and the expected commission. In this scenario, these results are reasonably close so one may conclude that the scale is balanced. Because it is not exactly balanced, an answer stating that it is not balanced was also acceptable.
