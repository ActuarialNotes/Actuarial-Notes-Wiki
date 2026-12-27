---
id: "pcpa-an-011"
exam: "Exam PCPA"
topic: "Actuarial Communication"
learning_objective: "Model Interpretation and Presentation"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Actuarial+Communication
  - Concepts/Loss+Ratio
answer: "B"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f11fc4effc04def56135264050ad8ff3a4a8f6bcc764c5188632dd9cc8b29e35
  sources:
    - "Knaflic, Storytelling with Data (publisher's excerpt), ch.1 The Importance of Context, PDF pp.2-5 (who the audience is, what it needs to know or do; show the finding, not the work), sha256:011e9fa7aa8764747365485e09b555e4ab9639ba3213c67275f8b80f922a3bf8 — https://media.wiley.com/product_data/excerpt/57/11190022/1119002257-4.pdf"
    - "ASB, ASOP No. 41 Actuarial Communications (Dec 2010), §3.1.2 clarity for the intended user, §3.4.1 uncertainty, PDF pp.9-10, sha256:7b3cb1144736290c1a53075f869c8b6514af8c5c24008798e1449a6d9dce1999 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop041_120.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-011.md
---

An actuary must open a two-page summary of a new auto pricing model for the chief operating officer, who has no modelling background and will decide whether to adopt it. The project's findings are:

- The expected loss ratio falls by about 2 points, and the plausible range is 1 to 3 points.
- Premiums rise by more than 10% for 8% of customers.
- The Gini index on holdout data rises from 0.24 to 0.31.

Which sentence is the best opening?

- A) The new model raises the Gini index on holdout data from 0.24 to 0.31, so it separates good risks from bad better than the current plan.
- B) The new model should cut our loss ratio by about 2 points, likely between 1 and 3, and would raise premiums by more than 10% for 8% of customers.
- C) We collected four years of policy and claim data, tested 36 candidate variables and kept 14 of them, as the next two pages describe.
- D) The new model will cut our loss ratio by exactly 2 points next year, so adopting it carries no financial risk for the company.
- E) The new model is a major improvement on the current plan, and we strongly recommend that the company adopts it as soon as it can.

## Explanation
A summary for a non-technical decision-maker leads with the answer, in the business's own units, and states the uncertainty plainly. **B** gives the gain in loss ratio points, its range, and the effect on customers that the officer has to weigh against it. The answer is **B**.

**Why not the others**

- **A** is true, but it leads with a statistic this reader doesn't use and leaves out what it means for results or customers. It belongs in the technical report.
- **C** describes the work done. The reader has to wait for the finding, and the variable counts don't help the decision.
- **D** turns an estimate with a range of 1 to 3 points into a promise, and "no financial risk" is not among the findings.
- **E** gives a recommendation with no figure behind it, so the officer can't judge it.

**Reading:** Knaflic, *Storytelling with Data*, Chapter 1, on starting from who the audience is and what they need to know or do.
