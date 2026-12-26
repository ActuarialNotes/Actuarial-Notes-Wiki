---
id: "inv201-qfiqf-2021f-q3"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Put-Call Parity"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Put-Call+Parity
  - Concepts/Replicating+Portfolio
  - Concepts/Martingale
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6c53f9cf5befaaec77ea16b6e7e927b874f035105b1f12c7a67e5c3e0572edf4
  sources:
    - "SOA INV 201 curated past questions, Fall 2021, Question 3, PDF pp. 24-26, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2021, Question 3, PDF pp. 46-48, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021f-q3.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-2.png)

### Explanation

Part (i)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-3.png)

### Examiner Report

This question tests candidates' understanding of Ito Lemma and martingales. Candidates did well overall in this question. Several candidates were able to come up with alternative solutions in some parts.

Candidates did well in part (i) and (iii). A common oversight was not using Ito Lemma in part (ii).

## Part b

Prove that $C_t(K, T) - P_t(K, T) = S_t - Ke^{-r(T-t)}$, $t < T$.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-4.png)

### Examiner Report

Candidates did well in this part. Alternate solutions were accepted for full credit as long as they didn't assume the Put-Call parity formula as given.

## Part c

A European chooser option, V, with exercise time $T_c < T$ is the option to choose, at time $T_{c}$ , between a put and a call with identical maturity T and strike price K. Its payoff at $T_{c}$ is $\max(P_{T_c}, C_{T_c})$.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-5.png)

### Explanation

Use the put-call parity from part (c),

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021f-q3-6.png)

> [!note] Editor's note
> The question defines $\pi_t^d$ as the price divided by $B_t$. The right-hand side of the statement to prove is the price itself, $\pi_t(V)$.

### Examiner Report

Candidates were able to start this part successfully, but most were not able to connect risk-neutral expectation to earn full credit.
