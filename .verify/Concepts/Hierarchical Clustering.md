---
target: Concepts/Hierarchical Clustering.md
created: 2026-10-18
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- status_set: verified
- confidence: high
- checks_run: agglomerative definition and dendrogram pp.520-521; no K in advance p.520 and cut height p.523; Algorithm 12.3 p.525 (n(n-1)/2 dissimilarities, no random step); nested-structure assumption with the gender/nationality example p.524; dissimilarity measures p.526-528; recomputed complete-linkage example (fuse {1,2} at 2, {3,4} at 4, all at 10)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.4, pp.516-531 (PDF 523-538), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: 'Deterministic' and the O(n²) distance matrix follow from Algorithm 12.3: step 1 computes all n(n−1)/2 dissimilarities, and no step is random. Printed page = PDF page - 7.

## [C-002] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- note: Page-number correction to this run's entries: in Chapter 12 of the CAS-hosted copy, printed page = PDF page − 6, not − 7. Every printed page cited above for Ch.12 is one too low: the PDF page numbers are right. Read: Algorithm 12.2 p.519 (PDF 525); Table 12.3 p.526 (PDF 532); PVE (12.8)-(12.10) pp.505-506 (PDF 511-512); choosing the number of PCs p.509 (PDF 515); scaling for clustering pp.529-530 (PDF 535-536).

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Algorithm against Algorithm 12.3; complete-linkage example recomputed (fusions at 2, 4 and 10); nesting example against the sex and nationality passage; divisive version against an outside reference; stored dissimilarities n(n-1)/2
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.4.2, Algorithm 12.3, PDF pp.527-534, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Wikipedia, 'Hierarchical clustering' (divisive, top-down: start with one cluster and split recursively), sha256:f259c506bddd9642f83cc6a75ec149841b237d1bfe42b0e22cda984545a11df7 — https://en.wikipedia.org/wiki/Hierarchical_clustering; scikit-learn User Guide §2.3 Clustering (k-means: even cluster size; inertia assumes convex, isotropic clusters; scales to large samples), sha256:03f78be9760292790436316c07b67257c0ce30e9fff72e9c05ca7f1d6094a2a7 — https://scikit-learn.org/stable/modules/clustering.html
- note: ISLR covers only the agglomerative version, so the divisive sentence rests on the second source.
