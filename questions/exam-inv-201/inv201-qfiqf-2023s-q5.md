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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f30149e2acae96887e100a2f94ea1ec323df3f87fdd00b1affc35c074da89fd7
  sources: []
  open_findings: 0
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

### Examiner Report

Most candidates performed poorly on this question. To receive full credit, candidates needed to use the appropriate formula and calculate the expectation correctly. An alternative answer was accepted if candidates assumed $r_{1}$=3%.
