---
id: "f2pc-an-002"
exam: "Exam F2PC"
topic: "Best-Estimate Reserve"
learning_objective: "Estimating unpaid claims – basic topics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Best-Estimate+Reserve
  - Concepts/Reserve+Communication
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6cda1f09ed106770224744700046267df602473cc77e46d1eaa77950de072d0e
  sources:
    - "ASOP 43 (ASB), s. 2.1, 3.3, 4.1, PDF pp. 7-9, 14, https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop043_159.pdf, sha256:776302c442cb8d3210fc41269d38caeec4c547da8159084b80fa2ac4ce949cce"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, Chapters 13 and 15, PDF pp. 290-298, 351-353, https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2pc/f2pc-an-002.md
---

An actuary's report on an insurer's commercial property claims contains one conclusion: "Our best estimate of the reserve is \$84 million." The report also shows these indications:

| Method | Paid chain ladder | Reported chain ladder | Expected loss | Bornhuetter-Ferguson (reported) |
|---|---|---|---|---|
| Unpaid claims (\$ millions) | 102 | 80 | 76 | 78 |

The claims department began to pay claims faster during the year. The \$84 million is the average of the four methods.

## Part a (2 points)

Evaluate the actuary's selection of \$84 million.

### Explanation

The selection is probably biased upwards. When claims are paid faster, paid claims at the valuation date are higher than the historical pattern implies. The paid chain ladder method treats this as higher ultimate claims, so its \$102 million is overstated.

An equal average gives this method a weight of 25%. The other three indications lie between \$76 million and \$80 million, with an average of \$78 million. The actuary should adjust the paid triangle for the change in settlement speed, or give the method no weight. The actuary should also confirm that case reserves, which the reported methods use, were not affected by the change.

## Part b (2 points)

Identify four items the report should state so that a reader knows what the \$84 million measures.

### Explanation

Any four of these are acceptable:

- the measure intended, such as the mean or a percentile of possible outcomes
- the valuation date of the estimate, and the accounting date
- whether the amount is discounted for the time value of money
- whether it is gross or net of reinsurance, salvage and subrogation
- which claim adjustment expenses it includes
- whether it includes a margin above the best estimate

ASOP 43 says that "best estimate" alone does not identify the intended measure, because it describes the quality of the estimate rather than its purpose.

Source: ASOP 43, section 3.3; Friedland, *Estimating Unpaid Claims Using Basic Techniques*.
