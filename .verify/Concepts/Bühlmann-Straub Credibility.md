---
target: Concepts/Bühlmann-Straub Credibility.md
created: 2026-10-18
---

## [F-001] v not stated per unit of exposure
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: major
- status: open
- locus: Variance components line
- claim: Variance components have the 'same definitions as Bühlmann': v = E[sigma^2(theta)].
- evidence: LDA §9.4: in Bühlmann-Straub sigma^2(theta) is the variance of one exposure, Var(X_j|theta) = sigma^2(theta)/m_j, so E(Var(X̄|theta)) = EPV/m and Z = m/(m+K) (eq. 9.10). Taking 'same definitions as Bühlmann' literally (v = E[Var(X_j|theta)] of the period's loss rate) gives a k that depends on the period's exposure and is not the K of eq. (9.10).
- source_rank: 3
- proposed_action: State the per-exposure condition Var(X_i|theta) = sigma^2(theta)/m_i beside the definitions.
- applied: true
- fingerprint: 296a33bd8829

## [F-002] Garbled clause in example stem
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- severity: nit
- status: open
- locus: example stem
- claim: Given k = 2,500/m scaling such that k = 250 (i.e., v/a = 250).
- evidence: The '2,500/m scaling' clause is meaningless (k = v/a does not depend on m in LDA eq. 9.10) and is not used in the solution, which uses k = 250 only.
- source_rank: 3
- proposed_action: Reduce to 'Given k = v/a = 250'.
- applied: true
- fingerprint: 04d1460758d8

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- resolves: F-001
- status: resolved
- note: Restated the heading to 'as in Bühlmann Credibility, but per unit of exposure: Var(X_i|theta) = sigma^2(theta)/m_i', per LDA §9.4.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- resolves: F-002
- status: resolved
- note: Clause deleted; stem now reads 'Given k = v/a = 250'.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T16:09Z/2f99
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: Z = m/(m+k), weighted mean X̄ = sum m_i X_i / m, m = sum m_i, reduction to Bühlmann when all m_i = 1, empirical-Bayes estimation of v and a, all against LDA §9.4 and §9.6.2; example recomputed (m = 450, X̄ = 33.5/450 = 0.07444, Z = 450/700 = 0.6429, estimate 0.07286)
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Checked against LDA Ch. 9 §§9.4, 9.6.2 (Tse §7.4 counterpart). One major (missing per-exposure condition) and one nit fixed and resolved. Confidence capped at medium (decision D7): the assigned reading, Tse Chs 6–9, is commercial and its free Cambridge preview carries only the front matter and Ch. 1 (its contents pages fix the section titles); the page was checked against Loss Data Analytics, an open text covering the same ground. Mahler & Dean (Foundations ch. 8) could not be found as a free CAS-hosted copy (casact.org's Foundations 4th-ed. page links no chapter PDF; the old soa.org C-21-01 link is 404).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:checker-tse
- run_id: 2026-10-31T04:56Z/9cfd
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: New bullets against LDA §9.6.2 'Bühlmann-Straub Model': definitions of X̄_i, m_i, X̄ = (1/m)Σ m_i X̄_i, m = Σ m_i ('average loss per exposure for all risks for all observation periods combined'), EPV-hat = ΣΣ m_ij(X_ij − X̄_i)²/Σ(n_i − 1), unbiased VHM-hat = [Σ m_i(X̄_i − X̄)² − (r−1)EPV-hat]/[m − (1/m)Σ m_i²], all symbol for symbol; Z_i = m_i/(m_i + K) from LDA §9.6 (balancing passage) and Example 9.6.3; empirical Bayes label from LDA §9.6.2 intro. Earlier content re-read against LDA §9.4 (Var(X_j|θ) = σ²(θ)/m_j, Z = m/(m+K), K = EPV/VHM). Both examples recomputed: 0.0744, 0.643, 0.0729; new two-risk example μ̂ = 0.15, Σm_i(X̄_i − μ̂)² = 3.0, denominator 150, â = 0.016, k̂ = 37.5, Z_A = 0.7273 → 0.2591, Z_B = 0.8889 → 0.1056. The new example uses none of masii-2019s-q4's figures.
- sources_checked: Frees et al., Loss Data Analytics (open text), Ch. 9 Experience Rating Using Credibility Theory, Ch. 9 §§9.2–9.6, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; Tse, Nonlife Actuarial Models (Cambridge 2009), publisher preview, Contents pp. ix–x (PDF pp.11–12), sha256:f6d009afdd1776907db090b41b72dd5a76d0b5ba3f0ee42e8b07279d5763b404 — https://api.pageplace.de/preview/DT0400.9780511630231_A24404031/preview-9780511630231_A24404031.pdf; CAS Exam MAS-II Content Outline 2026, p.2 Domain A; p.4 Tse Chs 6.1–6.3, 7.1–7.4, 8.1–8.2, 9.1–9.2, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Whole page re-verified after the MAS-II G8 additions (writer group tse); no findings. Confidence medium (D7): the assigned reading, Tse Ch. 7, is commercial; checked against Loss Data Analytics Ch. 9 (cached sha256 unchanged).

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Var(X_j|θ) = v(θ)/m_j (Tse 7.36), X̄ (7.51), m (7.48), Z (7.54); estimators μ̂ (9.10), v̂ (9.16), â (9.27), k̂ (9.42), Z_i (9.41), symbol for symbol, and against Loss Data Analytics §9.6.2. Recomputed 0.0744, 0.643, 0.0729; and 0.15, 3.0, 150, 0.016, 37.5, 0.727, 0.259, 0.889, 0.106. New section: the credibility-weighted overall mean (Tse 9.47; Loss Data Analytics §9.6.4, which derives the balance for Z_i = m_i/(m_i + k)); example recomputed 0.190, 0.270, 0.110, and 60 in total against 60 observed.
- sources_checked: Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 7, §7.4, eqs. 7.36-7.57, pp.36-44, sha256:96925bcd1a6a8566e3e151f3d115b6f7dd3058d5e11a31c1607b34da53ed5b4c — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S7.pdf; Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 9, §9.2, eqs. 9.2-9.47, pp.5-20, sha256:40eebe6032ec3d5f4d4c77655f66bec52ee819ef3b80d3e382abe4db101985a4 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S9.pdf; Frees et al., Loss Data Analytics (open text), §9.4 (eqs. 9.9-9.10), §9.6.2, §9.6.4, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: No open issues. Corrected this run: each risk's own Z_i and k̂ are now a formula, since m means one risk's exposure in Z and all risks' exposure in the estimators; and the balancing mean from Tse §9.2 was added. Tse's own slides for the book follow its section and equation numbers, so the assigned sections were checked in the author's words. The book itself was not opened.
