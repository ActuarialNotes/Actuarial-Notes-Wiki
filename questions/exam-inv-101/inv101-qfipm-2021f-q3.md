---
id: "inv101-qfipm-2021f-q3"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:64b04b4874e643a2723ccb1f4cff59aaa54aa2ef40b12db455996792e82ce1ed
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q3.md
---

You have been tasked with modelling the defaults for two bonds in an investment portfolio. You decide to use a Gaussian threshold model for N bonds, as follows:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-2.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-5.png)

### Examiner Report

This question tests the candidate's understanding of performance evaluation, as well as the fundamentals underlying benchmarks.

Candidates performed as expected on this section. A handful of candidates confused covariance matrix with a correlation matrix and did not derive the variances of $y_{1}$ and $y_{2}$.

## Part b

Explain the implications of using the simplified model your coworker recommends.

You define a default trigger for your model as follows:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-6.png)

You are also given:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-7.png)

### Explanation

- The coworker's structure has a simplistic pattern in the correlation structure. Both bond obligors depend on the global factor G in the same way.
- The coworker's structure has a common covariance between all state variables.
- My structure has each credit counterparty affected by the global state variable in a different way
- My structure will have 3 parameters that need to be estimated. (If this was extended to include a larger portfolio of N bonds it would lead to N+1 parameters, in this case N=2.) Therefore the simplified model could reduce the computational efforts and statistical power of the estimated parameters.

### Examiner Report

Candidates performed below average on this section. While most candidates could point out the statistical feature of the simplified structure, very few of them successfully highlighted the difference against the original structure in order to explain the implications of using the simplified model.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-8.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-9.png)

### Examiner Report

Candidates performed below average on this question. Approximately half of the candidates successfully defined correlation and worked through covariances, variances, probabilities of correlated Bernoulli random variables to arrive at the answer using:

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-10.png)

### Explanation

From part a) of the question, we know that the correlation of the latent variables is:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-11.png)

### Examiner Report

Candidates performed poorly on this section. Candidates were not able to explain in statistical terms the differences between the correlation of latent variables and of the correlation of default variables. A few even failed to infer from the correlation expressions to conclude they are different.

## Part e

Explain why it would be inappropriate to use this default trigger as defined by your coworker.

### Explanation

Computation of the probability of default is not possible if threshold is

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q3-12.png)

### Examiner Report

Candidates performed as expected on this section. Most candidates were able to articulate the nature of point-probability within a continuous distribution; a few were able to extend this interpretation of the default trigger.
