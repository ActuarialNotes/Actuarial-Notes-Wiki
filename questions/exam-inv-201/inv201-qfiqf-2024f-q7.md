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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a6b7be50cc11194d161a5b9e631bd2717528effc9ac09b77be2baedef9a5b7ad
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024f-q7.md
---

You are given one-month daily treasury bill yields (annualized) over 500 consecutive trading days in the daily\_data table. There are 252 trading days per year. You would like to fit the CIR model,

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-1.png)

## Part a

Compare and contrast these two methods.

You are given the attached R code snippets with outputs.

### Explanation

Euler discretiztion involves discretizing the CIR SDE

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-3.png)

### Examiner Report

This question tests candidates' knowledge on the model calibration techniques.

Candidates performed below expectation on this part. Partial credits were awarded to candidates who have identified each component in the model solution.

## Part b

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

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-8.png)

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-9.png)

### Explanation

From the second output even though MLE method converges, there are some warnings; warnings could be problamtics.

Two estimates are vastly different.

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q7-10.png)

### Examiner Report

Candidates performed below expectation on this part. Partial credit was given for each component answered correctly.
