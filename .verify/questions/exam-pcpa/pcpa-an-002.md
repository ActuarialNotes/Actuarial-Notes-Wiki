---
target: questions/exam-pcpa/pcpa-an-002.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; AUROC bounds from the capture table (9,900 submissions without a large loss): Model 1 0.688 to 0.873, 0.781 by straight-line interpolation; Model 2 0.656 to 0.861, 0.759; the stated 0.78 and 0.76 fit both. Model 2 leads in the top 10%, Model 1 below it, as explained
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §7.3.1 PDF pp.92-95 (ROC over all thresholds, AUROC as the area, threshold is a business decision), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
