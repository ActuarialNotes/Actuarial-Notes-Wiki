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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:70879146302c6da970bd5c236a600bd2753d4726512cd019b728483bbc5ca4da
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023f-q5.md
---

You are simulating real-world interest rate paths on every trading day from the following Vasicek model with parameters:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-1.png)

## Part a

Calculate the probability of simulating a negative interest rate for the next trading day.

You generated a random number -1.96 from the standard normal distribution.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-3.png)

### Examiner Report

This question tests candidates' understanding of interest rate calibrations. Most of the candidates earned full or partial credits from part (a) and (b), but only a few candidates earned partial credits from part (c).

Most of the candidates were able to use the correct formula for this question. Candidates earned partial credits if they used the correct formula but failed to calculate the final numbers. Full credit will be given to candidates who calculated the correct value.

## Part b

Calculate the simulated rate for the next trading day using

(i) the Euler-Maruyama discretization method.

(ii) the transition density method.

### Explanation

(i) Under Euler-Maruyama discretization

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-4.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-5.png)

### Examiner Report

Some of candidates earned partial credits for using the correct formulas and parameters but only a few candidates calculated the correct values.

## Part c

Compare and contrast the Euler-Maruyama discretization method and the transition density method for simulating interest rate paths in general and in this particular case for Vasicek model.

### Explanation

i.e.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-6.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023f-q5-7.png)

### Examiner Report

Not many candidates attempted this question and some of them successfully identified Euler-Maruyama method is an approximating method and Transition density method is an exact method. However, few candidates pointed out that the differences between those two methods are minimal when s is small in the Vasicek model.The Euler-Maruyama method is based on the first order discretization of a stochastic differential equation (or simiple discretization)
