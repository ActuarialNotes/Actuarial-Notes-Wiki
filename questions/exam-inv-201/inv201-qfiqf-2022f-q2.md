---
id: "inv201-qfiqf-2022f-q2"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "No-Arbitrage Condition"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/No-Arbitrage+Condition
  - Concepts/Risk-Neutral+Valuation
  - Concepts/Exotic+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d14994f9dd2138a4696f260fd749d2cb61b7d8502726e2f8d908849284825283
  sources:
    - "SOA INV 201 curated past questions, Fall 2022, Question 2, PDF pp. 29-30, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2022, Question 2, PDF pp. 56-58, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2022f-q2.md
---

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-1.png)

## Part a

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-2.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-3.png)

### Examiner Report

Candidates did poorly on this part. Many failed to recognize the conditions needed to avoid arbitrage.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-4.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-5.png)

### Examiner Report

Candidates did well on this part.

## Part c

Calculate the real-world probability that the double barrier option will be exercised.

### Explanation

Since the upper barrier is 290, the barrier can be hit only if all 5 stock price movements are up.

In the same manner, the lower barrier 70 can be hit only if the first 4 movements are all down.

Therefore, the real-world probability of the double barrier option being exercized is:

$(0.65)(0.6)(0.55)(0.5)^2 + (0.35)(0.4)(0.45)(0.5) = 8.5125\%$.

> [!note] Editor's note
> The up-move probability in year 5 is 0.7 - 5/20 = 0.45, not 0.5. The answer should be (0.65)(0.6)(0.55)(0.5)(0.45) + (0.35)(0.4)(0.45)(0.5) = 7.98%, not 8.51%.

### Examiner Report

Candidates did poorly on this part. Many incorrectly states that 5 down movements were needed to exercise the barrier option.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-6.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-7.png)

### Examiner Report

Candidates did well on this part.

## Part e

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-8.png)

### Explanation

The risk-neutral expected payoff of the option at time 5 is

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-9.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2022f-q2-10.png)

### Examiner Report

Candidates did well on this part. Candidates that incorrectly performed previous parts were not penalized for the same mistakes again.
