---
id: "f2fie-an-251"
exam: "Exam F2FIE"
topic: "Feature Engineering"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Feature+Engineering
answer: "D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:86c8487d97dbda6e114058119c485613c9697298838e415a9a6dd01e7ca47f12
  sources:
    - "American Academy of Actuaries, Big Data and the Role of the Actuary (2018), on preparing data, sha256:e49569581e9e2c6d273adb36ffb55020b1c1499efbca2c08c5b353019da74fda — https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-251.md
---

A model is to predict, on the day a claim is reported, if the claim will end in a lawsuit. Which feature should be left out?

- A) Number of days between the accident and the report
- B) Number of the claimant's earlier claims with the insurer
- C) Number of words in the first report that describe pain
- D) Total amount paid to outside lawyers on the claim
- E) Average rate of lawsuits in the claimant's province over the three years before the report

## Explanation

Payments to outside lawyers happen after the claim has become a dispute, so on the day of the report the figure is always zero. In past data it predicts lawsuits almost perfectly, because it is a result of them. A model trained on it would look excellent and be useless when used.

**Why not the others**

- **A** — Known on the day of the report.
- **B** — Known from the insurer's records before the report.
- **C** — Taken from the first report itself.
- **E** — An average of the target, but over earlier years only, so nothing about this claim is in it.

The test for each feature is whether its value would be known at the time of the prediction.

Source: American Academy of Actuaries, [*Big Data and the Role of the Actuary*](https://www.actuary.org/wp-content/uploads/2018/06/BigDataAndTheRoleOfTheActuary.pdf) (June 2018), on preparing data for predictive models. The example is the solution's own.
