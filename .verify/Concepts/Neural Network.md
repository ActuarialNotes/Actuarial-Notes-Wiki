---
target: Concepts/Neural Network.md
created: 2026-10-18
---

## [F-001] 'AUROC curve' names the area, not the curve
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- severity: minor
- status: open
- locus: example answer, last sentence
- claim: The threshold 'is typically tuned using an [[AUROC]] curve'.
- evidence: ISLR §4.4.2 pp.152-153 (PDF 160-161): the ROC curve displays both error rates for all possible thresholds; the AUC is the area under it, a single number. A curve cannot be an AUROC. Restated to 'examined with a ROC curve', keeping the link to the AUROC page.
- source_rank: 2
- proposed_action: Restate to 'ROC curve'.
- applied: true
- fingerprint: 0ee55349071a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Restated to 'typically examined with a [[AUROC|ROC curve]]' in this run.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- status_set: verified
- confidence: high
- checks_run: single-hidden-layer formula vs (10.1)-(10.2); ReLU (10.5) and sigmoid (10.4); fitting by gradient descent/backprop §10.7.1; ridge/lasso and dropout §10.7.2-10.7.3; multilayer §10.2; MLP synonym in Goodfellow Ch.6; links resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §10.1-10.2, pp.404-410 (PDF 411-417); §10.7, pp.434-439 (PDF 441-446), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §4.4.2, pp.152-153 (PDF 160-161), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), author-hosted Ch.6 Deep Feedforward Networks, Ch.6 intro (multilayer perceptrons), sha256:14d53b99e734892233699b5814588592cb38a24c5437e811a012b135ba510ad2 — https://www.deeplearningbook.org/contents/mlp.html
- note: Formula matches ISLR (10.1) exactly. MAS-II, SRM and PA cite this page; ISLR Ch.10 is the shared reading, so the claims hold for all three. Printed page = PDF page - 7.

## [C-002] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:07Z/e-nn
- date: 2026-10-18
- note: Page-number correction to F-001 and the pass source: in Chapter 4 of the CAS-hosted copy, printed page = PDF page − 10. The ROC-curve passage is pp.150-151 (PDF 160-161), not pp.152-153. The Ch.10 citations (PDF − 7) are correct.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Single-layer box against eq. 10.1, cross-entropy against 10.14, ridge against 10.31, recurrent network against 10.16; examples recomputed (3.25; cross-entropy 1.02165); threshold and ROC curve against §4.4.2; recurrent network's output against 10.17 and its weight count against ISLR's own example (p = 3, K = 12: 48 + 144 + 13 = 205, PDF p.437)
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §10.1-10.2, PDF pp.411-418; §10.5 eqs. 10.16-10.19 and Fig. 10.12, PDF pp.428-437; §10.7 eqs. 10.23-10.31, PDF pp.441-445; §4.4.2, PDF pp.160-161, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), author-hosted Ch.6, §6.2 and §6.5, sha256:14d53b99e734892233699b5814588592cb38a24c5437e811a012b135ba510ad2 — https://www.deeplearningbook.org/contents/mlp.html; CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-9 (PDF p.3) and James ch. 10 and 12 in the text references (PDF p.4), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Corrected this run: the first element of a recurrent network (A_0s = 0) and X_lj are stated; the weights are fitted by gradient descent with the gradient from backpropagation; the comparison with a GLM's fit was cut; the cross-entropy example's terms now add up. A_0s = 0 follows ISLR Fig. 10.12, where A_1 is fed by X_1 alone. ISLR writes the ridge penalty on the cross-entropy; the page writes it on a general loss R, which §10.7 supports.
