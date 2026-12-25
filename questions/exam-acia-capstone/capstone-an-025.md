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
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:8336122ab475a7e6c05faa5bcafba0f671bc21afe65828261a703e0afcabb44b
  sources:
    - "scikit-learn User Guide, Common pitfalls, Data leakage, sha256:ec6550771792208784ef2a4e173d12679fa5ee114c1f8e03b21438d8b216a7f2 — https://scikit-learn.org/stable/common_pitfalls.html"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), chapter 11, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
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
