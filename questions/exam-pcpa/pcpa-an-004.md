---
id: "pcpa-an-004"
exam: "Exam PCPA"
topic: "Stakeholder Reporting"
learning_objective: "Dealing with Data"
difficulty: medium
type: multiple-select
bloom: analyze
wiki_link:
  - Concepts/Stakeholder+Reporting
  - Concepts/Data+Quality
  - Concepts/Predictive+Analytics
  - Concepts/Case+Adequacy
answer: "A, C, D"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2dbe6a86a9d0459192b582f97aa239c1744cb249e285affe7cd86aeb00dbab54
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-004.md
---

An actuary is building a personal auto pricing model that predicts direct incurred losses, before reinsurance, from accident years 2021 to 2024. Before fitting it, the actuary asks other departments what they know that could matter. Which of these answers should change the data or the variables used in the model?

Select every option that applies.

- A) Claims: "We began setting higher case reserves on open injury claims in July 2023."
- B) Marketing: "Our goal is to write 5% more policies next year."
- C) Legal: "Two of our states don't allow credit score to be used in auto rating."
- D) IT: "When the agent leaves driver age blank, the system stores a zero."
- E) Finance: "Our reinsurance retention went up in January."

## Explanation
An answer is relevant to the model when it changes what a value in the data means or whether a variable may be used. The answer is **A, C and D**.

- **A** applies. Incurred losses include case reserves, so the same open claim is recorded at a higher amount after July 2023. Unless the losses are put on one basis, the model could read the change in practice as a change in risk.
- **B** does not apply. A sales goal affects how the results are used. It doesn't change what the 2021 to 2024 losses mean or which variables predict them.
- **C** applies. A pricing model can use only variables the regulator permits, and the rules differ by state.
- **D** applies. A driver age of zero is a missing value, and a model that took it as a real age would fit an effect for drivers aged zero.
- **E** does not apply. A retention splits a loss between the insurer and its reinsurer. The model predicts losses before that split.

**Readings:** Goldburd et al., *Generalized Linear Models for Insurance Rating*, Section 3.2, on what to settle with stakeholders such as regulators; ASOP No. 23, Section 3.3, on learning each data element's definition and looking for questionable values.
