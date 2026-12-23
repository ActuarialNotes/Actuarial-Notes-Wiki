---
id: "inv101-qfiirm-2024s-q4"
exam: "Exam INV-101"
originally_exam: "Exam QFIIRM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fa804f0caaddb03de11f64a8495eedef43cfa7ee45136521865dd41387d49dc6
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfiirm-2024s-q4.md
---

To assess credit risk associated with a portfolio consisting of bonds issued by two companies, A and B, you have been tasked with investigating the probability distribution for the number of defaults:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfiirm-2024s-q4-1.png)

## Part a

Describe two reasons why default events are not expected to be independent.

Your manager recommends using a binomial-mixture model to address the lack of independence. Specifically, she suggests making the default probability dependent on a common latent random variable Z distributed uniformly over the interval (0, 1).

Moreover, defaults are assumed to be conditionally independent given Z . The conditional default probability for each company is given:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfiirm-2024s-q4-2.png)

### Explanation

52

Candidates performed well on identifying systematic risk as a reason but did not identify a second reason.

There may exist important industry interlinkages between specific credit obligors. Consider, for example, supply-chain relationships or competition. Poor performance could, therefore, lead to a deterioration or an improvement of other possible credit counterparts.

We should also expect shared regional or country risk exposures and, in the most general sense, common exposure to global economic conditions. If a particular region, country, or the entire planet faces difficult macroeconomic conditions, we should expect to observe correlation in degradation of creditworthiness and, ultimately default.

### Examiner Report

This question tests candidates' knowledge on evaluating and applying credit risks model. To receive full credit, candidates needed to provide support for their analysis.

## Part b

Calculate the probability of experiencing one or more defaults within the portfolio under the binomial-mixture model.

### Explanation

First, the unconditional zero default probability can be calculated via

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfiirm-2024s-q4-3.png)

### Examiner Report

Candidates did not do well for this question. Most were not able to correctly identify the need for taking the expected value of Z^2. Candidates received partial credits for identifying probability of one or more defaults as 1 – probability of zero defaults.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfiirm-2024s-q4-4.png)

### Explanation

53

The unconditional covariance of default indicators under the binomial-mixtures model is computed via

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfiirm-2024s-q4-5.png)

### Examiner Report

Candidates had mixed performance on this question. Candidates received partial credits for identifying that the covariance equal to the variance of Z.

## Part d

Describe the difference between the probability of non-zero default obtained from the independence and binomial-mixture models.

Spring 2025 Exam

### Explanation

The independence model yields a higher probability of non-zero defaults. This order is attributed to the positive dependencies observed among default events in the binomial-mixture model, as computed in question (b). Positive dependence implies that counterparties' default statuses are more likely to align. Consequently, the probability of non-zero defaults is higher under the independence model (1-1/4=3/4) , in comparison with that under the binomial-mixture model (1-1/3=2/3) .

54

### Examiner Report

Candidates did poorly on this question. Most candidates believed that the probabilities of non-zero defaults for binomial-mixture models were higher than independence because the probability of both companies defaulting is higher, but the probability of both companies not defaulting together is higher as well so the probability of overall non-zero defaults is lower.
