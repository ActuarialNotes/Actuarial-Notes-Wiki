---
id: "inv201-qfiqf-2023s-q2"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Numeraire"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Numeraire
  - Concepts/Girsanov's+Theorem
  - Concepts/Martingale
  - Concepts/Itō's+Lemma
  - Concepts/Exotic+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:dfb9644408b26db861e5f607ec81512c8b5017fd4906c91330f7c50b854a69e1
  sources:
    - "SOA INV 201 curated past questions, Spring 2023, Question 2, PDF pp. 31-32, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2023, Question 2, PDF pp. 61-66, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023s-q2.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-5.png)

### Examiner Report

In general, this part of the question was the one found most accessible for candidates. Most candidates derived part i) correctly. A handful found part ii) difficult. Many used their results in i) to justify ii), despite being asked explicitly to show "using the definition" which means the martingale property must be shown explicitly. Others did not adequately demonstrate the martingale property and mixed up when you could remove arguments outside of the expectation. Many failed to show that E(abs(M(t)) could be simplified to M(0)

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-6.png)

### Explanation

Candidates could apply a number of approaches to derive the RN-derivative, but since the question states "write-down", they will receive full marks for writing down the correct expression and simplifying to the final answer.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-7.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-8.png)

### Examiner Report

Of all parts, candidates did the poorest on this section. Most left it blank and/or incorrect. A handful knew the standard definition of the RN derivative but very few successfully provided the correct expression. Another small handful knew the definition but incorrectly derived an expression involving the other asset/numeraire pair and not Q and the risk-free asset.

## Part c

Determine, using Ito's lemma and Girsanov Theorem, whether the normalized process

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-9.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-10.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-11.png)

### Examiner Report

Overall, candidates performed fairly well on this question with most recognizing it was not a Q-martingale but was a $\mathbb{Q}^A$-martingale. Some lost marks by not including clear statements that it was not a Q martingale (and instead relied upon the examiner to infer the candidate knew because it had a drift term in the stochastic dynamics it was not a martingale). Some made errors in the Q dynamics but correctly applied Girsanov's theorem to find the dynamics under $\mathbb{Q}^A$ and were not penalized again for the mistake under Q. Some candidates missed full marks as they did not adequately explain that it was Girsanov's theorem that let them incorporate the $\mathbb{Q}^A$ Brownian motion, instead just applying the transformation without any justification.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-12.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-13.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q2-14.png)

> [!note] Editor's note
> The denominator of $d_1$ and $d_2$ should be $|\alpha - \vartheta|\sqrt T$. The formula printed holds only when $\alpha > \vartheta$, and the question says only that they differ.

### Examiner Report

More than half of candidates attempt this question; however, few attempts were successful, and overall marks were low on this part. A very small minority of candidates were able to achieve near full marks. There was a very similar (and harder) question on the Spring 2022 paper that would have prepared candidates for this one.
