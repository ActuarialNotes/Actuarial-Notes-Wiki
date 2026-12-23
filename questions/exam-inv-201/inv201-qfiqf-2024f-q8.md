---
id: "inv201-qfiqf-2024f-q8"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Delta Hedging"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Delta+Hedging
  - Concepts/Volatility
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2acd7187dffa60d5a23bdc72cc0f47cfe5352052e354a18ee64e341c85fd7726
  sources:
    - "SOA INV 201 curated past questions, Fall 2024, Question 8, PDF pp. 77-78, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2024, Question 8, PDF pp. 161-165, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024f-q8.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-4.png)

### Examiner Report

This question tests the candidates' understanding of the various kinds of volatilities and the interplay between the hedging assumptions vs. outcomes under a theoretical delta hedge construct. To do well on this question, the candidates need to demonstrate understanding of both the mathematical derivations of the hedging results with realized and implied volatilities, as well as the conclusions and implications under different paths of the underlying asset that could materialize.

Many candidates showed partial understanding of how to derive $dV_t$ leveraging Taylor's expansion and Black-Schole Equation, though only some are able to complete all the steps. Partial marks are given in these cases.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-5.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-6.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-7.png)

> [!note] Editor's note
> The present value should use $e^{-r(s - t)}$, as the examiners' comment says. The same holds for the question in part c.

### Examiner Report

Many candidates are able to partially solve the question with partial marks awarded. For part b), a minus sign is missing in the exponent (i.e. present value of total gain or loss should be $\int_t^T e^{-r(s-t)}dV_s$). Points are awarded if the candidates either followed the equation given or used the correct sign in their solutions themselves.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-8.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-9.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q8-10.png)

> [!note] Editor's note
> In part (ii), the value is lower for path 1 only if $\sigma_R > \Sigma$. If $\sigma_R < \Sigma$, both paths give a loss and the loss is smaller for path 1, so its value is higher.

### Examiner Report

Many candidates remembered the conclusions of how the hedged portfolios would behave if delta-hedged based on $\sigma_R$ vs. $\Sigma$. However, many could not apply the textbook knowledge to the given construct, and misunderstood the question as that the graphs given are paths of the hedged portfolios instead of the underlying asset. Partial marks are still given for the correct knowledge from the textbook.
