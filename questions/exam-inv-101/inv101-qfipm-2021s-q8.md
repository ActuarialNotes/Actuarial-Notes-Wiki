---
id: "inv101-qfipm-2021s-q8"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c7daa40e60e1cf6badc84c7544c2347dc78c2e7848f5889d1c2668ab45782e66
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021s-q8.md
---

You are asked to model losses due to defaults on a bond portfolio consisting of 1000 obligors with a total par value of 2 billion. You decide to model the losses using a one-

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-2.png)

## Part a

Describe any simplifying assumptions or insights required in order for this approximation to be valid.

You decide to use your analytic approximation with an assumption that the probability of default for any obligor in the portfolio is 1%.

### Explanation

- The probability of default is the same for each obligor or the portfolio is homogenous.
- Each obligor in the portfolio has the same exposure, recovery, and loss given default. The portfolio is infinitely grained.
- p(G) is strictly a decreasing function of G, decreases in G will lead to increased probability of default.
- The target variable, number of defaults in the portfolio, is redefined from Dn to Dn\*=Dn/N , which is the proportion of defaults in the portfolio.

### Examiner Report

This question tests the candidates understanding of one-factor Guassian Vasicek limit loss models.

Candidates performed below average on this part. Candidates that identified and briefly described each of the points mentioned below received full credit. Most candidates received some credit for describing only the first and second bullets.

## Part b

Calculate the probability that the number of defaults for the portfolio is less than or equal to 15, using your analytic approximation.

You decide to revise your model and modify the latent variable for each obligor in the Gaussian threshold model to the following:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-4.png)

### Examiner Report

Candidates performed poorly on this part. Most candidates did not receive credit for using an incorrect formula, Many candidates that used the correct formula received full credit.

## Part c

Describe drawbacks of this revised model.

You are given the following facts:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-5.png)

### Explanation

- The gamma distribution lacks a power tail
- The model lacks positive tail dependence.
- The models are not analytically tractable.
- Require specialized functions and large number of computations, slowing determination of risk measures
- The models are not popular and do not appear often in the academic literature

### Examiner Report

Candidates performed below average on this part. Most candidates received partial credit for identifying one or two drawbacks. Those candidates that identified at least four of the points mentioned below received full credit.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021s-q8-7.png)

### Examiner Report

Candidates performed poorly on this part. Some candidates did not utilize the information provided on the kurtosis and received no credit. Those Candidates that recognized the correct formula and were successfully able to solve for the answer received full credits.
