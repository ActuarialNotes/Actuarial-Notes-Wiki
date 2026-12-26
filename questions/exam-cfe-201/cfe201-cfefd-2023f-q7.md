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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f7c9f1a697d62778edf1582365fdb25550417dfb0d92ed4249598061ac4cfa6
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 50-52, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 67-68, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs F23 Q7b, F23 Sol Q7b, sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2023f-q7.md
---

Company XYZ has recently implemented a new predictive model, which is designed to better predict lapse behavior of policyholders.

## Part a (1 point)

Define the following terms:

I. Descriptive features

II. Prediction subject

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

(i) Precision = TP/(TP+FP) = 0.85721

Recall = TP/(TP+FN) = 0.92634

(ii) Precision captures how often, when a model makes a positive prediction, this prediction turns out to be correct. Recall tells us how confident we can be that all the instances with the positive target level have been found by the model. Both precision and recall values are high (85.7% and 92.6% respectively), indicating that the predictive model is doing a great job on determining if a policyholder will lapse or not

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
