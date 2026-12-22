---
id: "cp351-qfiirm-2024f-q4"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Copula"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Copula
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e340022152790b39c29d7b582cea174defaac78edca2c067b2b457a0692e7ba1
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024f-q4.md
---

You are studying risk modeling techniques, including copulas.

## Part a (1 point)

Describe two advantages of using copulas.

### Explanation

Possible answers include:

- Copulas are useful for modeling dependent risks
- Copulas can be used to create multivariate distributions when the marginal distributions are not in the same family. In risk management this bottom-up capability can be very useful. It allows us to use copulas to bring together the risks from different parts of the firm, to generate a firm-wide model.
- A copula may be used to bring together the individual loss distributions, to create a model of the joint distribution of aggregate losses from all lines of business across the enterprise.

### Examiner Report

Most candidates received full credit on this part by providing two advantages with some explanation.

## Part c (0.5 points)

A colleague is modeling joint risks and suggests using a multivariate normal distribution is appropriate when the marginal distributions are normally distributed.

Critique your colleague's suggestion.

### Explanation

Marginal normal distributions do not necessarily imply that the joint distribution has a multivariate normal distribution.

### Examiner Report

To receive full credit on this part, candidates had to correctly identify the weakness in the colleague's suggestion.

## Part d (1.5 points)

Describe two tests to determine if the multivariate normal distribution is appropriate.

### Explanation

Use the Jarque-Bera Test to determine if each marginal distribution is normally distributed. Each marginal must be tested. Test statistic involves skewness and kurtosis and the test statistic has a chi-square distribution with 2 degrees of freedom.

Follow up using Mardia's test on joint multivariate samples. Test statistics based upon empirical multivariate measures of skewness and kurtosis. There are two test statistics, one follows a chi-square distribution and the other follows a standard normal distribution.

### Examiner Report

Few candidates were able to identify two tests and describe them in enough detail to receive full credit for this part.

## Part e

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024f-q4-1.png)

copula.

### Explanation

Possible properties include:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024f-q4-2.png)

### Examiner Report

Candidates struggled to identify three properties of the Archimedean copula.
