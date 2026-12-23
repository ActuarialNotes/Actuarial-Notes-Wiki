---
id: "inv201-qfiqf-2023s-q3"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Girsanov's Theorem"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Girsanov's+Theorem
  - Concepts/Martingale
  - Concepts/Numeraire
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b1c7e615e9cb796b4f1b8f42b49c87b22a1ff15032ca8db5757d2f0692e986ff
  sources:
    - "SOA INV 201 curated past questions, Spring 2023, Question 3, PDF pp. 32-33, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2023, Question 3, PDF pp. 66-69, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023s-q3.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-2.png)

## Part a

Show that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-4.png)

### Examiner Report

Candidates generally performed well on this part. Candidates who stated $Z_{t}$ satisfied the properties solely due to $W_{t}$ and $V_{t}$ satisfying them only received partial credit as the question directed candidates to "show" the properties are satisfied

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-5.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-6.png)

### Examiner Report

Candidate who attempted to perform Ito's Lemma directly on $\ln(S_tE_t)$ often left out a cross-term. Those who first determined the form of $d(S_tE_t)$ or followed the alternate approach were most successful. Some candidates conflated the notion of arithmetic Brownian motion and martingale. A clear conclusion was required for full credit.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-7.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-8.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q3-9.png)

### Examiner Report

For full credit, candidates needed to show an understanding of Girsanov's Theorem as well as the form of a martingale under risk-neutral measure $\mathbb{Q}$. Many candidates only received partial credit for calculating the SDE of $e^{-rt}S_tE_t$.
