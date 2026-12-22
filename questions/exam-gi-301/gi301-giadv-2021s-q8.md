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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:74a29bf6096fed6efd123ae758879e28549760854c09be49f75046684c775372
  sources: []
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
