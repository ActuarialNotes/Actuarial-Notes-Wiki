---
target: questions/exam-pcpa/pcpa-an-014.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; z, p-values and intervals agree with the printed coefficients; exp(0.0692) = 1.07; one slope fitted to the page's categorical coefficients with equal exposure gives 0.0696 against the printed 0.0692; C(territory) gives rows for 2, 3 and 4 only
- sources_checked: statsmodels documentation, Fitting models using R-style formulas, Categorical variables (C() for an integer variable; one category dropped), sha256:379edd9acc4c452e3e0e4e6aa6b7c867cbf2c071bb1d9314dd410ecaeb72284e — https://www.statsmodels.org/stable/example_formulas.html; patsy documentation, Coding categorical data, C() marks integers as categorical; treatment coding, sha256:5b78399a42f47249ab590561636e5567724e75cbdb05636d6753ffc25a87c995 — https://patsy.readthedocs.io/en/latest/categorical-coding.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §4.3 PDF p.48 (a parameter for each non-base level), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
