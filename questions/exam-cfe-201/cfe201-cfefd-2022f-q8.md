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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4e1895341b97a13a4e7a5523ef2e2a7a619482ae8252cd774e7b547b9f182620
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 85-89, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 115-121, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2022f-q8.md
---

(12 2.5 points) You recently joined ABC Bank as a risk analyst, and your first project is to assist your manager with stress testing.

*Parts (a), (b), (c), (d), (e), (f) are no longer on this exam and left out.*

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

