---
id: "inv201-qfiqf-2021f-q1"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Itō Isometry"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Itō+Isometry
  - Concepts/Itō+Integral
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:98d78b14d4ab121980ca68587b1f0e4b7a33fbc22428e81093b383cda13278c7
  sources:
    - "SOA INV 201 curated past questions, Fall 2021, Question 1, PDF p. 22, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2021, Question 1, PDF pp. 39-42, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021f-q1.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-1.png)

## Part a

Explain why $X_{t}$ is a normally distributed random variable for t > 0.

### Explanation

By Ito's lemma or Ito's product rule we have

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-2.png)

> [!note] Editor's note
> The signs of $X_t$ are reversed in the answer. It should be $X_t = tW_t - \int_0^t u\,dW_u$, as in part b. $X_t$ is still normal.

### Examiner Report

Candidates performed fairly on this question.

Candidates performed fairly well on this part. To receive full credit, candidates needed to note that we have a Riemann sum and the linear combinations of normal variables are normal and normality is preserved in the limit.

## Part b

Compute

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-3.png)

### Explanation

By Ito's lemma or Ito's product rule we have

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-6.png)

### Examiner Report

Candidates performed poorly on this part. Most candidates did not work through all the details of the whole derivation.

## Part c

Compute $Var[Y_t]$.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q1-7.png)

### Examiner Report

Candidates performed fairly well on this part. Most candidates were able to obtain partial credit by identifying the need to use Ito isometry.
