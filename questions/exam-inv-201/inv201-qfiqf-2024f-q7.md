---
id: "inv201-qfiqf-2024f-q7"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Transition Density"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Transition+Density
  - Concepts/Euler-Maruyama+Discretization
  - Concepts/Model+Calibration
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c4a18d020b21ace2fcf299ab427ea21e461f930dec07f691d194afa82bb87e46
  sources:
    - "SOA INV 201 curated past questions, Fall 2024, Question 7, PDF pp. 42-45, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2024, Question 7, PDF pp. 93-96, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024f-q7.md
---

You are given one-month daily treasury bill yields (annualized) over 500 consecutive trading days in the daily\_data table. There are 252 trading days per year. You would like to fit the CIR model,

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-1.png)

## Part a

Compare and contrast these two methods.

### Explanation

Euler discretiztion involves discretizing the CIR SDE

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-3.png)

### Examiner Report

This question tests candidates' knowledge on the model calibration techniques.

Candidates performed below expectation on this part. Partial credits were awarded to candidates who have identified each component in the model solution.

## Part b

You are given the attached R code snippets with outputs.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-8.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-9.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-4.png)

### Explanation

From R output

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-5.png)

### Examiner Report

Candidates performed as expected on this part.

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-6.png)

### Explanation

From the output

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-7.png)

### Examiner Report

Candidates performed as expected on this part.

## Part d

Recommend an estimate method between Euler discretization method and the transition density method.

### Explanation

From the second output even though MLE method converges, there are some warnings; warnings could be problamtics.

Two estimates are vastly different.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-10.png)

> [!note] Editor's note
> The output doesn't show any warnings from the second method. It prints `options()$nwarnings`, which is the largest number of warnings that R keeps, 50 by default. The Euler fit is also weaker than the answer says. Its constant term, which $\gamma$ and $\bar r$ depend on, has a p-value of 0.118.

### Examiner Report

Candidates performed below expectation on this part. Partial credit was given for each component answered correctly.
