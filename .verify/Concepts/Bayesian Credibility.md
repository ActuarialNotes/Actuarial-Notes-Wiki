---
target: Concepts/Bayesian Credibility.md
created: 2026-10-18
---

## [F-001] Exactness claimed for every conjugate pair
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: minor
- status: open
- locus: first two bullets
- claim: When the prior and likelihood form a conjugate pair, the posterior mean is linear and Bayesian = Bühlmann; 'they agree for conjugate priors'.
- evidence: LDA §9.5.3: exact credibility 'may occur if the probability distribution for X_j is in the linear exponential family and the prior distribution is a conjugate prior'; Tse §8.4 is titled 'Linear exponential family and exact credibility'. Conjugacy alone does not give linearity (e.g. uniform(0, theta) with a Pareto prior is conjugate, and its posterior mean depends on max x_i, not on x̄).
- source_rank: 3
- proposed_action: Restate the condition as linear-exponential-family likelihood with its conjugate prior.
- applied: true
- fingerprint: f7a334aa57c8

## [F-002] Gamma parameterisation differs between table and example
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: minor
- status: open
- locus: conjugate-pairs table, Poisson row; example
- claim: Table: Gamma(alpha, beta) → Gamma(alpha + sum x, beta + n); example: prior Gamma(2, 0.5) with mean 2 × 0.5 = 1.
- evidence: The table's update is the rate form (LDA §9.5.1: pi(lambda) ∝ lambda^(alpha−1) e^(−beta lambda), posterior (alpha + sum x, beta + n), 'a rate parameter beta is being used'), while the example's Gamma(2, 0.5) is a scale (LDA §4.4.4 form). Read in the table's notation the example's prior would have mean 4. The answer handles the conversion, but the table does not say which form it uses.
- source_rank: 3
- proposed_action: Label the table's beta as a rate.
- applied: true
- fingerprint: 31e5d271cf9c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Restated to 'When the likelihood is in the linear exponential family and the prior is its conjugate …' and '… they agree in these cases', per LDA §9.5.3.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- resolves: F-002
- status: resolved
- note: Table entry now reads 'Gamma(alpha, beta), rate beta', per LDA §9.5.1.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: posterior ∝ likelihood × prior and posterior-mean estimate against LDA §9.5; gamma-Poisson (rate) and beta-binomial updates against LDA §§9.5.1–9.5.2; example recomputed (scale 0.5 → rate 2; posterior Gamma(5, rate 5), mean 1; Z = 3/5)
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Frees et al., Loss Data Analytics (open text), Ch. 4, §4.4.4 Conjugate Distributions, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Checked against LDA Ch. 9 §9.5 and Ch. 4 §4.4.4 (Tse §§8.1–8.2 counterpart). Two minor findings fixed and resolved. Confidence capped at medium (decision D7): the assigned reading, Tse Chs 6–9, is commercial and its free Cambridge preview carries only the front matter and Ch. 1 (its contents pages fix the section titles); the page was checked against Loss Data Analytics, an open text covering the same ground. Mahler & Dean (Foundations ch. 8) could not be found as a free CAS-hosted copy (casact.org's Foundations 4th-ed. page links no chapter PDF; the old soa.org C-21-01 link is 404).

## [F-003] k is not always in the prior's parameters alone
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- severity: minor
- status: open
- locus: Conjugate priors, second symbol bullet
- claim: k is read from the prior's parameters.
- evidence: True for the Poisson and gamma pair, where k = 1/β. Loss Data Analytics §9.5.3 also lists the normal and normal pair as exact credibility. There k = EPV/VHM is the known variance of the observations divided by the prior variance, so the prior alone does not give it. §9.3.1 defines k as EPV/VHM in every case.
- source_rank: 3
- proposed_action: Say that k is the Bühlmann credibility parameter.
- applied: true
- fingerprint: f59fcf2b6ae6

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The bullet now says Z = n/(n + k), with k the Bühlmann credibility parameter.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:25Z/bef6
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Posterior mean as the squared-error estimate against §4.4.3.1; exact credibility and its condition against §9.5.3; the scale-form gamma update (shape α + Σx, scale 1/(n + 1/β)) against §4.4.4; Bühlmann as the least squares line to the Bayesian estimate against Werner & Modlin p.223. Recomputed both examples: 0.06 and 0.12, 1/3 and 2/3, 0.2333, prior mean 0.18; shape 5, scale 0.2, mean 1, k = 2, Z = 0.6.
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, §§9.3, 9.5.1–9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Frees et al., Loss Data Analytics (open text), Ch. 4, §§4.4.3.1 and 4.4.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12 p.223 (PDF p.235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline (Spring 2026, v06), p.2 Domain A, p.4 Tse, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: The examples are the page's own. Tse is assigned but commercial: only its contents pages were read. The MAS-II outline at the cited address has been replaced since the last check, so its new copy is cited.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The condition now in the formula, a linear exponential family likelihood and its conjugate prior, against Loss Data Analytics §9.5.3; the equality of the two estimates in special cases against Werner & Modlin p.223 (PDF p.235).
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, §§9.3, 9.5.1–9.5.3, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Frees et al., Loss Data Analytics (open text), Ch. 4, §§4.4.3.1 and 4.4.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12 p.223 (PDF p.235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline (Spring 2026, v06), p.2 Domain A, p.4 Tse, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Claims that did not change rest on the check of run 2027-01-02T03:25Z/bef6. Loss Data Analytics Ch. 4, Tse and the MAS-II outline were not reopened.
