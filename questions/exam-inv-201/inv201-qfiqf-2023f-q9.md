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
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:3c633646fd5a3d1d5e1f79f39c1a60e915a8e70e1636b93ba9d50e589618ae44
  sources:
    - "SOA INV 201 curated past questions, Fall 2023, Question 9, PDF pp. 73-75, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2023, Question 9, PDF pp. 152-157, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q9.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-2.png)

## Part a

(i) Identify the type of options which should be purchased.

(ii) Calculate the values in the table below, (assuming a Black-Scholes framework):

| | Value |
|---|---|
| Risk Budget | |
| Number of ZCBs to purchase (1,000 Face value amount) | |
| Number of ATM options to purchase | |
| Fair participation rate | |

### Explanation

RB = 1,000,000\*(1- exp(-0.03)) = 29,554.4664515

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-4.png)

### Examiner Report

The majority of candidates performed poorly on this question. Particularly for parts (b) and (c), many candidates either performed poorly on or entirely skipped those questions. For those that did attempt the question, the most common mistakes were not being able to derive the Greeks for the Asian call option.

Candidates performed adequately for this part. Most were able to identify that a geometric mean Asian option needed to be purchased.

## Part b (3 points)

A fellow actuary has expressed concern over how the options may perform if market volatilities increase significantly and has asked you to look into options to reduce the volatility risk.

(i) (2 points) Determine the Vega of the Asian call options above.

(ii) (1 point) Explain the value of the above Vega in relation to the Vega of a European call option and why this relation intuitively makes sense.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-6.png)

> [!note] Editor's note
> Part a finds that 5,810.4 Asian options are bought, not 1,000,000/100 = 10,000. The total vega is then 119,046, not 204,884.5.

### Examiner Report

Candidates performed poorly in this part. A large majority of candidates did not correctly derive the expression for the Vega of an Asian call option necessary for part (i). In part (ii), most candidates were able to correctly explain that the Vega of an Asian call is less than that of a European call.

## Part c

The company's CRO has approached you to determine a Delta-Vega hedge strategy for the Asian options.

Determine an initial Delta-Vega hedge position using an ATM 1-year European call option and the underlying stocks.

### Explanation

Need to solve for position such that delta and Vega = 0

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q9-8.png)

> [!note] Editor's note
> With the 5,810.4 Asian options from part a, the hedge is 3,078.8 European calls and 1,369.0 shares, not 5,298.7 and 2,356.1. Both trades go the same way. To hedge Asian options that the company holds, it sells both. To hedge ones that it has written, it buys both. Buying the calls and selling the shares leaves the position unhedged.

### Examiner Report

Candidates performed very poorly in this part. Many candidates skipped this question. For those that attempted the question, they were not able to correctly calculate the Greeks for the Asian call option.
