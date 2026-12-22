---
id: "cfe201-cfefd-2023f-q7"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bf8f815e2bab92edf2ebb7ee2666c6e5a5a8b2e1f506439f40ef9d99fe16aa3c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2023f-q7.md
---

Company XYZ has recently implemented a new predictive model, which is designed to better predict lapse behavior of policyholders.

## Part a (1 point)

Define the following terms:

I. Descriptive features

II. Prediction subject

7. Fall 2023 Continued

### Explanation

Descriptive features refer to variables or characteristics of a system or data set that can be used to make accurate predictions or forecasts about future outcomes.

The prediction subject refers to the specific target or outcome that a predictive model aims to predict. It is the variable or attribute of interest for which the predictive model is designed to make predictions or forecasts.

### Examiner Report

In general, most candidates did well on this question. Most candidates can define the terminologies, perform the calculation, and provide evaluation correctly. Some candidates didn't perform the calculation correctly due to the incorrect formula been used.

Candidates did well on this question. Most candidates would be able to provide definitions of descriptive features and prediction subject correctly.

## Part b (2 points)

You are asked to review the new model's performance. A table containing the predicted results in the last month is provided below.

| | | Prediction | |
|---|---|---|---|
| | | Lapse | Do not lapse |
| Target | Lapse | 5,445 | 433 |
| | Do not lapse | 907 | 17,899 |

(i) Calculate the precision and recall based on the table provided. Show your work.

(ii) Evaluate the model performance. Justify your answers.

### Explanation

From the SOA's solutions workbook, tab *F23 Sol Q7b*:

Fall 2023 Question 7 (b) Solution

Precision: =TP/(TP+FP)

Precision: 0.8572103275

Recall: =TP/(TP+FN)

Recall: 0.9263354883

Precision captures how often, when a model makes a positive prediction, this prediction turns out to be correct. Recall tells us how confident we can be that all the instances with the positive target level have been found by the model. Both precision and recall values are high (85.7% and 92.6% respectively), indicating that the predictive model is doing a great job on determining if a policyholder will lapse or not

### Examiner Report

Candidates did well on this question. Most candidates would be able to calculate the precision and recall correctly, and evaluate the model with the calculated results. Candidates need to use the precision and recall calculated from part i to evaluate the model, and explain the meaning of precision and recall in order to get full credits.

## Part c (2 points)

Senior management is concerned about how stable this model would be over a long period of time.

(i) Assess the reliability of a predictive model over time.

(ii) Propose two ways to address the concern from senior management.

### Explanation

Predictive models are based on the assumption that the patterns learned in the training data will be relevant to unseen instances that are presented to the model in the future. However, the data is not constant as time passed by. In that case, ongoing validation is need after a model is deployed.

Following are some methods can be used to monitor the model:

1. Monitoring changes in performance measures

2. Monitoring model output distribution changes

3. Monitoring descriptive feature distribution changes

### Examiner Report

Candidates did well on this question. Most candidates would be able to point out that predictive models would go stale over time, and explain why this is happening. Most candidates could provide 2 valid methods for monitoring. Some candidates got partial credits if only 1 method was provided.
