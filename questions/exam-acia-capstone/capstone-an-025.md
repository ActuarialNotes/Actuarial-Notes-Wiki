---
id: "capstone-an-025"
exam: "Exam ACIA-CAPSTONE"
topic: "Data Quality"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multiple-choice
bloom: evaluate
wiki_link:
  - Concepts/Data+Quality
  - Concepts/Predictive+Analytics
answer: "C"
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:8336122ab475a7e6c05faa5bcafba0f671bc21afe65828261a703e0afcabb44b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-025.md
---

A group disability insurer wants a model that predicts, on the day a claim is opened, whether the claim will last more than 12 months. The model will be used to assign case managers. Each of the insurer's own files below also shows how long each claim has lasted. Which data source is the best basis for the model?

- A) The insurer's current claim file, in which staff have updated every field as each claim progressed, with no missing values
- B) An industry study of 90,000 disability claims from 1995 to 2005, summarized by age band and sex
- C) The insurer's records of all claims opened from 2018 to 2022, saved as they stood on the opening day, with occupation missing for 3%
- D) The insurer's records of claims opened from 2018 to 2022 that have since closed, saved as they stood on the opening day, with no gaps

## Explanation

The data should match the problem: the same kind of claims, the facts known when the prediction is made, and the outcome to be predicted. Source **C** has all three. Its gap is small and known, so it can be handled and disclosed.

**Why not the others**

- **A** is complete but shows today's values. A diagnosis or a return-to-work date added months later isn't known on the opening day, so the model would learn from facts it won't have.
- **B** is large, but it is old and summarized. It has no record for each claim, so it can't show how one claim's details relate to its length.
- **D** leaves out the claims that are still open, which are among the longest. The model would understate how often a claim lasts more than 12 months.
