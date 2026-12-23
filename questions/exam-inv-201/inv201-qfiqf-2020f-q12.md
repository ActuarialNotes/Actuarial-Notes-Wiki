---
id: "inv201-qfiqf-2020f-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Forward Measure"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Forward+Measure
  - Concepts/Numeraire
  - Concepts/Girsanov's+Theorem
  - Concepts/Itō's+Lemma
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1209ab9248fe2a4978ef28120d0c0cbc4646e0b5ff1240694b5cdcc8463cf1e0
  sources:
    - "SOA INV 201 curated past questions, Fall 2020, Question 12, PDF pp. 13-14, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2020, Question 12, PDF pp. 20-22, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2020f-q12.md
---

Consider a short rate process given by

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-2.png)

## Part a

Show, using Ito's Lemma, that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-3.png)

### Explanation

From Ito's lemma it's straightfoward to have

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-5.png)

### Examiner Report

This question is to test candidates on how to apply Ito's Lemma and the concept of Martingale.

Overall, candidates did well on this part. Alternative approaches such as using product rule, quotient rule, etc. were also awarded full marks provided derivation was done correctly.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-7.png)

### Examiner Report

Candidates did well on part (b)(i). However, very few candidates were able to apply Feynman-Kac theorem correctly. Partial marks were awarded for stating the theorem and identifying R(r)=0.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-8.png)

### Explanation

By the Ito's lemma and the Fundamental Pricing equation,

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2020f-q12-9.png)

### Examiner Report

Candidates did very poorly on this part.
