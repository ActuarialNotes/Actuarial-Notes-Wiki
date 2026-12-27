---
id: "inv201-qfiqf-2024s-q6"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Model Calibration"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Model+Calibration
  - Concepts/Yield+Curve
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aad728ea473d4a40d230f2381aa88f06e82240f471c406b7d278bf42f58a09c1
  sources:
    - "SOA INV 201 curated past questions, Spring 2024, Question 6, PDF pp. 39-40, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2024, Question 6, PDF pp. 86-88, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024s-q6.md
---

You have one-month daily treasury bill yields (annualized) over 500 consecutive trading days in the daily\_data table and 20 treasury bond yields with various maturities in the bond\_data table. There are 252 trading days per year. You would like to fit the Vasicek model for the data sets.

Partially completed R codes and outputs are attached to the end of this question.

> [!note] Editor's note
> The SOA's published set leaves out the R code and output. These figures come from the answers. For the real-world regression of each day's rate on the day before: intercept 0.0001815, slope 0.9964045, residual standard error 0.001300116. For the risk-neutral fit: $\gamma^*$ has standard error 0.031458 and t-value 15.49, and $\bar r^*$ has standard error 0.001385 and t-value 50.90. The answer to part e also uses an R-squared close to 1 and p-values close to 0.

## Part a

Describe the assumptions made in the chosen real-world parameter estimation method.

### Explanation

Assumptions:

- Daily yields of 3 months anualized rates follow normal distribution.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-2.png)

> [!note] Editor's note
> The estimates maximize the likelihood. With normal errors, that is the same as minimizing the squared errors of the regression.

### Examiner Report

Overall, candidates either left the question blank or attempted only part of it. For those that attempted this question, candidates performed better where there were formulas involved. However, when it came to the qualitative aspects of the question, there were fewer candidates that were able to provide appropriate explanations.

Full marks were given if each of the following assumptions were provided. Many candidates recognized the need for using the maximum likelihood function and regression. Many candidates failed to identify that a major assumption is that the rates follow a normal distribution.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-1.png)

Estimate the parameters of your model.

### Explanation

Estimated regression parameters and Vasicek model parameters are related as follows

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-3.png)

### Examiner Report

In order to receive full marks, the candidate needed to identify the formulas below and accurately use them to obtain the correct results. Full credit was given for candidates that used Euler's method to approximate gamma.

## Part c

Describe the procedure employed in risk-neutral model calibration.

### Explanation

In the method Vasicek yield rates are calculated using the formula

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-5.png)

### Examiner Report

Many candidates identified at least one aspect of the procedure below. Partial credit was given in most cases if the candidate could identify the need for non-linear regression, least-squares regression, and minimizing the difference between modeled rates vs. market rates. Few candidates identified the initial formula below or the sensitivity of the initial guess.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-4.png)

Estimate the parameters of your new model.

### Explanation

The output does not contain estimated model parameters but it contains standard error and t-value; multiplying these items together we obtain estimates.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-6.png)

### Examiner Report

Full marks were given if the formula below was identified and used appropriately. Many candidates used the formula directly without commentary for why the formula was appropriate.

## Part e

Determine whether the fitted models are adequate.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-7.png)

> [!note] Editor's note
> Small p-values show that the parameters differ from zero. They don't show that the model fits well.

### Examiner Report

Full credit was given if the candidate could appropriately identify that both the real-world and risk-neutral world models are appropriate. Many candidates commented on the p-values, however not very many candidates commented on R-squared.
