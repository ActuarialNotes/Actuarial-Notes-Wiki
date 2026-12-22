---
id: "cp351-qfiirm-2022s-q3"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Market Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Market+Risk
  - Concepts/Model+Risk
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2106769a9febb382c5ffe456363fb80d923b50a8883f3deb800b06787efc1021
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2022s-q3.md
---

You are provided the following historical data for CT:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2022s-q3-1.png)

The company is capable of creating three types of models:

- Lognormal
- GARCH
- Regime-Switching

Recommend which model above would best capture the features of CT's price.

### Explanation

Although it is unclear from this data that any of these models is appropriate, the Regime Switching Model would be most suitable for the following reasons:

- Volatility is clearly not constant, which is a limiting attribute of lognormal (i.e. a lognormal model would have a constant volatility). GARCH and RSLN models can exhibit this characteristic.
- Volatility appears to cluster. Again, this rules out lognormal but not GARCH or RSLN.
- High volatility seems to be correlated with sudden drops in prices/returns. A GARCH model would not handle this feature, but RSLN can.

### Examiner Report

This question tests the understanding of features of different models. In general, candidates performed well. Full credit is given to responses that clearly identified various the patterns from the graph and related the patterns correctly with the models. Partial credit is also given if not all the patterns are explained correctly. In addition to the model solution below, recommending GARCH model is also acceptable if proper justification is provided.
