---
id: "pa-an-012"
exam: "Exam PA"
topic: "Data Visualization"
learning_objective: "Data Exploration and Visualization"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Data+Visualization
  - Concepts/Double+Lift+Chart
  - Concepts/Holdout+Sample
answer: "E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6100930e6d267a949819de9d26349c7059f1c3a62330f4b41e0791ea3e113f6f
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §7.2.2 Double Lift Charts, PDF pp.88-89 (proposed model against current plan); §7.1 PDF p.86 (use holdout data), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Few, Effectively Communicating Numbers (Perceptual Edge), tables for looking up precise values; avoid 3-D graphs, sha256:4de4c11e00faec2ea5fb3f4f31e240908e8356808a0253938d268359144f3a4e — https://www.perceptualedge.com/articles/Whitepapers/Communicating_Numbers.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pa/pa-an-012.md
---

Underwriting management must decide whether to replace the current auto rating plan with a new pricing model. The actuary's report to them can lead with one exhibit. Which exhibit best supports their decision?

- A) A table of the model's 40 coefficients with their standard errors
- B) A QQ plot of the model's deviance residuals on the training data
- C) A histogram of the model's fitted pure premiums
- D) A 3-D bar chart of actual loss cost by decile on training data
- E) A double lift chart against the current plan on holdout data

## Explanation

Management needs to see whether the new model separates good risks from bad better than the current plan does, on data the model has not seen. A double lift chart sorts the holdout policies by the ratio of the two plans' predictions and shows, in each bucket, which plan's prediction is closer to the actual loss cost. It answers the decision directly, so the answer is **E**.

**Why not the others**

- **A** is a table, which suits precise individual values. Forty coefficients with standard errors do not show whether the model segments risks better, and a business audience cannot read that from them.
- **B** is a working diagnostic of the distribution assumption. It belongs in a technical appendix, not at the head of a report to management.
- **C** shows the spread of the predictions but not whether they match actual losses.
- **D** is built on the training data, where a flexible model always looks good, and the 3-D effect adds ink that carries no data and distorts the bar heights.
