---
id: "inv101-qfipm-2021f-q11"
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
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:60257b0d7597c2063df8cf5d7e2fab122ccd90022c3c1e2dcaac6d8abffa9fda
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q11.md
---

You have been asked to build a credit risk model for a portfolio of n obligors. You decide to use the one-factor CreditRisk+ model as described in Bolder, with the parameterization introduced by Wilde where:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q11-1.png)

## Part a (1 point)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q11-2.png)

### Explanation

$\omega _{0}$+ $\omega _{1}$ = 1

(ii) Explain ω0, ω1 and S using the general ideas of the CAPM framework.

**Commentary on Question:**

Candidates performed above average on this question. Candidates didn't mention all three factors received partial credit.

w0 is the idiosyncratic risk factor loading, w1 is the systematic risk factor loading, and we can think of S as common economic factor, a large outcome scales up the default probability for all obligors.

### Examiner Report

This question tests the concept of credit risk mixture models and its significance in risk calculation.

Overall, candidates performed as expected on this question. Some left parts of this question blank.

The candidates performed brilliantly on this section. Candidates that identified the sum of ω0 and ω1 equals to 1 received full credit.

## Part b (1 point)

Describe how the CreditRisk+ model in part (a) addresses one major shortcoming of binomial- and Poisson-mixture models.

You notice that your portfolio can be logically classified into 3 main groups, each having a different probability of default: A, B, and C. You further assume that S follows a gamma distribution Γ (a=0.01, b=0.01). You are given the following additional information:

| Group | A | B | C |
|---|---|---|---|
| Expected Probability of Default | 5% | 10% | 15% |

The correlation of defaults between groups A and B is 50%

### Explanation

- One major shortcoming of all of binomial- and Poisson- mixture models is, all obligors are forced to share a common default probability and thus information on individual creditworthiness is lost.
- With the CreditRisk+ mentioned in (a), instead of a common, portfolio wide unconditional default probability of p, this approach allows each obligor to, in principle, have its own characterization of its creditworthiness.

### Examiner Report

The candidates performed as expected on this section. They either received close to full credit or none. Candidates who identified the shortcoming and explained how the CreditRisk+ model handles it received full credit. The candidates must mention the individual creditworthiness to get full marks.

## Part c

Calculate each of the following:

(i) The percentage of default probability that can be explained by this classification

(ii) The variance of conditional default probability for C

(iii) The variance of S

After some analysis, you decide to use a multi-factor version of the CreditRisk+ model instead of the one-factor version.

### Explanation

(i) The percentage of default probability that can be explained by this classification

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q11-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q11-4.png)

### Examiner Report

Overall, the candidates performed as expected on this section. Many candidates left the first part blank. Among the candidates that answered the part, some candidates applied the correct formulas but did the calculation wrong. A few candidates correctly calculated the ω1, but did not realize ω0 is the final answer. The candidates performed as expected on the second part. Many candidates answered third part correctly.

## Part d

Describe critical assumptions that are needed for the multi-factor version of the model.

### Explanation

- The first step is to add additional systematic factors S=[S1I...Sk]
- A critical assumption is that each Sk is independent, and given S, each default event is also independent.

### Examiner Report

Candidates performed below average on this section. Most candidates were able to provide some assumptions that are needed but not all of the critical ones.
