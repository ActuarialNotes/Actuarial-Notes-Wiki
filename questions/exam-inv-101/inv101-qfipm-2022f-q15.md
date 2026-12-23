---
id: "inv101-qfipm-2022f-q15"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:03b891cd82ff29c01ff3e8a958331ac2e4d7a97e3a6441af8bfe634f94408988
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q15.md
---

Bank ABC is constructing a new credit portfolio, which initially consists of two identical but independent obligors.

You are given the following:

- Total portfolio exposure-at-default is equal to the total portfolio value of \$200 million.
- Default probability and severity for the obligors are independent.
- Each obligor has equal initial exposure-at-default of \$100M.
- Annual default probability of each obligor $p_{i}$ = 0.05
- Recovery rate following default $R_{i}$=0.3

You define L as the loss on this credit portfolio over one year.

## Part a

Describe one advantage and one disadvantage of one-factor credit risk modeling.

### Explanation

- Advantage: The availability of a broad range of analytical formulae for its solution and computation of ancillary model information.
- Disadvantage: May be too simple to describe more complex credit portfolios

### Examiner Report

This question tested candidates understanding of credit risk analysis and models.

The candidates performed brilliantly on this section. A few candidates only listed one advantage or one disadvantage and thus received partial credit.

## Part b

Calculate the expectation and volatility of L.

ABC plans to grow and diversify its portfolio by adding new obligors. All obligors are assumed to be identical but independent, and each has an initial value and exposure-at-default of \$100M.

ABC utilizes a risk metric S, which is defined as the volatility of credit portfolio losses over one year as a percentage of the portfolio exposure.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-1.png)

### Examiner Report

The candidates performed as expected on this section. Most candidates correctly calculated the expectation of L. Overall, candidates were less successful in correctly calculating the volatility of L. Partial credit was awarded for instances where candidates used correct formulas but made a calculation error.

## Part c

(i) Derive an expression for the volatility of L as a function of the number of obligors N.

(ii) Calculate the minimum number of obligors needed to reduce ABC's risk S below 5%.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-3.png)

### Examiner Report

The candidates performed below average on this section. Candidates who were successful on calculating the volatility of L in part (b), were generally more successful in deriving the expression in (c)i. For (c)ii, many candidates

## Part d

(i) Explain the Law of Rare Events as described in the Bolder reading.

(ii) Derive an approximation for the volatility of L based on the Law of Rare Events for large N, and considering p = 0.05 to be very small.

ABC has grown its portfolio to a total value of \$5 billion.

### Explanation

(i) When comparing loss distributions generated from a Binomial model

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-5.png)

### Examiner Report

The candidates performed poorly on this section. The candidates that accurately described the Law of Rare Events were generally successful in deriving the approximation in (d)ii. Many candidates omitted this part of the question.

## Part e

(i) Calculate the value of risk metric S using the approximation from (d)ii above.

(ii) Compare your estimate to the value obtained using an exact calculation.

### Explanation

(i) N = 5000 / 100 = 50

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2022f-q15-6.png)

### Examiner Report

The candidates performed poorly on this section. Candidates who were successful on part (d) generally performed well on part (e). Many candidates omitted this part of the question.
