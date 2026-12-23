---
id: "cfe201-cfefd-2021f-q7"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Confusion+Matrix
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5c0099685d39f3222d228a887b00f34804aab6d74052cdd4885fe7f9e3f750f4
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 118-121, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 167-172, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 curated questions workbook, tabs F21 Q7b(i), F21 Sol Q7b(i) , F21 Q7b(ii), F21 Sol Q7b(ii), F21 Q7b(iii), F21 Sol Q7b(iii), F21 Q7c(ii), F21 Sol Q7c(ii), F21 Q7d(iii), F21 Sol Q7d(iii), sha256:bca027265673aee419a59a4da3ad9a83b46e12f6b03c6d63043d4e2f1493ae8f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021f-q7.md
---

The data science team at Bank XYZ is building a machine learning model (FDM v1.0) to predict and classify the legitimacy of online credit card transactions. Transactions the model predicts as fraudulent are flagged for further investigation by the fraud analysis team, whereas transactions predicted as legitimate will be automatically approved by the system. The data science team is given a dataset of 10,000 past transactions for this project.

The team is considering the following three approaches to train and test the model:

I. Hold-out sampling

II. k-Fold cross validation

III. Bootstrapping

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-excel.xlsx), tab *F21 Q7b(i)*, *F21 Q7b(ii)*, *F21 Q7b(iii)*, *F21 Q7c(ii)*, *F21 Q7d(iii)*.

## Part a (3 points)

(i) Describe each approach I - III.

(ii) Evaluate whether each of I - III is appropriate for the data science team to use. Justify your response.

### Explanation

Part i

Hold-out sampling

Hold out some of the data from the training set as a test set to see if the model, as developed from the training set, works for the test set of data. Can also have a third data set as the validation set to tune particular aspects of a model.

There are no fixed recommendations for how large the different datasets should be when hold-out sampling is used, although training validation: test splits of 50:20:30 or 40:20:20 are common.

k-fold cross validation

When k-fold cross validation is used, the available data is divided into k equal-sized folds, and k separate evaluation experiments are performed.

Bootstrapping

Bootstrapping is preferred when the datasets are small. Similar to k-fold cross validation, bootstrap iteratively performs multiple evaluation experiments using slightly different training and test sets each time to evaluate the expected performance of a model. To generate these partitions for an iteration of the bootstrap, a random selection of m instances is taken from the full dataset to generate a test set, and the remaining instances are sued as the training set.

Part ii

Since we have 10,000 samples in the dataset which is sufficiently large. Hold-out sampling is most appropriate when we have very large datasets and since the data science team is given 10,000 data samples, this is an appropriate approach. This ensures that the training, validation and test set are sufficiently large to train an accurate model and fully evaluate the performance of that model.

K-fold cross validation may be better than hold-out sampling as we are supplied with sufficiently large dataset and it could avoid the 'lucky split' phenomenon which could exist using hold-out sampling.

Bootstrapping would be not an appropriate approach here since we have a large dataset.

### Examiner Report

Candidates should understand the basic techniques for evaluating a machine learning model, create metrics (e.g. confusion matrix) to compare model candidates as well schemes to prevent concept drift after deployment. Most candidates did well on the retrieval part of the question; and scored well on the confusion matrix.

- Quite some candidates performed poorly on the question b.2 which was asking for the precision and recall rates. The graders felt that candidates were confused about the definitions; and did precision something else instead of TP/(TP+FP); similar mistake was for the recall rate.
- For c.2, half candidates misunderstood the question; and failed to recognize the question was intended to test the hypothesis based on the provided data in a false positive and false negative fashion.

For d3, this question was to test the concept drift in real application. And the model did suffer a great bias due to the underlying data changes. Many candidates failed to recognize the shift in patterns; and did not realize the number of target and predicted claims that are low, and in the new dataset, the number of target low-probability transaction have stayed about the same whereas the number of predicted low-probability transactions have increased.

## Part b (3 points)

Based on the model results of 100 data samples provided in the Excel spreadsheet:

(i) Create a confusion matrix. Show your work.

(ii) Calculate the model's precision and recall. Show your work.

(iii) Evaluate the model based on your results.

### Explanation

Part i

|  | Prediction Fraudulent | Prediction Legitimate |
|---|---|---|
| Target Fraudulent | 25 | 13 |
| Target Legitimate | 46 | 16 |

Part ii

| Precision is defined as TP/(TP+FP) | 35.21% |
|---|---|
| Recall is defined as TP/(TP+FN) | 65.79% |

Part iii

This model is not good at all based on the confusion matrix, precision, and recall. It has very low precision and its recall isn't very high. Improvement is required.

## Part c (2 points)

After testing FDM v1.0 for a few months, the data science team realizes that not all claims can be clearly identified as fraudulent or legitimate. It has decided to replace the old categorizations with three new categories based on the score assigned by the model. The new categories are "High", "Medium", and "Low" probability of being fraudulent. The prediction is based on the position of the score in relation to the thresholds. Your team only has enough employees to investigate 25% of transactions, so only the "Medium" transactions will be investigated.

(i) Describe how the confusion matrix from part b) would change under these new categorizations.

(ii) Assess the thresholds given in the new sample dataset provided in the Excel spreadsheet. Justify your assessment.

### Explanation

Part i

This enhancement will require the data science team to build a multinomial prediction model whereby three classification exists:

(1) High

(2) Medium

(3) Low

The updated confusion matrix will be as follows:

|  | Prediction High | Prediction Medium | Prediction Low |
|---|---|---|---|
| Target High |  |  |  |
| Target Medium |  |  |  |
| Target Low |  |  |  |

Part ii

The team can only handle 25% of claims investigation. That is, for 100 claims, they can only handle up to 25 claims.

Based on the sample dataset, we see that 35% of the claims require claim handling, therefore we need to adjust either threshold so that the total 'Maybe Fraudulent' claims predicted reduces

| | |
|---|---|
| Total Transaction | 100 |
| Medium | 36 |
| % claims required to be handled | 36% |

## Part d (3 points)

You reevaluate this new model three months later with 100 new data points.

(i) Define concept drift.

(ii) Recommend one ongoing model validation scheme that could prevent concept drift.

(iii) Assess whether you observe concept drift in the 100 new data points (provided in the Excel spreadsheet). Justify your assessment.

### Explanation

Part i

Concept Drift

Predictive models are based on the assumption that the patterns learned in the training data will be relevant to unseen instances that are presented to the model in the future. Data, however, like everything else, is not constant. Concept drift means that almost all the predictive models that we build will at come point go stale, and the relationships that they have learned between descriptive features and target features will no longer apply.

Part ii

To monitor the ongoing performance of a model, we need a signal that indicates that something has changed.

There are three sources from which we can extract such a signal:

(1) The performance of the model measured using appropriate performance measures

(2) The distributions of the outputs of a model

(3) The distributions of the descriptive features in query instances presented to the model

The simplest way to get a signal that concept drift has occurred is to repeatedly evaluate models with the same performance measures used to evaluate them before deployment.

We can calculate performance measures for a deployed model and compare these to the performance achieved in evaluations before the model was deployed.

If the performance changes significantly, this is a strong indication that concept drift has occurred and that the model has gone stale.

For example, if we used precision/recall and misclassification rate on a hold-out sampling set to evaluate the performance of model FDM v1.0 before deployment, we could collect all the query instances presented to the model for a period after deployment and calculate the performance measures.

A large change in the performance measures would flag that the model has gone stale.

Part iii

By comparing the number of target and predicted claims that are low, we notice in the new dataset, the number of target low-probability transaction have stayed about the same whereas the number of predicted low-probability transactions have increased. This is a sign that our model is suffering from concept drift.

| | Target\_Low | Prediction\_Low |
|---|---|---|
| Old dataset | 41 | 59 |
| New dataset | 39 | 73 |

Original Confusion Matrix

| Target | Prediction High | Prediction Medium | Prediction Low | Total |
|---|---|---|---|---|
| High | 4 | 12 | 0 | 16 |
| Medium | 1 | 23 | 19 | 43 |
| Low | 0 | 1 | 40 | 41 |
| Total | 5 | 36 | 59 | 100 |

Other Metrics

|  | High | Medium | Low |
|---|---|---|---|
| Recall | 25% | 53% | 98% |
| Precision | 80% | 64% | 68% |

Overall Accuracy 67%

Average Class Accuracy 44%

New Confusion Matrix

| Target | Prediction High | Prediction Medium | Prediction Low | Total |
|---|---|---|---|---|
| High | 3 | 13 | 1 | 17 |
| Medium | 0 | 10 | 34 | 44 |
| Low | 0 | 1 | 38 | 39 |
| Total | 3 | 24 | 73 | 100 |

Other Metrics

|  | High | Medium | Low |
|---|---|---|---|
| Recall | 18% | 23% | 97% |
| Precision | 100% | 42% | 52% |

Overall Accuracy 51%

Average Class Accuracy 27%
