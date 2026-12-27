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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:382fdb58f62c4bebc733566dca47ac8fa813e4f6ac9cd98a3a705addcb0b3dff
  sources:
    - "SOA CFE 201 Curated Past Exam Questions, pp. 140-144, sha256:82fee32e3ff088cfc5053d33020f3147f44939c795d9732d70de9f16d21d3b5d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cfe-201-questions.pdf"
    - "SOA CFE 201 Curated Past Exam Solutions, pp. 208-212, sha256:5bb1d846568b7f28727d9e0d669ee61fc320417e03f5438e4ff0b7b77e989ebc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cfe-201-solutions.pdf"
    - "SOA CFE 201 Syllabus, Mar 2027/Jul 2027, learning outcomes and readings, pp. 1-6, sha256:512a1a8de09701c25003379b05cc0ee60ed483cfa0f5fae20edf1fac53d637dd — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-2027-cfe-201-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2021s-q7.md
---

**Questions 1 - 9 pertain to the Case Study.**

**Each question should be answered independently.**

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf) covers the same companies, but its figures may differ.

Big Ben is exploring the Solar Energy Financing Business opportunity (Case Study Section 6.4, Section 6.5 Exhibit B, C and D) in three different cities. Big Ben will allocate at least 20% of its planned loan amount of \$10M to each city. Big Ben is building a model to maximize projected total cash payments received from the investment over the loan period based on different allocations to each city.

*Parts (a) to (f) are no longer on this exam and left out.*

## Part g (2 points)

Patel wants to know at the beginning of each month the amount that Big Ben can expect to receive at the end of the month for each of the three cities. Since weather has a significant impact on results, the analysts gather weather data for each city.

Analyst X uses 10 years of daily data to calibrate a model to replicate the incidence of sunny days. Analyst Y uses 5 years of daily data to train and 2 years of daily data to test a model to predict sunny days.

| Metric | Analyst X's Model | Analyst Y's Model |
|---|---|---|
| Mean Squared Error | 0.01 | 4.25 |
| $R^{2}$ | 99.7% | 85.5% |

(i) Contrast the two models.

(ii) Interpret the results of the two models.

(iii) Recommend which model Big Ben should pursue. Justify your recommendation.

### Explanation

(i) The analysts are trying to build a predictive model here. From a predictive modeling perspective, Analyst Y used a hold-out test set and avoided the issue of peeking that is apparent in Analyst X's model. Analyst Y used 5 years of data as a training set to develop a machine learning algorithm and 2 years of data to test the prediction performance of the model. Analyst X did not use separate data to train and evaluate the data.

(ii) Analyst X's model appears to perform very well with high R-squared and low mean squared error, but we know nothing about the predictive power of the model. In comparison, Analyst Y's model doesn't seem to perform well, but the model's purpose (predicting weather to estimate cash payment more accurately for the coming month) aligns with the original purpose.

(iii) Since this is a predictive model, Analyst Y's model is the preferred model. She is following the approach of building the model and testing the model in two different datasets. In addition, Analyst Y's model performance (R-squared, MSE) is in an acceptable range.

### Examiner Report

## Part h (1 point)

Big Ben has limited resources for improving data and assumption quality to enhance the model accuracy.

Explain which assumption or data source Big Ben should invest in for quality improvement.

### Explanation

Based on the information provided by case study, the utility company's participation rate impacts the financial result greatly. So even a little information gain on utility company decision making can be very helpful. Big Ben should invest in quality improvement of utility participation data.
