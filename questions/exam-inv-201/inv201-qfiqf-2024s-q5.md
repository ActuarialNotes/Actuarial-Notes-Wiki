---
id: "inv201-qfiqf-2024s-q5"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Market Price of Risk"
learning_objective: "Valuation of Derivatives"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Market+Price+of+Risk
  - Concepts/Stochastic+Differential+Equation
  - Concepts/Itō's+Lemma
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6531f2ceb316264c67a96227f5a6031c17d3465f7badc1b70b0cb9da1d42024f
  sources:
    - "SOA INV 201 curated past questions, Spring 2024, Question 5, PDF pp. 38-39, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2024, Question 5, PDF pp. 83-86, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024s-q5.md
---

The Vasicek model of interest rates is

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-1.png)

## Part a

Show that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-4.png)

### Examiner Report

This question tests candidates' understanding of the fundamentals of stochastic differential and model calibration under both risk-neutral and real-world measures. Most candidates performed very well in part (a) and (b), but not many candidates earned points in part (c) and (d).

Most Candidates successfully derived the formulas of the expectation and variance.

## Part b

Determine the market price of interest risk.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-6.png)

### Examiner Report

Most candidates successfully identified the formula of market price.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-7.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-8.png)

> [!note] Editor's note
> The diffusion term should be worked with the volatility of 0.01, not 0.1. The figure printed, -0.063212, uses 0.01. The working in part d has the same misprint.

### Examiner Report

Less than half of the candidates successfully identified the diffusion term in the risk-neutral process and calculated correctly. Candidates earned partial credits if they can identify the correct formula or claim the correct drift term.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-9.png)

### Explanation

From part (d)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024s-q5-10.png)

### Examiner Report

Few candidates preformed perfectly in this part by using the correct equation to move from risk-neutral process to real-world process. Candidates earned partial credits if they can state the drift term didn't change from part (c).
