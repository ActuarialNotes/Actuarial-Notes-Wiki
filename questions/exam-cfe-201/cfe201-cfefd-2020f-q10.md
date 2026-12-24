---
id: "cfe201-cfefd-2020f-q10"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c95aecf0c3821af99fecceacc161bd4f55a954de1bbc5978e24cbf99e9f6639c
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 156-161, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 233-236, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2020f-q10.md
---

ABC Credit Card Company (ABC) wants to speed up its credit limit review by introducing a predictive model. Current practice is to manually review each customer's credit, which takes one business day. ABC's goals are to reduce average review time by 50% and to achieve 90% average class accuracy.

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

ABC selected a portion of historical data to train a binary predictive model to categorize customers as either "Premier" or "Standard".

Below is the resulting confusion matrix when the remaining historical data are run through the predictive model as well as an estimated relative profit table based on historical data.

**2-Class Confusion Matrix**

| Target ('000) | Prediction ('000) Premier | Prediction ('000) Standard | Recall |
|---|---|---|---|
| Premier | 120 | 5 | 0.96 |
| Standard | 16 | 20 | 0.56 |
| Precision | 0.88 | 0.8 |  |

**Profit Matrix per Customer**

| Target ('000) | Prediction ('000) Premier | Prediction ('000) Standard |
|---|---|---|
| Premier | 100 | -100 |
| Standard | -750 | 50 |

If the 2-class model is accepted, customers will receive results instantaneously.

ABC's CEO reviews the results and states: "The model results look great. Our main concern should be the accuracy of the Premier category because it is the most profitable and we have over three times as many customers in this category as in the Standard category."

(i) Interpret the Recall results.

(ii) Interpret the Precision results.

(iii) Critique the CEO's statement.

### Explanation

(i) Recall is equivalent to true positive rate (TPR). Recall tells us how confident we can be that all instances of the target level have been found by the model. The model correctly classifies the 'Preferred' contracts 96% of the time and misclassifies them 4% of the time. The model correctly classifies the 'Standard' contracts 56% of the time and misclassifies them 44% of the time.

(ii) Precision captures how often, when a model makes a prediction, this prediction turns out to be correct. Precision tells us how confident we can be that an instance predicted to have the target level actually has the target level. When the model predicts 'Premier', it has correctly classified a 'Premier' contract as 'Premier' 88% of the time and misclassified a 'Standard' contract as 'Premier' 12% of the time. When the model predicts 'Standard', it has correctly classified a 'Standard' contract as 'Standard' 80% of the time and misclassified a 'Premier' contract as 'Standard' 20% of the time.

(iii) The CEO is incorrect. The CEO might be looking at the class accuracy which is 86%, whereas the average class accuracy of 75.7% does not meet ABC's goal of 90%. The Profit Matrix shows that misclassifying a Premier contract as Standard results in a loss of \$100, which is the loss due to not getting the business. ABC will want high accuracy for both Premier and Standard classifications in order to meet the average class accuracy goal given the frequency of Premier and the cost of misclassifying Standard.

### Examiner Report

Most candidates were able to interpret the recall and precision results correctly. However, only a few candidates critiqued the CEO's comments with respect to ABC's goal of the predictive model which were time and accuracy.

## Part c (3 points)

ABC decides to refine the model to reflect its customer base. ABC builds a 5-class model using the same data to train and test the model as it used for the 2-class model. The 5-class model uses separate algorithms to break down the "Premier" and "Standard" classes.

**5-Class Confusion Matrix**

| Target ('000) and Prediction ('000) | Premier + | Premier | Standard ++ | Standard + | Standard | Recall |
|---|---|---|---|---|---|---|
| Premier + | 48 | 2 | 0 | 0 | 0 | 0.96 |
| Premier | 2 | 72 | 1 | 0 | 0 | 0.96 |
| Standard ++ | 0 | 3 | 9 | 5 | 1 | 0.50 |
| Standard + | 0 | 1 | 3 | 7 | 2 | 0.54 |
| Standard | 0 | 0 | 1 | 1 | 3 | 0.60 |
| Precision | 0.96 | 0.92 | 0.64 | 0.54 | 0.50 | |

Processing time of the 5-class model is the same as the 2-class model.

Recommend a credit review approach that meets ABC's goals. Justify your recommendation.

### Explanation

A 2-stage model is recommended – 2-stage model means the premier+ and premier will be using the predictive model since both the recall and the precision results are good. The standard++, standard+ and standard class will be manually underwritten to improve its results.

This 2-stage model will satisfy ABC's goal for both time and accuracy:

Average class goal of 90%:

The recall for standard++, standard+ and standard class will be 100% if they were underwritten manually, therefore the average class accuracy of the 2-stage model is expected to be 98%=(96%+96%+100%+100%+100%)/5.

At least 50% reduction in processing time of current portfolio:

Current processing time is 161 days – 1 day each for 161 policies.

The expected processing time of the 2-stage model is 33 days (1 day each for 33 policies and instant results for the rest of the policies). Therefore, the processing time is cut by 80%.

> [!note] Editor's note
> The 98% assumes that every Standard customer gets a manual review. The matrix sends 3 of the 18 Standard++ and 1 of the 13 Standard+ customers through as Premier, so their recall is 83% and 92% and the average class accuracy is about 94%. That is still above the 90% goal.

### Examiner Report

Very few candidates recommended a 2-stage model which meets both the time and accuracy goal of ABC. Credit was given to alternative responses if it showed that the model could meet ABC's goal.

## Part d (2 points)

ABC implemented the 5-class model and collected the following data samples to monitor performance.

| Target | Original Count | Sample at $T_{1}$ Count | Stability Index | Sample at $T_{2}$ Count | Stability Index |
|---|---|---|---|---|---|
| Premier + | 50 | 100 | 0.023 | 150 | 0.045 |
| Premier | 75 | 150 | 0.034 | 225 | 0.067 |
| Standard ++ | 18 | 90 | 0.061 | 180 | 0.104 |
| Standard + | 13 | 65 | 0.044 | 130 | 0.075 |
| Standard | 5 | 25 | 0.017 | 50 | 0.029 |
| Sum | 161 | 430 | 0.179 | 735 | 0.320 |

(i) Explain the downside to relying on stability index results.

(ii) Recommend next steps for ABC based on the stability index results. Justify your recommendation.

### Explanation

(i) A stability index does not directly measure the performance of a model. A high stability index may reflect a change in the underlying population rather than a change in model performance. Relying solely on a stability index can lead to models being rebuilt when it is not required.

(ii) At T1, the stability index is 0.179, which is between 0.1 and 0.25 and indicates that some change has occurred, and further investigation may be useful.

At T2, the stability index is 0.320, which is greater than 0.25 and suggests that a significant change has occurred, and corrective action is required.

Although the high stability index reflects the change in the underlying population, it is important that ABC take corrective action because the Standard classes are growing faster than the Premier classes. The current 5-class model does not predict these classes well and the misclassification of these classes is very costly.
