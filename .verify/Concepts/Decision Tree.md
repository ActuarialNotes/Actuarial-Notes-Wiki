---
target: Concepts/Decision Tree.md
created: 2026-10-18
---

## [F-001] Tie-break in the pruning example is not in the reading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- severity: minor
- status: open
- locus: example 'Pruning a Decision Tree', answer
- claim: Both subtrees score 100, and 'in practice, the simpler (pruned) tree would be preferred for its interpretability and lower overfitting risk.'
- evidence: Recomputed: 50+5(10)=100 and 80+5(4)=100, a genuine tie. ISLR §8.1.1 (printed pp.331-333, eq. 8.4, Algorithm 8.1) says only that for each alpha there corresponds a subtree minimizing (8.4); it gives no rule for ties. The page's tie-break is a convention the reading does not state.
- source_rank: 2
- proposed_action: Either cite a source for the smallest-minimizing-subtree convention (e.g. ESL §9.2.2, not reachable this run) or change the example's numbers so one tree wins outright.
- applied: false
- fingerprint: 3254076c0072

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: read the routed ISLR pages before the page; formula-by-formula comparison; full-text search of every named method; worked examples recomputed independently; wiki-links and embeds resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1, printed pp.327-340 (PDF pp.335-348; printed = PDF - 8), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Definition, RSS and Gini/entropy formulas, recursive binary splitting, stopping rule, cost-complexity criterion (8.4) and the non-robustness claim all match §8.1 (pp.330-340). Pruning example arithmetic correct (100 vs 100); its tie-break is unsourced (F-001, open). Also linked from Exam SRM, whose reading includes ISLR ch.8; claims hold for both.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T19:12Z/e10e
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: new advantages/disadvantages bullet against ISLR §8.1.4 point by point (six bullets); rest re-read
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §8.1.4 Advantages and Disadvantages of Trees, pp.339-340 (PDF 347-348), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Delta pass after the SRM G8 writer's edits (commit 54b25be3b): every added passage read against the source at its locator; unchanged content was verified against the same source bytes in the prior pass in this log, re-read on the page for consistency with the new passages; wiki-links and figure embeds resolve. Checked by a different agent from the writer. Every point of the bullet is one of ISLR's four ▲ and two ▼ bullets, in order. F-001 (pruning-example tie-break, minor) remains open, hence medium.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The pruning example is no longer on this page. It is now on Tree Pruning, and its tie-break has a source: The Elements of Statistical Learning p.308 says that for each alpha there is a unique smallest subtree that minimizes the criterion.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: both boxed formulas against §8.1.1 and eq. (8.1); greedy top-down splitting, stopping rule, advantages and disadvantages point by point; both examples recomputed (6; RSS 45.25 against 10)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1.1-8.1.4 pp.327-340 (PDF pp.335-348), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed. (corrected 12th printing, 2017), authors' free PDF, §9.2.2 p.308, §15.2 p.588, sha256:8d098d65cf53925ba0fc13a52a2790d48a32433223cbd876d0a527cd1afe2e0f — https://hastie.su.domains/ElemStatLearn/
- note: Corrected this run: the page said boosting combines trees to reduce variance. It now says ensembles combine many trees to predict more accurately.
