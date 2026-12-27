---
target: Concepts/Machine Learning.md
created: 2026-12-23
---

## [F-001] Pricing paragraph went beyond its source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Pricing segmentation
- claim: A boosted model can start from a GLM, so that most of the price still comes from rating factors that can be read.
- evidence: Avanzi et al. mention models boosted from a GLM in a paper on reserving, and say nothing about how much of a price they explain. The paragraph now follows Henckaerts et al. on tariff plans.
- source_rank: 3
- applied: true
- fingerprint: 9c9d34be7727

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Error split stated for every measure
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Building a model, last paragraph
- claim: Generalization error is the sum of squared bias, variance and irreducible noise.
- evidence: James et al., section 2.2.2, derive the split for mean squared error. The sentence now says "for squared error".
- source_rank: 3
- applied: true
- fingerprint: 31b219553345

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [F-003] Challenge row did not match its source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Individual claim reserving, first challenge
- claim: Recent claims are incomplete, and large ones are few.
- evidence: Richman and Wuthrich list censored, low-frequency data as the challenge. They do not mention the number of large claims.
- source_rank: 3
- applied: true
- fingerprint: 6d95da1ee63a

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: Google, What is Machine Learning?, whole page — https://developers.google.com/machine-learning/intro-to-ml/what-is-ml (sha256 5346c1aada9ac935b21952d6daf435c787ca728d4868c65dc69e6e1e4a7126e8); James et al., An Introduction to Statistical Learning, 1st ed., 7th printing (authors' copy), sections 2.1.4-2.2.2, 4.6.6, ch. 6 — https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf (sha256 dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9); Google ML Crash Course: L2 regularization, whole page — https://developers.google.com/machine-learning/crash-course/overfitting/regularization (sha256 f7d37a1f95602c8626a0174596943c778968d5bb775d2503fe3824fe6873839b); scikit-learn: Cross-validation, introduction — https://scikit-learn.org/stable/modules/cross_validation.html (sha256 bc75efd814de5de92ac300c08eed2d9c3a8b5f1ef836d87350c20d51f769c78d); Avanzi et al., case estimates in neural networks for individual reserving, pp. 1-2 — https://arxiv.org/pdf/2601.05274v2 (sha256 35b4e2a58fed2c01d93f84a0279fe7b2a5b42b430ff3308ff3b684e06d670d0d); Richman and Wuthrich, From Chain-Ladder to Individual Claims Reserving, pp. 1-4 — https://arxiv.org/pdf/2602.15385v2 (sha256 04aa1921b827c433ad40d7af8a7f8594f0b40d647887982c5a4f70587879eaef); Henckaerts et al., Boosting insights in insurance tariff plans with tree-based machine learning methods, abstract, sections 1-2, 5 — https://arxiv.org/pdf/1904.10890 (sha256 3ed72840f8d3f8d4ed6fd303f54ded328488329233fd79d02a74544424d01a56); Yao, Clustering in Ratemaking (CAS Discussion Paper Program, 2008), sections 1-3 — https://www.casact.org/pubs/dpp/dpp08/08dpp170.pdf (sha256 9fb747e02a875f953bbe6396e3dc15bbda4a585147c134757edd0e9e19f074d5); Google, Production ML systems: Monitoring pipelines, whole page — https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring (sha256 db43c826e912af686b5538309722be1b3269971335804d524b442a056f8c8824); Google, Dividing the original dataset, whole page — https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets (sha256 4124826e91d80ddab082a1ff469697a9ff889f95cd6ab8950b434e7242c1d64a)
