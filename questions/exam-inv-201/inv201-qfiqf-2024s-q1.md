---
id: "inv201-qfiqf-2024s-q1"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Arrow-Debreu Security"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Arrow-Debreu+Security
  - Concepts/No-Arbitrage+Condition
  - Concepts/Replicating+Portfolio
  - Concepts/Call+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7cf0d5cdc0b1fd40bb77a0a452e4d374e043aeb262a8f57d6e3975876e4b423c
  sources:
    - "SOA INV 201 curated past questions, Spring 2024, Question 1, PDF p. 37, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2024, Question 1, PDF pp. 80-83, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024s-q1.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-3.png)

> [!note] Editor's note
> The ends of the range are not included: $-0.4 < r < 0.2$. At $r = 0.2$ the security never does better than the risk-free asset and sometimes does worse, so there is an arbitrage. The reverse holds at $r = -0.4$.

### Examiner Report

This question tests candidates' understanding of arbitrage with a simple one-period model.

Most candidates were able to derive an accurate range of the risk-free rate. A few candidates treated the rate as an annual rate and obtained incorrect ranges.

## Part b

Calculate and interpret the state prices.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-4.png)

### Examiner Report

Most candidates were able to obtain and interpret the state prices correctly.

## Part c

Calculate the no-arbitrage price of a European call option with strike price of 100 that expires in 6 months.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-5.png)

### Examiner Report

Most candidates obtained the correct price. A few candidates used a wrong risk-free rate.

## Part d

Describe two general situations in which arbitrage opportunities can arise.

### Explanation

Arbitrage opportunities can arise in two different fashions:

One can make a series of investments with no current net commitment, yet expect to make a positive profit.

A portfolio can ensure a negative net commitment today, while yielding nonnegative profits in the future.

### Examiner Report

Most candidates gave correct cases when arbitrage opportunities occur.

## Part e

Consider the following derivative of the security: the derivative pays 22 in 6 months when the price of the security is 120; the derivative pays 10 in 6 months when the price of the security is 60.

Construct a replicating portfolio and use it to price the derivative.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-6.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q1-7.png)

### Examiner Report

Many candidates did not obtain the replicating portfolio correctly. Some candidates used options to replicate the derivative.
