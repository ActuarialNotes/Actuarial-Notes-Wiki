---
id: "inv201-qfiqf-2023s-q5"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Model Calibration"
learning_objective: "Valuation of Derivatives"
difficulty: medium
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Model+Calibration
  - Concepts/Yield+Curve
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9e9885dd683357be4cfa132994f39da05c775ea3601efb44b3a1279ce81c331a
  sources:
    - "SOA INV 201 curated past questions, Spring 2023, Question 5, PDF pp. 33-34, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2023, Question 5, PDF pp. 69-71, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2023s-q5.md
---

Using the current yield curve and cap prices you have calibrated the Hull-White model below

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-2.png)

## Part a

Explain whether the fitted model is a true arbitrage-free model.

### Explanation

The fitted yield curve is obtained by fitting a third degree polynomial to 20 points. It may have done through least square or "lm" using R.

It is very unlikely the fit will be perfect as least square fit just minimizes the errors, not making them zero.

Also gamma and sigma are obtained by fitting five cap prices so those estimates with the 3 degree polynomial would be unlikely to produce a perfect fit to yield curve and cap prices, so the calibrated model is not truly arbitrage free.

### Examiner Report

The question tested candidates on quantitative tools and techniques for modeling the term structure of interest rates with the Hull-White model. Candidates performed well on part (e) which tested their ability to calculate the price of an option. Candidates performed poorly on parts (a)-(d).

Most candidates answered this question incorrectly and stated that the Hull-White model is an arbitrage-free model.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-3.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-4.png)

### Examiner Report

Candidates performed below expectation on this question. A common mistake was to take the derivative of r(0,t).

## Part c

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-5.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-6.png)

### Examiner Report

Many candidates were able to identify the correct initial formula to use. Most candidates struggled to convert the formula to decimal numbers.

## Part d

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-7.png)

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2023s-q5-8.png)

> [!note] Editor's note
> The $f(0, 1.25)$ given does not agree with the fitted curve. By the formula in part b the curve gives $f(0, 1.25)$ = 0.0857, and the answer already uses the curve's $f(0, 1)$ = 0.0581. With both from the curve, the expected rate is 3.06%, not -1.9%.

### Examiner Report

Most candidates performed poorly on this question. To receive full credit, candidates needed to use the appropriate formula and calculate the expectation correctly. An alternative answer was accepted if candidates assumed $r_{1}$=3%.
