---
id: "cp351-qfiirm-2022f-q1"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Rank Correlation"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Rank+Correlation
  - Concepts/Copula
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0ff7ed426a6a10ed19f14275fbe72ce811eb5b78eb033952e8661e05aff74070
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.60-61, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.88-89, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM F22 Q1a to Q1c, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2022f-q1.md
---

You work at XYZ insurance company, and they have recently launched an indexed annuity product. Policyholders can choose between one of two indices to link to their product: Index A or Index B. You have been assigned with evaluating the tail risks associated with this product.

In order to measure the concordance between the two indices, you look at the average index price each year over the past 15 years. The sum of the signs over each possible distinct value of i and j > i is 75.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2022f-q1-1.png)

## Part a (0.5 points)

Calculate the sample estimate of Tau for the dataset.

### Explanation

Candidates should calculate Tau using the formula 2/n(n-1) \* 75 = 0.71429

### Examiner Report

Candidates performed as expected on this question.

## Part b (1.5 points)

The Vice President (VP) of Investments uses 20 years of historical data and calculates Tau to be 0.50.

(i) Interpret the difference between your estimate for tau and the VP's estimate after their addition of 5 years to the data set.

(ii) Calculate Theta using the Gumbel copula and the VP's recommended Tau.

### Explanation

The lower value of Tau calculated with the 20 years of information identifies that the indices were less likely to move in the same direction in the past and the relationship of the concordance was not as strong during the additional 5 years as in the 15 years.

For part (ii) the calculation of the Gumbel copula Theta using the Tau would be

1 / (1 – tau) = 2

### Examiner Report

Candidates performed as expected on this question. Most candidates got partial points for part (i) because they did not identify reasons why the tau could have changed. Most candidates received full points for part (ii) by calculating the appropriate tau.

## Part c (2 points)

XYZ's management is concerned about the tail risk of this product line. They have asked you to evaluate the CTE(80) of the Indexed Annuity product using the historical return/loss statistics provided in the table below.

| | Index A | Index B |
|---|---|---|
| Expected Return | 7.5% | 9.5% |
| Standard Deviation | 15% | 20% |
| Index Loss | 500 | 375 |
| Joint Loss | 1035 | |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2022f-q1-2.png)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2022f-q1-3.png)

(i) Calculate the probability that both Index A and B are negative using the Gumbel copula.

(ii) Calculate CTE(80) for Index A and B.

### Explanation

For part (i),

1. Calculate the probability of loss for each index

a. P (A < 0) = 30.85%

b. P (B < 0) = 31.74%

2. Use the Gumbel Copula to calculate the joint loss chance

a. Theta = 2; given

b. EXP {-([-LN(.03085)]^2 + [-LN(.03174)]^2)^(1/2)} = 19.34%

For part (ii),

1. Identify that the joint loss accounts for 19.3% of the value calculated in the CTE (80)

2. Identify that the remaining portion of the CTE (80) calculation comes from when Index A has a loss and Index B does not.

3. Multiply each loss by the respective probability and scale the results out of 100%

CTE[80] = [(.193379)\*(1035) + (.2 - .193379)\*(500)]/.2 = 1017.29

### Examiner Report

Candidates performed poorly on this question. For part (i), candidates that attempted the question generally got full credit. Candidates did lose points for using the log function instead of LN when calculating the probability. For part (ii), few candidates attempted the question, and most did not receive full credit. Candidates failed to identify that the loss associated to Index A but not B would be included in the CTE (80) calculation and instead used an average of both having a loss.
