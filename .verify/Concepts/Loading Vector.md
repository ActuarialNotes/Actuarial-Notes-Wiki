---
target: Concepts/Loading Vector.md
created: 2026-10-05
---

## [F-001] Example's two loading vectors are not orthogonal
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: major
- status: open
- locus: example 'Interpreting Two Loading Vectors', stem
- claim: PCA on four standardized telematics variables gives phi_1 = (0.52, 0.51, 0.49, 0.48) and phi_2 = (0.61, 0.55, -0.42, -0.39).
- evidence: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.1 (PDF p.507), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf: 'constraining Z2 to be uncorrelated with Z1 is equivalent to constraining the direction phi_2 to be orthogonal (perpendicular) to the direction phi_1', and footnote 2 (PDF p.507): the phi_m are the ordered eigenvectors of X^T X. Recomputed (rank 5, falsifies only): phi_1 . phi_2 = 0.3172 + 0.2805 - 0.2058 - 0.1872 = 0.2047, not 0 (angle about 78 degrees), so the pair cannot be PC1 and PC2 of one PCA. Norms are fine (1.001, 1.003) and the asked PC1 score 2.00 is right. Orthogonality is exactly what MAS-II loading-vector computations lean on (e.g. recovering a missing loading; CAS Exam MAS-II Content Outline 2026 Domain C task 5, PDF p.3, sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf), so the example teaches the wrong habit.
- source_rank: 2
- proposed_action: Replace phi_2 with a unit vector orthogonal to phi_1 (dot product 0 to two decimals) and show the orthogonality check beside the norm check. New numbers - not applied.
- applied: false
- fingerprint: 8a8f82264d63

## [F-002] Sign ambiguity is across software, not between runs
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: nit
- status: open
- locus: bullet 4 ('Sign is arbitrary')
- claim: phi_m and -phi_m describe the same component, so software may flip it between runs.
- evidence: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.4 'Uniqueness of the Principal Components' (PDF p.515), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf: 'Each principal component loading vector is unique, up to a sign flip. This means that two different software packages will yield the same principal component loading vectors, although the signs of those loading vectors may differ.' The source's point is across packages, not run-to-run randomness; the first half of the bullet is correct.
- source_rank: 2
- proposed_action: Say 'different software may report the opposite sign (scores flip with it)'. Not applied.
- applied: false
- fingerprint: d0824892974d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: low
- checks_run: page read in full, no prior log; exam pages linking it: MAS-II (task 8, unsupervised methods list); z_im and unit-norm constraint diffed against ISLR 12.2-12.4; eigenvector statement against footnote 2 (ISLR: X^T X; page: covariance/correlation matrix - same eigenvectors, notation only); well-posedness against PDF p.506 ('arbitrarily large variance'); example recomputed (norms 1.001/1.003, z1 = 2.00, phi_1.phi_2 = 0.2047); link and figure embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §12.2.1 eqs. 12.1-12.4 and footnote 2 (PDF pp.505-507), §12.2.4 uniqueness up to sign (PDF p.515), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-II Content Outline 2026, Domain C task 5 (PDF p.3), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Definitions and formulas match ISLR Ch 12 (MAS-II sense; MAS-I reaches loadings only through PCR, ISLR §6.3.1). Confidence low because a major finding is open: the example's PC1/PC2 loadings are not orthogonal.

## [C-002] F-001 also applies to the figure
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- locus: figure (Media/Figures/Loading_Vector.svg)
- note: Re F-001: the generated figure draws the same non-orthogonal pair - scripts/figures_exam_mas_ii.py loading_vector(), lines 1184-1185, phi_1 = [0.52, 0.51, 0.49, 0.48], phi_2 = [0.61, 0.55, -0.42, -0.39] (dot product 0.2047). Fixing the example needs the builder changed and the figure regenerated (docs/concept-figures.md), not a hand edit of the SVG.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Example recomputed with an orthogonal pair. New loadings are the first two eigenvectors (numpy eigh, rounded to 2 dp) of the correlation matrix R = [[1,.65,.45,.45],[.65,1,.45,.35],[.45,.45,1,.60],[.45,.35,.60,1]] (eigenvalues 2.4765, 0.7817, 0.4241, 0.3177): phi_1 = (0.52, 0.50, 0.50, 0.48), phi_2 = (0.42, 0.55, -0.43, -0.58); unrounded (0.5185, 0.4959, 0.5044, 0.4805) and (0.4211, 0.5543, -0.4298, -0.5751). Rounded checks: phi_1.phi_2 = 0.2184 + 0.2750 - 0.2150 - 0.2784 = 0 exactly; ||phi_1||^2 = 1.0008, ||phi_2||^2 = 1.0002; PC1 score with all four +1 = 2.00 (unchanged). The answer now shows the orthogonality check beside the norm check; the interpretation (PC1 a size component, PC2 first pair vs last pair) still holds. Basis: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.1 (PDF p.507: constraining Z2 uncorrelated with Z1 'is equivalent to constraining the direction phi_2 to be orthogonal (perpendicular) to the direction phi_1'; footnote 2, loadings are ordered eigenvectors), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf. The generated figure (Media/Figures/Loading_Vector.svg from scripts/figures_exam_mas_ii.py loading_vector()) still draws the old pair - not changed here; filed separately with locus 'figure'.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Bullet 4 now reads 'so two software packages may report opposite signs (the scores flip with the loadings)' in place of 'software may flip it between runs'. Source: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.4 'Uniqueness of the Principal Components' (PDF p.515: 'two different software packages will yield the same principal component loading vectors, although the signs of those loading vectors may differ'; 'the score vectors are unique up to a sign flip'), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf.

## [F-003] Generated figure still draws the old non-orthogonal loading pair
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- severity: minor
- status: open
- locus: figure (Media/Figures/Loading_Vector.svg; scripts/figures_exam_mas_ii.py loading_vector())
- claim: The figure plots phi_1 = (0.52, 0.51, 0.49, 0.48) and phi_2 = (0.61, 0.55, -0.42, -0.39) (builder lines ~1184-1185), whose dot product is 0.2047.
- evidence: The example was corrected this run (F-001 resolution) to phi_1 = (0.52, 0.50, 0.50, 0.48), phi_2 = (0.42, 0.55, -0.43, -0.58), the first two eigenvectors of R = [[1,.65,.45,.45],[.65,1,.45,.35],[.45,.45,1,.60],[.45,.35,.60,1]], dot product 0. Loading vectors must be orthogonal: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.1 (PDF p.507), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf. The figure now also disagrees with the page's example.
- proposed_action: Change loading_vector() in scripts/figures_exam_mas_ii.py to the new pair and regenerate the SVG (docs/concept-figures.md). Generated figure - not edited by the resolve agent.
- applied: false
- fingerprint: d75d8dc59bc6

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: whole log read; F-001/F-002 closed; every edit re-read; example recomputed in numpy (eigenvectors of the 4x4 correlation matrix in the F-001 note; rounded phi_1.phi_2 = 0, norms 1.0008/1.0002, z1 = 2.00); sign bullet against PDF p.515; z_im and unit norm against eqs. 12.2-12.4; link and figure embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §12.2.1 eqs. 12.1-12.4, unit-norm constraint, orthogonality and footnote 2 (PDF pp.505-507), §12.2.4 uniqueness up to sign (PDF p.515), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-8 (PDF p.3) and James reading list (PDF p.4), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Example now uses an orthogonal pair. One minor finding open (F-003): the generated figure still draws the old pair - a figure fix outside this file. Medium: the example is the vault's own and the figure disagrees with it until regenerated.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-003
- status: resolved
- note: Builder fixed and figure regenerated. scripts/figures_exam_mas_ii.py loading_vector() now draws the page's example pair, phi_1 = (0.52, 0.50, 0.50, 0.48) and phi_2 = (0.42, 0.55, -0.43, -0.58) (was (0.52, 0.51, 0.49, 0.48) / (0.61, 0.55, -0.42, -0.39)), with a comment naming them as the example's orthogonal eigenvector pair; the y-range moved from [-0.55, 0.75] to [-0.7, 0.75] so the -0.58 bar stays inside the plot. Regenerated with 'python3 scripts/generate_concept_figures.py --only "Loading Vector"' - only Media/Figures/Loading_Vector.svg changed; the page's embed (and so its bytes) is unchanged. Checked: SVG rect heights match the values at 180.7 px per unit (e.g. phi_2 mileage bar 104.8 px = 0.58), rendered to PNG (CSS variables flattened to the light palette) and compared with the example bar by bar, labels phi_1/phi_2 clear of each other and of the bars, all bars inside the plot box; the alt text ('phi_1 weighs all four about equally, phi_2 sets braking and cornering against night and mileage') still describes it; python3 -m unittest scripts/test_figure_kit.py (11 tests) passes. Recomputed (numpy): eigenvectors of the correlation matrix in F-001/R round to the drawn pair; rounded phi_1.phi_2 = 0. Basis for orthogonality: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy) §12.2.1 (PDF p.507), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: high
- checks_run: whole log read; F-003 (figure) closed this run by fixing the builder and regenerating - the page's bytes are unchanged, so this pass confirms the same content C-003 checked, now with the figure agreeing; page re-read in full: z_im and unit norm vs eqs. 12.2-12.4, eigenvector statement vs footnote 2, well-posedness vs p.506, sign bullet vs p.515, same-sign 'overall/size' reading vs pp.262 and 507 (mixed-sign 'contrast' follows from eq. 12.2); example recomputed in numpy (eigenvectors of the F-001/R correlation matrix round to phi_1 = (0.52, 0.50, 0.50, 0.48), phi_2 = (0.42, 0.55, -0.43, -0.58); rounded dot product 0; norms^2 1.0008 / 1.0002; z_1 = 2.00); regenerated SVG compared with the example bar by bar; link and figure embed resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021, CAS-hosted copy), §6.3.1 eq. 6.19 loadings both positive and similar size, 'almost an average' (PDF p.262), §12.2.1 eqs. 12.1-12.4, unit-norm constraint and 'arbitrarily large variance' (PDF pp.505-506), orthogonality, footnote 2 eigenvectors, first loading vector as 'overall' measure (PDF p.507), §12.2.4 uniqueness up to a sign flip for loadings and scores (PDF p.515), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; CAS Exam MAS-II Content Outline 2026 (MASII_CO_S_2026 v06), Domain C tasks 5-6 (PDF p.3) and James reading list Ch 12 (PDF p.4), sha256:babf0548b7d674e02d2cffdaee11e5063f8e8c03b3461b8ba2bdfdbc0f90ea1b — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf
- note: Supersedes C-003's medium, which rested on the figure disagreeing with the example. The example's numbers are the vault's own (recomputed, rank 5); every rule they illustrate is ISLR's.

## [F-004] It is the cosine of the angle that approximates the correlation
- entry_type: finding
- author: agent:checker-islr-b
- run_id: 2026-10-31T05:08Z/61e8
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 'Reading the arrows'
- claim: The angle between two arrows approximates the correlation between those variables.
- evidence: Greenacre, Biplots in Practice (Fundación BBVA 2010), ch.6 'Principal Component Analysis Biplots', p.63, sha256:21939dfc3106f33ec287d0a15dfa3f3e394908f52aca39e368487a9d917d3362 — https://www.fbbva.es/wp-content/uploads/2017/05/dat/greenacre_c06_2010.pdf : 'the cosines of the angles between vectors approximate the correlations between the variables'. The angle itself is not a correlation; the bullet's readings (small angle positive, right angle uncorrelated, opposite negative) are right for the cosine.
- source_rank: 2
- proposed_action: Say 'the cosine of the angle'.
- applied: true
- fingerprint: aba46d0dc4e5

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:checker-islr-b
- run_id: 2026-10-31T05:08Z/61e8
- date: 2026-10-31
- resolves: F-004
- status: resolved
- note: Restated to 'the cosine of the angle between two arrows approximates the correlation' in this run.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:checker-islr-b
- run_id: 2026-10-31T05:08Z/61e8
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: whole page re-read; biplot bullet vs Fig. 12.1 caption; arrow-reading bullet vs Greenacre p.63 — restated to the cosine of the angle (F-004 applied); point-reading bullet vs ISLR pp.500, 503 (centring; Indiana near zero = average); earlier bullets re-checked against eqs. 12.2-12.4, footnote 2, p.509; example recomputed (‖φ1‖²=1.0008, φ1·φ2=0, z1=2.00); rule 10: no number from masii-2019s-q40
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, §12.2.1 eqs. (12.1)-(12.4), unit norm and 'arbitrarily large variance' p.500 (PDF 506), orthogonality, footnote 2, biplot and Fig. 12.1 caption (scores as points, loadings as arrows, Rape at (0.54, 0.17)) pp.501-502 (PDF 507-508), p.503 (PDF 509: Indiana near zero = approximately average; large positive PC1 scores = high crime), §12.2.4 sign flip p.509 (PDF 515); §6.3.1 p.256 (PDF 262); Greenacre, Biplots in Practice (Fundación BBVA 2010), ch.6 'Principal Component Analysis Biplots', p.63, sha256:21939dfc3106f33ec287d0a15dfa3f3e394908f52aca39e368487a9d917d3362 — https://www.fbbva.es/wp-content/uploads/2017/05/dat/greenacre_c06_2010.pdf
- note: High: every claim is stated by ISLR (the MAS-II reading) or Greenacre's open biplot text; the example's numbers are the vault's own and recomputed. Only MAS-II links this page.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Both boxes against eqs. 12.1-12.4; examples recomputed (score 1.48; squared loadings 1.0002, dot product 0; sign flips); biplot reading against Fig. 12.1 and its text; cosine claim against Greenacre
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.2.1 eqs. 12.1-12.4, footnote 2, Fig. 12.1, PDF pp.505-509; §12.2.4, PDF p.515, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Greenacre, Biplots in Practice (Fundación BBVA 2010), ch.6 (cosines of the angles between vectors approximate the correlations), sha256:21939dfc3106f33ec287d0a15dfa3f3e394908f52aca39e368487a9d917d3362 — https://www.fbbva.es/wp-content/uploads/2017/05/dat/greenacre_c06_2010.pdf
- note: No change needed. The box relies on centred values, which the page states directly above it.
