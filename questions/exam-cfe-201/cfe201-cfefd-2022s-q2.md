---
id: "cfe201-cfefd-2022s-q2"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
  - Concepts/Business+Risk
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cf280d8501e3c961168fe4a6435de4f85d31a0ffda78233fa4d9bf8e2ae5d9e7
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2022s-q2.md
---

**Question 2 pertains to the Case Study.**

[The SOA's case study for this sitting](https://www.soa.org/49af5b/globalassets/assets/files/edu/2022/fall/exams/spring-2022-exam-cfefd-case-study.pdf)

## Part a (1 point)

Describe the steps of hold-out sampling.

### Explanation

1) Split out the data into training, validation, and test sets

2) Train the model using the training data set

3) Use a validation set to avoid overfitting (not necessary for full credit)

4) Use the test set to evaluate model performance

### Examiner Report

This question tests the candidate's ability to calculate and understand the meaning of a confusion matrix in relation to Snappy's underwriting model. It further tests the candidate's ability to relate precision and recall rates to Snappy's underwriting model/strategy as well as an alternative model. Finally, the question tested a high-level understanding of symptomatic and systemic cyber risk for Snappy.

To get full marks, Snappy needed to be incorporated into the solutions.

Most candidates received at least half of the grading marks on part (a)

## Part b (2 points)

You are asked to evaluate the performance of Snappy's artificial intelligence (AI) software used for underwriting (Case Study section 7.1.2). You are given the following information:

- The sample size is 10,000 applications.
- The misclassification rate is 45%.
- 20% of applicants are rejected.
- 60% of rejected applicants should have been rejected.

2. Spring 2022 Continued

(i) Describe the four outcomes of the confusion matrix for the AI software.

(ii) Construct the confusion matrix. Show your work.

### Explanation

(i)

True Positive (TP): The application is accepted by the model when the target indicates it should be accepted.

True Negative (TN): The application is rejected by the model when the target indicates it should be rejected.

False Positive (FP): The application is accepted by the model when the target indicates it should be rejected.

False Negative (FN): The application is rejected by the model when the target indicates it should be accepted.

(ii)

| | | Prediction | |
|---|---|---|---|
| | | Approve | Reject |
| Target | Approve | 4,300 | 800 |
| | Reject | 3,700 | 1,200 |

FN = 10,000 x .2 x (1-.6) = 800

TN = 10,000 x .2 x .6 = 1,200

FP = 10,000 x .45 – 800 = 3,700

TP = 10,000 – 800 – 1,200 – 3,700 = 4,300

### Examiner Report

Most candidates received at least 2 of the 6 grading marks. Points were awarded for labeling target/prediction and approve/reject appropriately, which almost all candidates received credit. Order did not matter, or the exact words used if they made sense. Each calculation was worth a grading mark. The table below received full credit.

## Part c (2 points)

(i) Calculate precision and recall rates based on the confusion matrix from (b)(ii). Show your work.

(ii) Evaluate the performance of the AI software as a simplified underwriting software, using the precision and recall rates calculated in (c)(i). Justify your answers.

2. Spring 2022 Continued

### Explanation

(i) Precision Rate = TP/(TP+FP) = 4,300/(4,300 + 3,700) = 53.75%

Recall Rate = TP/(TP + FN) = 4,300/(4,300 + 800) = 84.31%

(ii) The precision rate captures how often, when a model makes a positive prediction, the prediction turns out to be correct. Snappy has a precision threshold of 50%, so any rate above that level is acceptable. Because the precision rate is almost 54%, Snappy should be happy with the model's performance.

The recall rate is the percentage of approvals that are identified as approved by the model. A recall rate of over 84% is very good. Given that Snappy wants to "make the sale every time" they would prefer an even higher recall rate, i.e., the model should ideally reject even less than 800 of the 5,100 policies that should have been accepted.

### Examiner Report

Because the formulas were straightforward, there was no partial credit. Each of the precision and recall rates were worth points. If the values in the confusion matrix were incorrect, grading marks were awarded if the formulas were used properly with the wrong numbers.

In part ii, the evaluation of Snappy's software utilized the calculated values in part i. Credit was given for logical arguments consistent with Snappy's objectives.

## Part d (2 points)

A commercial underwriting software has a precision rate of 90% and recall rate of 35%.

Assess whether Snappy should buy the commercial underwriting software or keep using their current artificial intelligent software.

### Explanation

The software should emphasize capturing the acceptable cases and minimizing rejecting acceptable cases based on Snappy's motto of "make the sale every time!" A high recall rate is most suited to achieve this goal. Because the recall rate is so low on the commercial software, Snappy should continue to use their own software. The much higher precision rate of the commercial software compared to Snappy's system does not outweigh its much lower recall rate.

### Examiner Report

Similar to part c.ii, credit was given for logical arguments consistent with Snappy's objectives.

## Part e (1 point)

Evaluate Snappy's symptomatic and systemic cyber risk vulnerabilities for each of the underwriting software that Snappy is considering:

(i) Snappy's current artificial intelligence software

(ii) The commercial underwriting software

### Explanation

(i) Symptomatic risk: Snappy would have symptomatic vulnerabilities if there are software weaknesses exploitable by outside parties.

Systemic risk: Snappy is unlikely to have systemic risk as its software is proprietary and is not connected to a third party.

(ii) Symptomatic risk: Snappy still has symptomatic risk if hackers can exploit a weakness in Snappy's systems that does not impact other users of the commercial underwriting software.

Systemic risk: Snappy has exposure to this risk if there is a software problem affecting all clients of the commercial software company.
