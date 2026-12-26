---
id: "inv201-qfiqf-2020f-q1"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Stochastic Differential Equation"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Stochastic+Differential+Equation
  - Concepts/Itō's+Lemma
  - Concepts/Itō+Integral
  - Concepts/Itō+Isometry
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:48375f560c1f977c083cf81ce8fa03b2e2e435d0e31f3658980317d076c4b9d9
  sources:
    - "SOA INV 201 curated past questions, Fall 2020, Question 1, PDF pp. 7-8, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2020, Question 1, PDF pp. 7-10, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q1.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-1.png)

> [!note] Editor's note
> The exponent of $X_t$ should begin with $+\theta M_t$, not $-\theta M_t$. The examiners' comment says that the minus sign was a typo, and the answers use the plus sign.

## Part a

Show that $X_t$ satisfies the stochastic differential equation

$$dX_t = \theta f(t) X_t\, dW_t$$

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-2.png)

### Examiner Report

Overall, parts (a), (b), and (d) were answered well by most candidates. Part (c) presented some challenge, as did correctly justifying the normal distribution in part (e).

Most candidates answered this part well. The statement of the question included an extra minus sign in front of the $M_t$ term in the definition of $X_t$, which was a typo.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-5.png)

### Examiner Report

Most candidates attempted the alternative solution but did not receive full credit. Most did not remark that the integrand is deterministic thus implying normality.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-8.png)

### Examiner Report

Candidates struggled on this part of the question. Most used the alternative solution to arrive at the result.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-9.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-10.png)

### Examiner Report

Most candidates were able to derive the mean and variance correctly.

## Part e

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-11.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q1-12.png)

### Examiner Report

Most candidates did not adequately justify normality as it does not follow from being an Ito integral only. Candidates had to comment that the integrand was deterministic.
