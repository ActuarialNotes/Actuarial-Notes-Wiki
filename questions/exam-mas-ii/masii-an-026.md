---
id: "masii-an-026"
exam: "Exam MAS-II"
topic: "Bühlmann Credibility"
learning_objective: "Introduction to Credibility"
difficulty: easy
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/Bühlmann+Credibility
  - Concepts/Expected+Value+of+Process+Variance
  - Concepts/Variance+of+Hypothetical+Means
answer: "A, B, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b9869eb85f0df505dbe7b34bc392223d1c7f330ccf7b94d8966bf0c1ce54c14e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-026.md
---
A risk's Bühlmann credibility is $Z = \dfrac{n}{n + k}$ with $k = \dfrac{\text{EPV}}{\text{VHM}}$, where EPV is the expected value of the process variance and VHM the variance of the hypothetical means. Each change below is made on its own. Which of them **increase** $Z$?

Select every option that applies.

- A) Observing the risk for more years
- B) A larger VHM, with the EPV unchanged
- C) A larger EPV, with the VHM unchanged
- D) A smaller EPV, with the VHM unchanged
- E) A larger overall mean, with the EPV and VHM unchanged

## Explanation

$Z$ rises when $n$ rises or $k$ falls, and $k$ falls when the risks differ more from each other (VHM up) or each risk's own results are steadier (EPV down). The answer is **A, B and D**.

- **A** applies: more years means a larger $n$ for the same $k$.
- **B** applies: a larger VHM means the risks really differ, so a risk's own experience says more about it.
- **C** does not: a larger EPV means noisier experience, so $k$ rises and $Z$ falls.
- **D** applies: steadier experience lowers $k$.
- **E** does not: the overall mean is the complement the estimate is shrunk toward. It does not enter $Z$.
