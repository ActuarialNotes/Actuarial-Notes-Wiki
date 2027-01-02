---
id: "cas5-an-010"
exam: "Exam 5"
topic: "Bayesian Credibility"
learning_objective: "Ratemaking"
difficulty: medium
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Bayesian+Credibility
  - Concepts/Bühlmann+Credibility
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1c787d58666522465c49c02a77f21b679d8ced2ccd890a401042a27991dd72d1
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12, Bayesian Analysis, p.223 (PDF p.235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.9, §9.5, Gamma-Poisson Model and Exact Credibility (§§9.5.1, 9.5.3), sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-010.md
---

An actuary is deciding between Bühlmann credibility and Bayesian analysis for a ratemaking study. Determine which of the following statements are true.

- I. Bayesian analysis needs a distributional assumption, and it updates the prior estimate without calculating a separate credibility factor $Z$.
- II. The Bühlmann estimate is the weighted least squares line associated with the Bayesian estimate.
- III. The Bühlmann and Bayesian estimates are equal whenever both are based on the same observations.

- A) I only
- B) I and II only
- C) I and III only
- D) II and III only
- E) The answer is not given by (A), (B), (C), or (D)

## Explanation

Statement I is true. The new information enters the prior estimate through Bayes' theorem, which needs a distribution for the observations and a prior. No separate $Z$ is calculated.

Statement II is true. Bühlmann credibility, also called least squares credibility, is the best straight-line approximation to the Bayesian estimate.

Statement III is false. The two estimates are equal only in special cases, such as a Poisson claim count with a gamma prior. Using the same observations isn't enough.

The answer is **B**.

**Why not the others**

- **A** leaves out statement II, which is the link between the two methods.
- **C** and **D** accept statement III, which treats a special case as a general rule.
- **E** would be right only if the true statements weren't I and II.
