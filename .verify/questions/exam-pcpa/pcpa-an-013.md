---
target: questions/exam-pcpa/pcpa-an-013.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; 31.0 to 94.6 is 3.05 times, 15,245/1,372 = 11.1, root 3.33; scaled spreads 0.84, 0.75, 0.81, 0.82, 0.77; log variance of the residuals rises 0.97 per unit of log mean, so V is about mu^1.97; a simulated gamma severity fitted with V = mu gives the same table shape
- sources_checked: statsmodels documentation, GLMResults.resid_pearson, (endog - mu)/sqrt(VAR(mu)), sha256:a88ec9a98794d3c906c89c6c4b33107e34c78c23e4dc287d3caba054520a9882 — https://www.statsmodels.org/stable/generated/statsmodels.genmod.generalized_linear_model.GLMResults.resid_pearson.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §2.7.1 PDF pp.29-30 (gamma V = mu^2) and §6.3 PDF pp.77-78 (residuals should have constant variance; a departure points to the distribution), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
