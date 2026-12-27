---
id: "ila101-ilalpm-2024f-q3"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Experience Study"
learning_objective: "Assumption Development and Experience Studies"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Underwriting
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4d8d82625294c36a9a0f3ce26364bc77c4583ae7b0171fec9bac0ba195de9aac
  sources:
    - "ILA101 Questions, Fall 2024 LPM Question 3, p.156-158, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2024 LPM Question 3, p.282-287, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2024f-q3.md
---

EFG Life Insurance Company would like to use predictive analytics to improve its underwriting risk selection and its experience studies.

You are reviewing a consultant's report on the potential value of predictive analytics.

*Part (c) is no longer on this exam and left out.*

## Part a (2 points)

Critique each of the following statements from the consultant's report:

A. Predictive analytics will allow EFG to introduce new factors in underwriting without having to rely on traditional A/E results.

B. Predictive analytics will help EFG deal with the lack of experience data at older ages.

C. The refined assumptions from predictive analytics may be applied easily in both the pricing models and the valuation models.

### Explanation

Statement A: This statement is correct. Predictive analytics will allow EFG to use new factors in addition to traditional ones to have a better understanding of the drivers of experience and the relationship among various factors. EFG no longer needs to rely on the A/E results, as they may not be credible with new factors.

Statement B: This statement is correct. Predictive analytics is better than traditional modelling in developing assumptions where experience is missing, especially at older ages. However, it may still require judgment or the use of industry data due to the lack of data available at older ages.

Statement C: The more refined assumptions may be challenging to apply in both the pricing models and the valuation models. It's likely more challenging for valuation models, as pricing models can be more dynamic and can often accommodate adjustments and refined assumptions more easily.

### Examiner Report

Commentary listed underneath question component.

The question assessed candidates' understanding of how predictive analytics could impact underwriting and modelling. Most candidates scored fairly well, as they were able to demonstrate an understanding of the implications of using predictive analytics.

For statement A, candidates received full credit if they were able to elaborate on why the statement weas true, and that traditional A/E analysis was no longer necessary.

For statement B, to receive full credit, candidates needed to elaborate on how predictive modeling is applied when lacking data at older ages. Strong responses included examples such as extrapolating data for older ages or the need for utilizing industry data.

For statement C, candidates received partial credit if they indicated that there may be challenges in applying the refined assumptions in both the pricing and valuation models. Full credit was granted to candidates who indicated that there are may be unique challenges to apply predictive analytics to valuation models.

## Part b (2 points)

EFG is developing a predictive model to improve its underwriting process. They have begun the model building process by collecting and organizing the data.

Describe the four activities in the data preparation process.

### Explanation

1. Variable Generation

This is the process of creating variables from the raw data. Each data field is assigned a name and format. Data fields can be combined to generate additional fields, such as using height and weight to calculate the body mass index (BMI).

2. Exploratory Data Analysis

This process involves building an understanding of the properties of each variable, such as min, max and mean. This process allows one to understand the data and may determine if there are any data issues. After the initial analysis, a univariate analysis can be conducted to determine the relationship with the target variable.

3. Variable Transformation

This process helps to find and address defects in the data. Data issues can be mitigated by:

i) Grouping excessive categorical values;

ii) Replacing missing values;

iii) Capping extreme values or outliers;

iv) Capturing trends

4. Partitioning the Model Set

The data is divided into 3 equal parts: Train, Validation, and Test sets. The Train and Validation sets are used to build the model, and the Test set should be used to assess the appropriateness of the model. Afterwards, a fairly complex and iterative process is used to determine the most appropriate model for the particular dataset.

### Examiner Report

Full credit was given for a full explanation for each of the four activities. Partial credit was given for an incomplete explanation or for only listing the activity. Candidates did reasonably well on this question. Most candidates did correctly discuss Variable Transformation and Partitioning the Model Set. Somewhat fewer candidates discussed Exploratory Data Analysis and fewer still discussed Variable Generation.
