---
id: "inv201-qfiqf-2021f-q8"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Market Price of Risk"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Market+Price+of+Risk
  - Concepts/No-Arbitrage+Condition
  - Concepts/Itō's+Lemma
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:257758f262ac799dbb58eb680fb351b5586d8809d81599f7866e647ee46b8545
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021f-q8.md
---

You were given the short rate model with the following stochastic differential equation:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-1.png)

## Part a

Show that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-2.png)

### Explanation

Using Ito's Lemma:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-5.png)

### Examiner Report

This question generally tests candidates' understanding of the following concepts:

- Ito's Lemma
- Bond pricing
- Yield curve
- Implications of a zero floor for interest rate under different scenarios

Most candidates attempted the question and performed as expected.

Most candidates were able to list out the key points in this question:

- Condition to eliminate the interest rate risk
- Risk free portfolio should earn risk-free rate

Full marks were awarded to candidates who showed all the derivation.

## Part b

Show that the price of a default-free discount bond satisfies the following partial differential equation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-7.png)

### Examiner Report

Candidates did well in this question.

## Part c

Describe the key features of this interest rate model.

You are given data on one month T-bill rates from 1960 to 2010.

### Explanation

- Interest rate is mean reverting, which means that if they diverge too much from a central value, they tend to revert back to it.
- The model has constant volatility
- The model implies that the statistical distribution of interest rates in the future is normal.
- It gives positive probability to negative nominal interest rate.
- The solution to the fundamental pricing equation under the Vasicek model is known in closed form

### Examiner Report

Full marks were given to candidates who identified 4 key features. Most candidates were able to list at least two key features.

## Part d

Explain how to estimate the interest rate model parameters, using the given data. Identify the estimated parameters that can be used in pricing interest rate derivative.

Given the following information:

- Long-run mean of the spot rate: b = 0.05
- Speed of mean reversion: a = 0.25

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-8.png)

### Explanation

- The volatility σ can be estimated directly from the time series of interest rate $r_{t}$.
- Compute long-run mean of spot rate over the sample period.
- Obtain speed of mean reversion by regressing the changes in interest rate.
- The volatility σ can be used in the bond pricing formula. The estimated long run mean and speed of mean reversion are not relevant for pricing interest rate securities.

### Examiner Report

Most candidates stated the estimation of risk-neutral parameters, not the real-world parameters.

Most candidates did not identify the estimated parameters that can be used in pricing interest rate derivatives.

## Part e

Calculate the default-free discount bond price with 30-year maturity with r = 0.1%, 5%, and 10%, respectively.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-9.png)

### Examiner Report

Most candidates did not perform well in this question. Candidates used the formula from Pietro textbook, and partial marks were awarded.

## Part f

Generate the yield curves for the same set of spot rates in part (e) with different maturities,1 through 30 years.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q8-10.png)

### Examiner Report

Candidates performed below expectation for this question. About half of the candidates did not attempt this question. Full marks were awarded for candidates who used the yield formula to solve the question.
