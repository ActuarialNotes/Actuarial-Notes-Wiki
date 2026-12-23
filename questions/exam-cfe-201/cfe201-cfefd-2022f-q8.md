---
id: "cfe201-cfefd-2022f-q8"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Machine+Learning
points: 2.5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:eb8107ebe822b9338c6d9b2529280a2a0b5461d2f03e7220468eaceb1b5d26f5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2022f-q8.md
---

You recently joined ABC Bank as a risk analyst, and your first project is to assist your manager with stress testing.

*Parts (a), (b), (c), (d), (e), (f) are left out: we didn't find them in this exam's learning outcomes.*

## Part g (2.5 points)

Currently, some of the stress testing process takes too long because of using the median result from a large set of stochastic scenarios.

(i) Describe how predictive modeling could be used to address this challenge.

(ii) Explain why the predictive model could go stale over time.

(iii) Describe three ways to extract a signal indicating that the model might go stale.

### Explanation

Part (i)

In predictive modeling, feature selection can be used to reduce the number of features so that only the most important features will be included in the model inputs. This can effectively improve the performance of the predictive model, and address the runtime issue from the stress testing process.

Part (ii)

A predictive model will go stale because of concept drift. Because of concept drift, for almost all predictive models, the relationships that they have learned between descriptive features and target features will no longer apply.

Predictive models are based on the assumption that the patterns learned in the training data will be relevant to unseen instances that are presented to the model in the future. However, data is not constant. Ongoing validation is needed after a model is deployed.

Part (iii)

1. Monitoring changes in performance measures

- Repeatedly evaluate models with the same performance measures used to evaluate them before deployment

- If the performance changes significantly, indication concept drift has occurred - Easiest way to tell whether a model has gone stale

- However, makes the assumption that the correct target feature value for a query instance will be made available shortly after the query has been presented to a deployed model

2. Monitoring model output distribution changes

- Use changes in the distribution of model outputs as a signal for concept drift - Measure the distribution of model outputs on the test set originally used to evaluate the model and repeat measurement on new sets of query instances collected during periods after the model was deployed

- Use an appropriate measure to calculate the difference between the original distribution and the distributions after deployment

- Common measure used is the stability index

- If stability index value is less than 0.1, the distribution of the newly collected test set is broadly similar to the distribution in the original test set - Stability index values between 0.1 and 0.25 indicate some change has occurred and further investigation may be useful

- Stability index values greater than 0.25 indicate significant change has occurred and corrective action is required

3. Monitoring descriptive feature distribution changes

- Comparable to the distributions of model outputs between the time the model was built and after deployment, a similar comparison for the distributions of the descriptive features used by the model

- Appropriate measures to capture the difference include stability index, chi-square statistic, and the K-S statistic

### Examiner Report

Commentary listed underneath question component.
