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
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4be242acdfacbd04745e2642542a5835565e17f75f8ba58e6c9d645945711873
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 89-92, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 122-125, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs S22 Q2b(ii), S22 Sol Q2b(ii), S22 Q2c(i), S22 Sol Q2c(i), sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE FD case study for this sitting, the sections the question names, sha256:7585327f409779b88518efae7425bcae3308f7e7513ba6a0dc03017c88307a13 — https://www.soa.org/globalassets/assets/files/edu/2022/fall/exams/spring-2022-exam-cfefd-case-study.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2022s-q2.md
---

**Question 2 pertains to the Case Study.**

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2022/fall/exams/spring-2022-exam-cfefd-case-study.pdf)

*Part (e) is no longer on this exam and left out.*

## Part a (1 point)

Describe the steps of hold-out sampling.

### Explanation

1) Split out the data into training, validation, and test sets

2) Train the model using the training data set

3) Use a validation set to avoid overfitting (not necessary for full credit)

4) Use the test set to evaluate model performance

### Examiner Report

This question tests the candidate's ability to calculate and understand the meaning of a confusion matrix in relation to Snappy's underwriting model. It further tests the candidate's ability to relate precision and recall rates to Snappy's underwriting model/strategy as well as an alternative model.

To get full marks, Snappy needed to be incorporated into the solutions.

Most candidates received at least half of the grading marks on part (a)

## Part b (2 points)

You are asked to evaluate the performance of Snappy's artificial intelligence (AI) software used for underwriting (Case Study section 7.1.2). You are given the following information:

- The sample size is 10,000 applications.
- The misclassification rate is 45%.
- 20% of applicants are rejected.
- 60% of rejected applicants should have been rejected.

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
