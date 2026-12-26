---
id: "gi301-giadv-2021s-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Reinsurance Pricing"
learning_objective: "Reinsurance"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Reinsurance+Pricing
  - Concepts/Reinsurance
  - Concepts/Sliding+Scale+Commissions
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f056dd1797d2fbd2924d46a9443302ad7dc0f75374ae6a27045ea857f5cc3cf8
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2021, Q8, pp. 130-131, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2021, Q8, pp. 170-171, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S21ADVQ8, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S21ADVQ8, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021s-q8.md
---

ABC Reinsurance Company is pricing the 2021 renewal of its proportional reinsurance treaty with Ceding Insurance Company.

The treaty losses have the following loss distribution:

| Loss | Probability |
|---|---|
| 0 | 9.16% |
| 40,000 | 14.65% |
| 110,000 | 19.54% |
| 180,000 | 19.54% |
| 250,000 | 15.63% |
| 320,000 | 10.42% |
| 390,000 | 5.95% |
| 400,000 | 5.11% |

The 2021 treaty premium is 331,000.

The treaty has a sliding scale commission:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021s-q8-1.png)

ABC expenses are 8.0% of ceded premium.

## Part a (0.5 points)

Show that with the expected loss ratio of 54.0%, the 2021 treaty profit is 7.0% of ceded premium.

### Explanation

Commission at a 54% loss ratio is 25% + (60% - 54%) = 31%

Profit = 100% - 54% - 31% - 8% = 7%

### Examiner Report

This question required the candidate to respond in Excel for parts (a) through (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (a) through (d) are for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S21ADVQ8*.

## Part b (1.5 points)

Show that using the loss distribution above, the expected 2021 treaty profit is 3.6% of ceded premium.

### Explanation

First compute the commission at each loss amount.

| Treaty Loss | Probability | Loss Ratio | Commission |
|---|---|---|---|
| 0 | 0.0916 | 0.0% | 45.0% |
| 40,000 | 0.1465 | 12.1% | 45.0% |
| 110,000 | 0.1954 | 33.2% | 43.4% |
| 180,000 | 0.1954 | 54.4% | 30.6% |
| 250,000 | 0.1563 | 75.5% | 25.0% |
| 320,000 | 0.1042 | 96.7% | 25.0% |
| 390,000 | 0.0595 | 117.8% | 25.0% |
| 400,000 | 0.0511 | 120.8% | 25.0% |

The expected loss is 53.95%.

The expected commission is 34.45%.

Expected profit = 100% - 53.95% - 34.45% - 8% = 3.59%

## Part c (0.5 points)

State whether or not the sliding scale commission structure is "balanced." Justify your answer.

### Explanation

It is not balanced because the expected loss ratio is close to one end of the commission slide.

## Part d (1 point)

The treaty has a carryforward provision.

The loss ratio on the 2020 treaty was 75.5%.

Recalculate the expected 2021 treaty profit from (b) as a percentage of ceded premium, allowing for the loss ratio in 2020.

### Explanation

The carryforward loss ratio is that in excess of 60%, the top loss ratio in the commission scale slide. Therefore, the carryforward loss ratio adjustment to the commission slide with a 2020 loss ratio of 75.5% is 15.5%.

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2021s-q8-2.png)

| Treaty Loss | Probability | Loss Ratio | Commission |
|---|---|---|---|
| 0 | 0.0916 | 0.0% | 45.0% |
| 40,000 | 0.1465 | 12.1% | 45.0% |
| 110,000 | 0.1954 | 33.2% | 35.6% |
| 180,000 | 0.1954 | 54.4% | 25.0% |
| 250,000 | 0.1563 | 75.5% | 25.0% |
| 320,000 | 0.1042 | 96.7% | 25.0% |
| 390,000 | 0.0595 | 117.8% | 25.0% |
| 400,000 | 0.0511 | 120.8% | 25.0% |

The expected adjusted commission is 31.84%.

Expected profit = 100% - 53.95% - 31.84% - 8% = 6.21%

## Part e (0.5 points)

Another approach to assessing the effect of a carryforward provision is to look at the "long run" of the contract.

State two problems with this approach.

### Explanation

One problem is that the contract may not be renewed in which case there is no "long run" of the contract.

Another problem is that an assessment of the variance over a multiyear period may be complex.
