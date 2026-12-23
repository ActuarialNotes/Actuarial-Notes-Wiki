---
id: "inv201-qfiqf-2021s-q10"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Market Price of Risk"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Market+Price+of+Risk
  - Concepts/Itō's+Lemma
  - Concepts/No-Arbitrage+Condition
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f827fcfe964deedbeb0c56065660eb87b4779cd5eae4fa38dd80f5dcdff9aed1
  sources:
    - "SOA INV 201 curated past questions, Spring 2021, Question 10, PDF pp. 20-22, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2021, Question 10, PDF pp. 36-39, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q10.md
---

Consider a Vasicek model of interest rates as follows:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-1.png)

> [!note] Editor's note
> In the condition, the term $\tfrac12\,\partial^2Z/\partial r^2$ should be $\tfrac12\sigma^2\,\partial^2Z/\partial r^2$ for each bond.

## Part a

Compare $m(r, t)$ with an arbitrage-free parameter $m^*(r, t)$ and explain the meaning of the parameters when $m^*(r, t) = \gamma^*(\bar{r}^* - r)$.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-3.png)

### Examiner Report

Overall, candidates performed as expected on this question. There was a mistake in the given equation for A(t;T). However, credit was given when it was due; candidates were not penalized for using the correct or incorrect version equation. The model solution showed the work assuming candidates used the equation for A(t;T) given in the question.

Partial credit was awarded for candidates who demonstrated some understandings with regard to risk-neutral vs. real world as well as mean reversion.

## Part b

Consider the following parameters estimated as follows:

$\gamma = 0.3262$; $\bar{r} = 5.09\%$; $\sigma = 2.21\%$; $\gamma^* = 0.4653$; $\bar{r}^* = 6.34\%$

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-4.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-6.png)

> [!note] Editor's note
> The $A(t;T)$ given has a mistake, as the examiners' comment on part a says. In the Vasicek model $A(t;T) = \left(B(t;T) - (T - t)\right)\left(\bar r^* - \frac{\sigma^2}{2\gamma^{*2}}\right) - \frac{\sigma^2B(t;T)^2}{4\gamma^*}$. With it the extra term cancels, and under the risk-neutral measure the expected return on the bond is $E(r_t)$. The result in part b follows only from the formula as given.

### Examiner Report

Partial credit was awarded for candidates who showed the appropriate partial derivatives and applying them using Ito's Lemma.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-7.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-8.png)

> [!note] Editor's note
> With the correct $A(t;T)$ (see the note in part b), the risk-neutral expected return is 2%, the short rate.

### Examiner Report

The zero-coupon bond prices given were not correct for the given risk-neutral parameters. However, credit was given where it was due.

## Part d

Calculate the value of a call option with 1 year to maturity ($T_{0}$ = 1) , strike price K = 0.9 , written on a zero-coupon bond with 5 years to maturity.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q10-9.png)

> [!note] Editor's note
> The value works out to 0.0245, not 0.02425.
