---
id: "inv201-qfiqf-2022s-q2"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Option Greeks"
learning_objective: "Applications and Risks of Derivatives"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Option+Greeks
  - Concepts/Risk-Neutral+Valuation
  - Concepts/Exotic+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:799776451e425938252f89ad19596426cc42a946de2e94d068cb2a3cd9b0b465
  sources:
    - "SOA INV 201 curated past questions, Spring 2022, Question 2, PDF pp. 58-59, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2022, Question 2, PDF pp. 125-128, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022s-q2.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-1.png)

## Part a

Show that:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-3.png)

### Examiner Report

This question attempts to test candidates' understanding of martingales and the valuation of non-standard options. Candidates' performance was uneven.

Most candidates did not receive full credit for part (i). Many simply re-stated the premise of the problem. Some mistakenly stated the indicator function was equivalent to a probability. To receive full credit, the indicator function needed to be explicitly incorporated within the proof.

Candidates who attempted part (ii) generally performed as expected. To receive full credit, candidates needed to demonstrate an understanding of the distribution of $S_t$. Credit was not given for correct final answers provided without justification.

## Part b

Show that:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-4.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-5.png)

### Examiner Report

Candidates who attempted part (i) did well. A key element of the solution is recognizing that the expectation of the indicator function is the probability of the indicated event.

Candidates performed poorly on part (ii). Most did not attempt a solution or wrote very minimal work that earned no credit. As implied by the statement candidates were asked to show, candidates needed to relate $S_3$ and $S_5$, similarly to the work expected in (b)(ii). In fact, much of the elements of a full credit response parallel that of the prior question.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-7.png)

### Examiner Report

Candidates performed reasonably well. A common mistake was not to include an appropriate discount factor in calculating $V_t$, thereby providing the expected payoff rather than the price. Candidates still received credit for their delta response if it was consistent with their answer for $V_t$.

## Part d

Critique your coworker's claim.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022s-q2-8.png)

### Examiner Report

Candidates performed poorly on this part. To receive full credit, responses needed to highlight that the nature of the Greeks of this option changes once $S_3$ is known and fixed. Candidates needed to understand that the responses in parts (c) and (d) assumed $t < 3$.
