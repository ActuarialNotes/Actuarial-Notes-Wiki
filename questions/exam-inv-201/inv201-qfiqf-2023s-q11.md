---
id: "inv201-qfiqf-2023s-q11"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Equity-Linked Insurance"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Equity-Linked+Insurance
  - Concepts/Stochastic+Volatility
  - Concepts/Volatility
  - Concepts/Hedging
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:79592a8f0ecbabf5c2afecb26c4ac7f97ca6602c136dc64055143893f6fdba77
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023s-q11.md
---

You are the actuary at XYZ in charge of constructing a hedging strategy for your company's VA product with a guaranteed minimum maturity benefit (GMMB) rider.

Your company uses a Heston model to simulate the underlying equity market dynamics, under

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-1.png)

## Part a

Explain the considerations when using each of the approaches above.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-3.png)

### Explanation

(i) Since VAs have long term maturities, extracting appropriate implied volatilities will often involve unsound extrapolation.

Using implied volatilities relates to the fact that two models that are well calibrated to the implied volatility vanilla option surface may lead to very different prices and hedge ratios for exotic options.

(ii) The VIX index is constructed in a model free way, i.e. does not rely on the B-S model, therefore does not suffer from model risk. However, VIX is generally an upward biased forecast.

(iii) Historical volatility yields stable estimates over time. However would not reflect any forward-looking market expectations.

### Examiner Report

The majority of candidates performed poorly on this question. Many candidates either did not attempt the question, or only attempted a limited part of the question.

Most candidates answered this part adequately. Candidates were generally able to explain the differences and considerations between the three different approaches for calibrating the instantaneous variance process. No credit was awarded for only providing definitions.

## Part b

Show that the insurer's expected present value of prospective rider fees becomes:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-4.png)

### Explanation

Derive the value of prospective fees from first-principles:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-5.png)

### Examiner Report

Candidates' performances on this part varied greatly. Candidates needed to show steps to their derivation to receive credit. Candidates that did attempt the question performed well, but many candidates either did not attempt or did not show steps to their derivation.

## Part c

Explain whether the following has increased, decreased, or remained the same after this change, from the insurer's perspective.

(i) Delta of the liability net of rider fees.

(ii) Vega of the liability net of rider fees.

You are asked to implement a new product feature, where the rider fee is an annual rate of the guaranteed payment paid continuously and indexed to the instantaneous variance:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-6.png)

### Explanation

(i) Net liability delta has increased. Previous rider fee delta was positive and so it contributes to the negative delta from the GMMB put option. New rider fee no longer a function of the account value, so its delta is 0.

(ii) Net liability vega has not changed. Previous rider fee was 0. New rider fee is also not a function of volatility, so its vega is 0.

### Examiner Report

Candidates performed poorly on this part. Many candidates did not correctly understand the impact of the change in rider fee to the delta and vega of the VA net liability. Credit was not awarded for just providing the answer without any rationale.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-7.png)

### Explanation

Derive the value of prospective fees from first-principles:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-8.png)

### Examiner Report

Candidates performed very poorly on this part, with many candidates skipping this question. Candidates needed to show steps to their derivation to receive credit. For those that did attempt the question, many either did not correctly integrate the stochastic variance term or did not provide any steps in their derivation.

## Part e

Explain whether you agree or disagree with the following statements made by your analyst.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-9.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q11-10.png)

### Examiner Report

Candidates performed poorly in this part. For those that attempted the question, most candidates did not recognize that the account value and the rider fee are correlated.
