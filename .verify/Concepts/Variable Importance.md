---
target: Concepts/Variable Importance.md
created: 2026-10-18
---

## [F-001] Cardinality bias and correlated-credit claims are not in the reading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- severity: minor
- status: open
- locus: bullet 2 ('not biased toward high-cardinality predictors'); bullet 4 and the example's answer (correlated predictors split the credit)
- claim: Impurity importance is biased toward high-cardinality predictors; correlated predictors split the credit, so dropping one makes the other's importance jump.
- evidence: ISLR §8.2.1 (p.343) and the lab (p.359) define impurity and OOB-permutation importance only. Full-text search 'cardinality': not in the reading; no passage on correlated predictors sharing importance.
- source_rank: 2
- proposed_action: Cite a source (e.g. Strobl et al. 2007 on cardinality bias) or delete.
- applied: false
- fingerprint: 5fd793053d6e

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: read the routed ISLR pages before the page; formula-by-formula comparison; full-text search of every named method; worked examples recomputed independently; wiki-links and embeds resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.2.1-8.2.3 and 8.2.5, printed pp.340-347, 351-352 (PDF pp.348-355, 359-360), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.3.3-8.3.4 lab, printed pp.358-360 (PDF pp.366-368), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Formula and impurity-based definition match p.343 (RSS/Gini); permutation importance on OOB data matches lab p.359; partial dependence plots for direction match lab p.360; rescaled to the maximum matches Fig. 8.9. F-001 open. Also linked from Exam ATPA.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Both claims now have sources. Strobl et al. (2007): the Gini importance favors predictors with many categories, while the mean of the permutation importance shows no such effect, though it varies more from run to run. Gregorutti et al. (2016), eqs (3.3)-(3.4): the importance of correlated predictors falls as their correlation or their number rises, because the others carry similar information.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: the boxed average of each tree's total decrease; permutation importance; bias toward predictors with many values; correlated predictors; the example recomputed (0.0433, 0.0220, 0.0140; 100, 51, 32)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.2.1 p.343, Fig. 8.9 p.344 (PDF pp.351-352); §8.3.3-8.3.4 pp.359-360, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed. (corrected 12th printing, 2017), authors' free PDF, §15.3.2 p.593, sha256:8d098d65cf53925ba0fc13a52a2790d48a32433223cbd876d0a527cd1afe2e0f — https://hastie.su.domains/ElemStatLearn/; Strobl, Boulesteix, Zeileis & Hothorn, 'Bias in random forest variable importance measures', BMC Bioinformatics 8:25 (2007), open access, null-case simulation results, sha256:ab87f1e00033673cd133b1180f5579c1b34e89d6344c4e0f0a496733725f0cb1 — https://pmc.ncbi.nlm.nih.gov/articles/PMC1796903/; Gregorutti, Michel & Saint-Pierre, 'Correlation and variable importance in random forests', arXiv:1310.5726v5, §3 eqs (3.3)-(3.4), pp.7-8, sha256:09646cdcd7cb689b66724fd931e8945a08eab953d3f87c2fc1b0d73757f03498 — https://arxiv.org/pdf/1310.5726
- note: The formula is right. The source for correlated predictors studies the permutation measure.
