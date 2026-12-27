---
id: "inv201-qfiqf-2023f-q5"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Euler-Maruyama Discretization"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Euler-Maruyama+Discretization
  - Concepts/Transition+Density
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d6f6a8c7e18762aad203b0cc108af3ce196eeaa125b913d619c2f3ad5b85b4bb
  sources:
    - "SOA INV 201 curated past questions, Fall 2023, Question 5, PDF p. 36, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2023, Question 5, PDF pp. 77-80, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q5.md
---

You are simulating real-world interest rate paths on every trading day from the following Vasicek model with parameters:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-1.png)

## Part a

Calculate the probability of simulating a negative interest rate for the next trading day.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-3.png)

### Examiner Report

This question tests candidates' understanding of interest rate calibrations. Most of the candidates earned full or partial credits from part (a) and (b), but only a few candidates earned partial credits from part (c).

Most of the candidates were able to use the correct formula for this question. Candidates earned partial credits if they used the correct formula but failed to calculate the final numbers. Full credit will be given to candidates who calculated the correct value.

## Part b

You generated a random number -1.96 from the standard normal distribution.

Calculate the simulated rate for the next trading day using

(i) the Euler-Maruyama discretization method.

(ii) the transition density method.

### Explanation

(i) Under Euler-Maruyama discretization

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-5.png)

> [!note] Editor's note
> In part (i), $\beta$ should be 1 - 0.3/252 = 0.99881, not 0.9980. The simulated rate is then 0.002640, not 0.002631.

### Examiner Report

Some of candidates earned partial credits for using the correct formulas and parameters but only a few candidates calculated the correct values.

## Part c

Compare and contrast the Euler-Maruyama discretization method and the transition density method for simulating interest rate paths in general and in this particular case for Vasicek model.

### Explanation

The Euler-Maruyama method is based on the first order discretization of a stochastic differential equation (or simiple discretization)

i.e.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-6.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-7.png)

### Examiner Report

Not many candidates attempted this question and some of them successfully identified Euler-Maruyama method is an approximating method and Transition density method is an exact method. However, few candidates pointed out that the differences between those two methods are minimal when s is small in the Vasicek model.
