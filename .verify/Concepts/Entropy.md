---
target: Concepts/Entropy.md
created: 2026-10-18
---

## [F-001] Information-theory claims are not in the reading
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- severity: minor
- status: open
- locus: lead ('derived from information theory'), formula note ('base-2 gives entropy in bits'), bullets 4-5 ('Information gain')
- claim: Entropy is 'derived from information theory'; base-2 gives 'bits'; the decrease is called 'information gain' and the split maximizing it is chosen.
- evidence: Full-text search of ISLR 2nd ed.: 'information theory' 0 hits, 'information gain' 0 hits; 'bits' only on p.453 (unrelated). ISLR §8.1.2 (p.336) gives D = -sum p log p and says only that Gini or entropy 'are typically used to evaluate the quality of a particular split'. The terms are standard ML vocabulary but no source was read for them this run.
- source_rank: 2
- proposed_action: Cite a reference that defines information gain (e.g. ESL §9.2.3 or an information-theory text), or delete the terminology and keep the reading's wording.
- applied: false
- fingerprint: 766f1da9310c

## [F-002] Overstates how alike Gini and entropy are
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- severity: minor
- status: open
- locus: bullet 3
- claim: Entropy and Gini 'give numerically similar results and generally lead to the same tree structure'.
- evidence: ISLR §8.1.2, printed p.336: 'it turns out that the Gini index and the entropy are quite similar numerically.' Nothing about leading to the same tree.
- source_rank: 2
- proposed_action: Restate to the reading's sentence.
- applied: true
- fingerprint: 68b1ad4a6130

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- resolves: F-002
- status: resolved
- note: Restated to 'Entropy and Gini are quite similar numerically' (ISLR p.336) in this run.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:03Z/5d97
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: read the routed ISLR pages before the page; formula-by-formula comparison; full-text search of every named method; worked examples recomputed independently; wiki-links and embeds resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1, printed pp.327-340 (PDF pp.335-348; printed = PDF - 8), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Formula (8.7), purity behaviour and similarity to Gini match p.336. Examples recomputed: D(0.4)=0.366+0.307=0.673; gain 0.693-0.300-0.080=0.313. F-002 fixed; F-001 (information-theory terms not in the reading) open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Each claim now has a source. University of Washington CSE 446 Lecture 3, slides 3-5 and 12-15: entropy as an information theory measure in bits, information gain as the reduction in entropy, and the choice of the highest. Salis §2.3, pp.2-3: children weighted by their numbers of observations. Salis §2.2, p.2: a different log base only multiplies entropy by a constant.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: entropy against eq. (8.7), with the natural log confirmed by Salis as the MAS-II convention; information gain weighted by node size; maximum ln 2; both examples recomputed (0.673; 0.313); Salis Table 1 entropies reproduced (0.95, 0.82)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1.2 p.336 eq. (8.7), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Salis, Measures of Predictive Accuracy, CAS Study Note for MAS-II (updated November 6, 2025), §2.2-2.3 pp.2-3, Table 1, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010 — https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf; University of Washington CSE 446 (Winter 2020), Lecture 3 'Decision Trees: Information Gain' slides, slides 3-5 (entropy from information theory, in bits), 12-15 (information gain; choose the highest), sha256:6c7081b1225cd9c1e4f238fc5cbdd6726049101e248969d1065431e80c6d5fda — https://courses.cs.washington.edu/courses/cse446/20wi/Lecture3/03_InformationGain.pdf
- note: Both boxed formulas are right. Added this run from Salis p.2: a class with share 0 adds nothing to the sum.
