---
id: "cfe201-cfefd-2021s-q7"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Machine Learning"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Machine+Learning
  - Concepts/Data+Quality
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:645d5144c9cbd3f5c6af902954bb1cf56ab2181aeae92e9625842ce87e2e484c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021s-q7.md
---

**Questions 1 - 9 pertain to the Case Study.**

**Each question should be answered independently.**

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf) covers the same companies, but its figures may differ.

*Parts (a), (b), (c), (d), (e), (f) are no longer on this exam and left out.*

## Part g (2 points)

Patel wants to know at the beginning of each month the amount that Big Ben can expect to receive at the end of the month for each of the three cities. Since weather has a significant impact on results, the analysts gather weather data for each city.

Analyst X uses 10 years of daily data to calibrate a model to replicate the incidence of sunny days. Analyst Y uses 5 years of daily data to train and 2 years of daily data to test a model to predict sunny days.

| Metric | Results Analyst X's Model | Analyst Y's Model |
|---|---|---|
| Mean Squared Error | 0.01 | 4.25 |
| $R^{2}$ | 99.7% | 85.5% |

7. Spring 2021 Continued

(i) Contrast the two models.

(ii) Interpret the results of the two models.

(iii) Recommend which model Big Ben should pursue. Justify your recommendation.

### Explanation

(i) The analysts are trying to build a predictive model here. From a predictive modeling perspective, Analyst Y used a hold-out test set and avoided the issue of peeking that is apparent in Analyst X's model. Analyst Y used 5 years of data as a training set to develop a machine learning algorithm and 2 years of data to test the prediction performance of the model. Analyst X did not use separate data to train and evaluate the data.

(ii) Analyst X's model appears to perform very well with high R-squared and low mean squared error, but we know nothing about the predictive power of the model. In comparison, Analyst Y's model doesn't seem to perform well, but the model's purpose (predicting weather to estimate cash payment more accurately for the coming month) aligns with the original purpose.

(iii) Since this is a predictive model, Analyst Y's model is the preferred model. She is following the approach of building the model and testing the model in two different datasets. In addition, Analyst Y's model performance (R-squared, MSE) is in an acceptable range.

### Examiner Report

Commentary listed underneath question component.

## Part h (1 point)

Big Ben has limited resources for improving data and assumption quality to enhance the model accuracy.

Explain which assumption or data source Big Ben should invest in for quality improvement.

### Explanation

Based on the information provided by case study, the utility company's participation rate impacts the financial result greatly. So even a little information gain on utility company decision making can be very helpful. Big Ben should invest in quality improvement of utility participation data.
