---
id: "inv201-qfiqf-2021s-q3"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Martingale"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Martingale
  - Concepts/Itō+Isometry
  - Concepts/Itō+Integral
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bb27dbf2a7aa04fc700f4f4e17dba06dafb3df41b1a1d5cf3567da6cc58494b4
  sources:
    - "SOA INV 201 curated past questions, Spring 2021, Question 3, PDF pp. 16-17, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2021, Question 3, PDF pp. 27-30, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q3.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-3.png)

### Examiner Report

This question tests candidates' knowledge of Ito's lemma, Ito's isometry, martingales, and basic properties of Brownian Motion. Most candidates did well on this question. Some candidates did not state what rules and formulas they were applying to from step to step.

Most candidates did well on this part. The few candidates who did badly tried to decompose the wrong term and failed to state the independence of $W_s^3$ and $W_t - W_s$.

## Part b

Determine the value of c such that $W_t^3 - ctW_t$ is a martingale.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-4.png)

### Examiner Report

Most candidates did well on this part. Some candidates pursued the alternate solution of using Ito's lemma and setting the drift term to 0.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-5.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-6.png)

### Examiner Report

Most candidates did well on this part. However, some candidates mistook the integral $\int_0^t W_u\,du$ for $\int_0^t W_u\,dW_u$ and said it is a martingale. Some candidates failed to apply stochastic integrals clearly and effectively to show that $X_t$ is not a martingale.

## Part d

Calculate

(i) $E[V^2]$

(ii) $E[VY]$

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q3-8.png)

### Examiner Report

Most candidates did well on this part. Some candidates lost points for not mentioning Ito's Isometry in part (i) or not stating the independence of V and G in part (ii).
