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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c035efb04458f101e5ba3a8744349bd0d5ca1ed46dbc4e7aff434a2f5fd6eacd
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024s-q6.md
---

You have one-month daily treasury bill yields (annualized) over 500 consecutive trading days in the daily\_data table and 20 treasury bond yields with various maturities in the bond\_data table. There are 252 trading days per year. You would like to fit the Vasicek model for the data sets.

Partially completed R codes and outputs are attached to the end of this question.

## Part a

Describe the assumptions made in the chosen real-world parameter estimation method.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-1.png)

### Explanation

Assumptions:

- Daily yields of 3 months anualized rates follow normal distribution.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-2.png)

### Examiner Report

Overall, candidates either left the question blank or attempted only part of it. For those that attempted this question, candidates performed better where there were formulas involved. However, when it came to the qualitative aspects of the question, there were fewer candidates that were able to provide appropriate explanations.

Full marks were given if each of the following assumptions were provided. Many candidates recognized the need for using the maximum likelihood function and regression. Many candidates failed to identify that a major assumption is that the rates follow a normal distribution.

## Part b

Estimate the parameters of your model.

### Explanation

Estimated regression parameters and Vasicek model parameters are related as follows

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-3.png)

### Examiner Report

In order to receive full marks, the candidate needed to identify the formulas below and accurately use them to obtain the correct results. Full credit was given for candidates that used Euler's method to approximate gamma.

## Part c

Describe the procedure employed in risk-neutral model calibration.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-4.png)

### Explanation

In the method Vasicek yield rates are calculated using the formula

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q6-5.png)

### Examiner Report

Many candidates identified at least one aspect of the procedure below. Partial credit was given in most cases if the candidate could identify the need for non-linear regression, least-squares regression, and minimizing the difference between modeled rates vs. market rates. Few candidates identified the initial formula below or the sensitivity of the initial guess.

## Part d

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

### Examiner Report

Full credit was given if the candidate could appropriately identify that both the real-world and risk-neutral world models are appropriate. Many candidates commented on the p-values, however not very many candidates commented on R-squared.
