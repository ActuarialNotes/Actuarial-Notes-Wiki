---
id: "pcpa-an-002"
exam: "Exam PCPA"
topic: "Business Strategy"
learning_objective: "Model Diagnostics and Selection"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Business+Strategy
  - Concepts/AUROC
  - Concepts/Holdout+Sample
answer: "E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a1a8a8019d2d6ac4e49ed06e5e858d9cbb38e45bde32357a2ae9fb60e7908f3f
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §7.3.1 PDF pp.92-95 (ROC over all thresholds, AUROC as the area, threshold is a business decision), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-002.md
---

An underwriting department can inspect 10% of its new commercial submissions. It wants the inspections to reach as many of the submissions that will have a large loss as possible. Two models score each submission's probability of a large loss. On a holdout sample of 10,000 submissions, 100 of which had a large loss, the results are:

| | Model 1 | Model 2 |
| :--- | ---: | ---: |
| AUROC | 0.78 | 0.76 |
| Large losses in the top 10% of scores | 30 | 42 |
| Large losses in the top 20% of scores | 65 | 62 |
| Large losses in the top 50% of scores | 92 | 85 |

Which model should the department use, and why?

- A) Model 1, because its AUROC shows that it ranks submissions better overall
- B) Model 1, because it finds more of the large losses in the top 20% and the top 50%
- C) Model 2, because it finds more of the large losses at every cutoff shown
- D) Either model, because an AUROC difference of 0.02 is too small to change the inspections
- E) Model 2, because it finds more of the large losses within the inspection budget

## Explanation
The department acts only on the 10% of submissions with the highest scores, so the model is judged on that group:

- Model 1 finds 30 of the 100 large losses there.
- Model 2 finds 42 of the 100.

With the same number of inspections, Model 2 reaches 12 more large losses. The answer is **E**.

**Why not the others**

- **A** uses a measure that averages over every possible cutoff. Model 1's higher AUROC comes from submissions further down the ranking, which will not be inspected.
- **B** reads the right kind of figure at the wrong cutoff. The top 20% would matter if the budget were doubled.
- **C** picks the right model for a reason the table contradicts. Model 1 finds more at 20% (65 against 62) and at 50% (92 against 85).
- **D** assumes that similar AUROCs mean similar decisions. At the 10% cutoff the two models differ by 12 large losses in 100.
