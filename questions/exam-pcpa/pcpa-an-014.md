---
id: "pcpa-an-014"
exam: "Exam PCPA"
topic: "Statistical Software"
learning_objective: "Model Diagnostics and Selection"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Statistical+Software
  - Concepts/Categorical+Predictor
  - Concepts/Poisson+Regression
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b8ff8b9d8d8e55c05f0877a7b73e9a7ae67d62b178c8bb7333ec4ec5cfa6a63f
  sources:
    - "statsmodels documentation, Fitting models using R-style formulas, Categorical variables (C() for an integer variable; one category dropped), sha256:379edd9acc4c452e3e0e4e6aa6b7c867cbf2c071bb1d9314dd410ecaeb72284e — https://www.statsmodels.org/stable/example_formulas.html"
    - "patsy documentation, Coding categorical data, C() marks integers as categorical; treatment coding, sha256:5b78399a42f47249ab590561636e5567724e75cbdb05636d6753ffc25a87c995 — https://patsy.readthedocs.io/en/latest/categorical-coding.html"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.3 PDF p.48 (a parameter for each non-base level), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-014.md
---

An insurer has four territories, stored in its data file as the numbers 1, 2, 3 and 4. The numbers are only labels. An actuary fits a Poisson GLM with a log link in Python, using the formula `claims ~ territory + veh_age` and an exposure offset. The output includes:

```
==============================================================================
                 coef    std err          z      P>|z|      [0.025      0.975]
------------------------------------------------------------------------------
Intercept     -2.2102      0.112    -19.694      0.000      -2.430      -1.990
territory      0.0692      0.034      2.013      0.044       0.002       0.137
veh_age       -0.0184      0.008     -2.221      0.026      -0.035      -0.002
==============================================================================
```

The actuary needs a separate relativity for each territory. What does the output show, and what should be done?

- A) Territory was fitted as one slope. Declare it categorical, which gives three territory rows.
- B) Territory was fitted as one slope. Declare it categorical, which gives four territory rows.
- C) Territories 1 to 3 were merged. Fit the model again with territory 4 as the base level.
- D) Territory 1 is the base level. Raise the relativity of 1.07 to a power for each other territory.
- E) Territory has a p-value below 0.05. Keep the model, since the relativities are already significant.

## Explanation
A categorical variable stored as numbers is read as a numeric variable, so the model fitted one coefficient to the values 1, 2, 3 and 4. It assumes that each step up in the label multiplies expected frequency by the same $e^{0.0692} = 1.07$, which means nothing when the numbers are labels. Declaring territory categorical, for example with `C(territory)` in the formula, gives each territory other than the base level its own coefficient. Four levels need three rows. The answer is **A**.

Fitted that way to the same data, the coefficients are 0.2827 for territory 2, -0.3112 for territory 3 and 0.3783 for territory 4. The effect rises, falls and rises again, which one slope can't follow.

**Why not the others**

- **B** makes the right change and miscounts its result. The base level is part of the intercept, so it has no row.
- **C** mistakes a single row for merged levels. No level was merged, and changing a base level has no meaning until the variable is categorical.
- **D** follows the fitted model as it stands: 1.07 for territory 2, 1.07 squared for territory 3 and 1.07 cubed for territory 4. Those are three points on one slope, set by the order of the labels.
- **E** takes significance as proof that the variable was entered correctly. The p-value tests whether the slope is zero, not whether a slope makes sense.
