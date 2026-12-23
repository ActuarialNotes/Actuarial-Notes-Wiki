---
id: "inv201-qfiqf-2023f-q9"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Structured Product"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Structured+Product
  - Concepts/Exotic+Option
  - Concepts/Delta+Hedging
  - Concepts/European+Option
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:aa6ebf977928467b4eb82904b39ff68ae7554a6bf6c8ccf4b6f8c6e3f251b3f5
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q9.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-2.png)

## Part a

(i) Identify the type of options which should be purchased.

(ii) Calculate the values in the table below, (assuming a Black-Scholes framework):

Value

Risk Budget

Number of ZCBs to purchase (1,000 Face value amount)

Number of ATM options to purchase

Fair participation rate

A fellow actuary has expressed concern over how the options may perform if market volatilities increase significantly and has asked you to look into options to reduce the volatility risk.

### Explanation

RB = 1,000,000\*(1- exp(-0.03)) = 29,554.4664515

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-4.png)

### Examiner Report

The majority of candidates performed poorly on this question. Particularly for parts (b) and (c), many candidates either performed poorly on or entirely skipped those questions. For those that did attempt the question, the most common mistakes were not being able to derive the Greeks for the Asian call option.

Candidates performed adequately for this part. Most were able to identify that a geometric mean Asian option needed to be purchased.

## Part b (2 points)

(i) (2 points) Determine the Vega of the Asian call options above.

(ii) (1 point) Explain the value of the above Vega in relation to the Vega of a European call option and why this relation intuitively makes sense.

The company's CRO has approached you to determine a Delta-Vega hedge strategy for the Asian options.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-6.png)

### Examiner Report

Candidates performed poorly in this part. A large majority of candidates did not correctly derive the expression for the Vega of an Asian call option necessary for part (i). In part (ii), most candidates were able to correctly explain that the Vega of an Asian call is less than that of a European call.

## Part c

Determine an initial Delta-Vega hedge position using an ATM 1-year European call option and the underlying stocks.

### Explanation

Need to solve for position such that delta and Vega = 0

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-8.png)

### Examiner Report

Candidates performed very poorly in this part. Many candidates skipped this question. For those that attempted the question, they were not able to correctly calculate the Greeks for the Asian call option.
