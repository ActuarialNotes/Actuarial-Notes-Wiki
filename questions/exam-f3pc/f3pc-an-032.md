---
id: "f3pc-an-032"
exam: "Exam F3PC"
topic: "Extreme Value Theory"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: medium
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Extreme+Value+Theory
  - Concepts/Generalized+Extreme+Value+Distribution
  - Concepts/Generalized+Pareto+Distribution
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:6b7a399a8c32ec7a28978a7a7722411093f419a6472aeb9f9d64a580b55f0543
  sources:
    - "McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory (ASTIN Bulletin 27, 1997), section 3.4, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-032.md
---

An actuary will price a reinsurance layer that only the largest claims can reach. She keeps every claim above $\$5$ million and models the amount by which each one exceeds $\$5$ million. Which limiting distribution does extreme value theory support for these excesses?

- A) The normal distribution, by the central limit theorem.
- B) The generalized extreme value distribution, by the Fisher–Tippett theorem.
- C) The generalized Pareto distribution, by the Pickands–Balkema–de Haan theorem.
- D) The lognormal distribution, because claim sizes are positive and skewed.

## Explanation

Excesses over a high threshold tend to a generalized Pareto distribution as the threshold rises, for a wide class of loss distributions. The answer is **C**.

Source: A. J. McNeil, *ASTIN Bulletin* 27 (1997), section 3.4.

**Why not the others**

- **A** — The central limit theorem describes sums and averages. It says nothing about the tail of single claims.
- **B** — That result is for block maxima, such as the largest claim in each year.
- **D** — A lognormal is often fitted to whole claim distributions, but it is a choice of model and not a limit for excesses.
