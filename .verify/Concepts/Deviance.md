---
target: Concepts/Deviance.md
created: 2026-10-04
---

## [F-001] Deviance and scaled deviance on mixed conventions — D* = D/phi divides the page's own D by phi twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: critical
- status: open
- locus: formula block (lines 16-18) with bullets on RSS (line 21), scaled deviance (line 23) and analysis of deviance (line 24)
- claim: D = -2[l(fitted model) - l(saturated model)]; for a Normal linear model deviance equals RSS = sum(y - yhat)^2; scaled deviance D* = D/phi ~ chi^2_{n-p}; Delta D = D_reduced - D_full ~ chi^2_{Delta p}.
- evidence: Monograph 5 sec.6.1.2 (printed p.63, PDF p.73), eq.15: *scaled* deviance D* = 2 x (ll_saturated - ll_model); 'Multiplying the scaled deviance by the estimated dispersion parameter phi yields the unscaled deviance'; fn.12: 'some (e.g., Dobson & Barnett) use the term "deviance" to refer to the measure presented here as "scaled deviance," and use "scaled deviance" to refer to that measure multiplied by the estimated dispersion parameter'. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Rodriguez, GLM notes App. B sec.B.3.2 eqs B.11-B.13 (PDF pp.6-7): -2 log lambda = D(y,muhat)/phi is the scaled deviance, the Normal deviance D is the residual sum of squares, and nested models are compared by (D(w1) - D(w2))/phi ~ chi^2 (an F when phi is estimated), sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Monograph eq.17 (p.65) likewise tests (D_S - D_B)/(#added x phihat_B) on unscaled D. ISLR 2nd ed. sec.6.1.1 (printed p.228, PDF p.236) uses a third convention, 'negative two times the maximized log-likelihood'. So the page's defining formula is the Monograph's/Rodriguez's *scaled* deviance (Dobson & Barnett's 'deviance'), while its RSS bullet and D* = D/phi treat D as *unscaled*. Under every one of these conventions, D* = D/phi applied to the page's D divides by phi twice. Worked check (rank 5): a gamma model with l_sat - l_model = 50 and phi = 0.5 has scaled deviance 100 and unscaled 50 (Monograph eq.15); the page gives D = 100 and D* = 200. For a Normal model the page's own formula gives RSS/sigma^2, not RSS. With phi = 1 (Poisson, binomial — the page's worked example) all versions coincide, which is why the example still works. This is also a terminology conflict between sources (Dobson & Barnett vs Monograph/McCullagh-Nelder) that the page should flag rather than resolve.
- source_rank: 3
- proposed_action: State one convention and keep it: e.g. (Monograph / McCullagh-Nelder) scaled D* = 2(l_sat - l_model) with log-likelihoods at the fitted phi; unscaled D = phi x D*; Normal unscaled D = RSS (scaled RSS/sigma^2); nested test on Delta D/phi ~ chi^2, or the F statistic with phihat when phi is estimated. Add a note that Dobson & Barnett (MAS-I reading) call 2(l_sat - l_model) the 'deviance' (Monograph fn.12) and ISLR uses -2 x log-likelihood. Not auto-fixed: sources use conflicting names.
- applied: false
- fingerprint: b27483224987

## [C-001] Analysis-of-deviance bullet re-checked — covered by F-001
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- locus: bullet 'Analysis of Deviance', line 24
- note: Re-checked at the coordinator's request. F-001's claim already includes this line, and the re-check confirms it: with D unscaled (as the page's RSS bullet and D* = D/phi use it) the nested-model statistic is (D_reduced - D_full)/phi, asymptotically chi^2 on p2 - p1 df, and with phi estimated it is the F statistic [(D_S - D_B)/#added]/phihat_B on (#added, n - p_B) df — Rodriguez GLM notes App. B sec.B.3.2 eq.B.13 and its Normal example (PDF p.7), sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Monograph 5 sec.6.2 eq.17 (printed p.65, PDF p.75), 'the symbol D refers to the unscaled deviance', Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Under the page's own defining formula (the scaled deviance) the chi^2 statement holds only when phi is known. The bullet states neither, so a resolution of F-001 has to fix line 24 as well as line 23. The worked example is unaffected (Poisson, phi = 1): Delta D = 14.4 > chi^2_{0.95,2} = 5.991, p = 0.00075.

## [C-002] Validation pass — disputed
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: disputed
- checks_run: saturated-model definition, non-negativity and D = 0 at the saturated model vs Monograph sec.6.1.2; Poisson deviance formula vs Rodriguez sec.4.2.2 and the scikit-learn Tweedie p = 1 case; Normal deviance = RSS (unscaled) vs Rodriguez B.3.2; scaled deviance and nested tests vs Rodriguez B.13 and Monograph eq.17 (F-001 confirmed, analysis-of-deviance line included — see comment); example recomputed (14.4 > 5.991); figure read; links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf, sec.6.1.2 eqs 15-16 and fn.12 (scaled vs unscaled deviance; Dobson & Barnett's opposite naming), printed pp.63-64, PDF pp.73-74; sec.6.2 eq.17 F-test on unscaled deviance, printed p.65, PDF p.75; Rodriguez, GLM lecture notes (Princeton), App. B, sec.B.3.2 Likelihood Ratio Tests and The Deviance (eqs B.11-B.13; Normal deviance = RSS) (PDF pp.6-7), sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodriguez, GLM lecture notes (Princeton), ch.4 sec.4.2.2 Poisson deviance and its chi^2 on n-p df (PDF pp.7-8), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sec.6.1.1 (deviance as -2 x maximized log-likelihood, printed p.228, PDF p.236)
- note: F-001 (critical — scaled/unscaled conventions mixed, D* = D/phi divides the page's own D by phi twice, Delta D ~ chi^2 stated without /phi or the F alternative) confirmed and open, so the page is disputed; it is also a naming conflict between sources (Dobson & Barnett vs Monograph/McCullagh-Nelder) the page should flag. Exam pages linking it: MAS-I, PCPA.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: One convention throughout (McCullagh & Nelder / CAS Monograph 5 / Rodriguez): defining formula is now the scaled deviance D* = 2[l_sat - l(beta_hat)], with the unscaled deviance D = phi D* (D* = D/phi) on its own line; RSS bullet now reads 'the unscaled deviance is the RSS, so D* = RSS/sigma^2'; the old 'D* = D/phi ~ chi^2_{n-p}' bullet folded into the Poisson bullet (phi = 1, D ~ chi^2_{n-p} in large samples); analysis-of-deviance bullet now (D_reduced - D_full)/phi ~ chi^2_{Delta p} with phi known, and F = (D_reduced - D_full)/(Delta p phihat_full) on (Delta p, n - p_full) df with phi estimated; a naming bullet flags Dobson & Barnett's reversed names and ISLR's -2 log-likelihood; the example says Poisson phi = 1 (recomputed: chi^2_{0.95,2} = 5.991, p = 0.00075). Sources: Goldburd et al., CAS Monograph 5, 2nd ed., sec.6.1.2 eqs.15-16, fn.12 (PDF p.73) and sec.6.2.1 eq.17 (PDF p.75), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodriguez, GLM notes App. B sec.B.3.2 eqs.B.11-B.13 and the Normal examples (PDF pp.6-7), sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodriguez ch.4 sec.4.2.2 (PDF pp.7-8), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; ISLR 2nd ed. sec.6.1.1 (PDF p.236), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf. The naming difference between sources is flagged on the page rather than resolved.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read against its source: scaled D* = 2(l_sat - l) and unscaled D = phi D* vs Monograph eqs.15-16 and Rodriguez B.11-B.12; Dobson & Barnett naming vs Monograph fn.12; ISLR -2 log-likelihood vs ISLR 6.1.1; Normal D = RSS vs Rodriguez B.3.2; Poisson D and chi^2_{n-p} vs Rodriguez 4.2.2; nested chi^2 (phi known) and F (phi estimated, df (Delta p, n - p_full)) vs Rodriguez B.13 and Monograph eq.17; saturated model deviance 0 vs Monograph 6.1.2; example recomputed (Delta D = 14.4 > chi^2_{0.95,2} = 5.991, p = 0.00075); cross-checked with Concepts/Dispersion Parameter.md; links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.6.1.1-6.1.2 eqs.15-16 and fn.12 (PDF p.73), sec.6.2.1 eq.17 (PDF p.75), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodriguez, GLM lecture notes (Princeton), App. B sec.B.3.2 eqs.B.11-B.13 and Normal examples (PDF pp.6-7), sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodriguez, GLM lecture notes (Princeton), ch.4 secs.4.2.2-4.2.3 Poisson deviance, chi^2 on n-p df, nested differences (PDF pp.7-8), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), sec.6.1.1 (deviance = -2 x maximized log-likelihood, printed p.228, PDF p.236), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: Resolve run: F-001 (critical) resolved. Medium: rank-3 sources (Monograph 5, Rodriguez) carry the convention; Dobson & Barnett's naming known only via Monograph fn.12.

## [F-002] The chi-squared test of one model's fit is given without its conditions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: section 'Comparing nested models', paragraph after the chi-squared bullet
- claim: The scaled deviance of one model can be compared with a chi-squared distribution with n - k degrees of freedom to test its fit.
- evidence: The page gives this test for any model, but it does not work for individual yes-or-no responses. Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2 'Goodness of Fit Statistics', PDF p.11, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf: 'With individual data the distribution of the deviance does not converge to a chi-squared (or any other known) distribution, and cannot be used as a goodness of fit test'. It needs reasonably large groups. Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2, PDF p.8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf: for Poisson data the chi-squared result holds 'for large samples'. The page's October version said 'in large samples'; the rewrite dropped it. The test for nested models is not affected.
- source_rank: 3
- proposed_action: Say that the comparison is a large-sample approximation, and that it can't be used for ungrouped binary data.
- applied: false
- fingerprint: 37b66111ac2e

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass. Scaled deviance, D = phi D*, saturated model 0, minimum at the maximum likelihood estimate vs Monograph 5 §6.1.2 and Rodríguez (B.11)-(B.12); normal deviance = RSS; Poisson deviance vs Rodríguez §4.2.2; nested chi-squared test vs (B.13); F statistic and its degrees of freedom vs Monograph 5 eq.(17), Rodríguez App. B and ISLR (3.24); Dobson & Barnett's naming vs Monograph 5 fn.12. Examples recomputed first: contributions 0.18907 and 0.11572, deviance 0.60958 (0.6096); 45.2 - 30.8 = 14.4 on 2 df vs 5.991; F = 60/9.0909 = 6.6 vs the 5% point of F(2, 44), 3.209 from the closed form 22(20^(1/22) - 1). Figure values match the territory example. Links resolve.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §6.1.2 eqs (15)-(16) and fn.12, printed p.63 (PDF p.73); §6.2.1 eq.(17), printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 eqs (B.11)-(B.13), normal deviance = RSS, chi-squared and F tests, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3 Poisson deviance, chi-squared on n - p, nested differences, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2-3.2.3 deviance of grouped and individual binary data, PDF pp.11-13, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.2.2 eq.(3.24) partial F statistic, printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf
- note: One major issue open: the fit test for a single model needs its large-sample and grouped-data conditions. It affects one sentence and none of the formulas or examples. Medium: the deviance results rest on rank-3 sources, and Dobson & Barnett's naming is known only through Monograph 5 fn.12, because the preview stops before Chapter 5. ISLR §6.1.1's third usage (-2 times the log-likelihood), which the earlier version mentioned, is no longer on the page.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-002
- status: resolved
- note: The test is no longer given for every model. The text now limits it to Poisson responses in large samples and binomial responses in reasonably large groups, and says it can't be used for individual binary responses. Rodríguez Ch.3 §3.2.2 (PDF p.11): 'for reasonably large groups, the deviance provides a goodness of fit test', with n the number of groups, and with individual data the deviance 'does not converge to a chi-squared' distribution. Ch.4 §4.2.2 (PDF p.8): 'For large samples' the Poisson deviance is approximately chi-squared with n - p degrees of freedom. Whether a large sample is enough for Poisson counts is a separate issue, recorded as F-003.

## [F-003] A large sample is not enough for the Poisson fit test when the expected counts are small
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: section 'Comparing nested models', sentence on the fit test for a Poisson response
- claim: For a Poisson response in large samples, the scaled deviance has approximately a chi-squared distribution with n - k degrees of freedom.
- evidence: The test also needs expected counts that are not small. NCRM, 'Goodness of Fit Statistics for Poisson Regression', slide 14 (sha256:a4da115cc153a2a1e83c17fa1931fd424402736a20339793006ce7f469d0dce2 — https://www.ncrm.ac.uk/resources/online/poisson_regression_models/downloads/Goodness_of_fit_statistics_poisson_regression.pdf): the approximation 'is usually poor when expected cell frequencies are less than 5'. Penn State STAT 504, Lesson 9 §9.2 (https://online.stat.psu.edu/stat504/Lesson09, read through a page-reading tool, no file hash): the deviance and Pearson tests 'rely on reasonably large expected Poisson counts'. The page follows the wording of Rodríguez, Ch.4 §4.2.2 (PDF p.8), 'For large samples', which does not mention the size of the counts, so the sources differ in what they state. Simulation of a correct model with only an intercept and 5,000 observations: the 5% test rejected 0% of the time with mean 0.1, 100% with mean 1, and 11% with mean 20. Claim counts per policy usually have means well below 1. The nested-model test and both examples are not affected.
- source_rank: 3
- proposed_action: Add that the expected counts must not be small, for example 'for a Poisson response whose expected counts are reasonably large'.
- applied: false
- fingerprint: 95c0c78f697e

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Delta pass on the edited text; the unchanged text was checked earlier in this run and is the same text. New sentences compared with Rodríguez Ch.3 §3.2.2 and Ch.4 §4.2.2, App. B §B.3.2 and the NCRM slides; Poisson deviance fit test simulated for means 0.1 to 20 with 200 and 5,000 observations.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §6.1.2 eqs (15)-(16) and fn.12, printed p.63 (PDF p.73); §6.2.1 eq.(17), printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 eqs (B.11)-(B.13), normal deviance = RSS, chi-squared and F tests, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3 Poisson deviance, chi-squared on n - p, nested differences, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2-3.2.3 deviance of grouped and individual binary data, PDF pp.11-13, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.2.2 eq.(3.24) partial F statistic, printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NCRM, Poisson Regression Models for Count Data, 'Goodness of Fit Statistics for Poisson Regression', slides 12-14: deviance as a fit test; the chi-squared approximation is usually poor when expected cell frequencies are less than 5, sha256:a4da115cc153a2a1e83c17fa1931fd424402736a20339793006ce7f469d0dce2 — https://www.ncrm.ac.uk/resources/online/poisson_regression_models/downloads/Goodness_of_fit_statistics_poisson_regression.pdf
- note: One major issue open: the Poisson fit test also needs expected counts that are not small. It affects one sentence and none of the formulas or examples. The binomial and individual binary statements agree with Rodríguez. Medium: the deviance results rest on rank-3 sources, and Dobson & Barnett's naming is known only through Monograph 5 fn.12.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-003
- status: resolved
- note: The fit test for a Poisson response now also needs expected counts that are not small, and the page gives the figure 5. NCRM, 'Goodness of Fit Statistics for Poisson Regression', slide 14: 'The chi-squared approximation is usually poor when expected cell frequencies are less than 5.' The remark covers both statistics on the slides, Pearson's X² and L², and slide 12 names L² as the 'Deviance of the Poisson Model'. Each cell there is one Poisson observation, so 'expected counts' is the same quantity. The page does not say that 5 is enough, and it should not: in a simulation of a correct intercept-only model, the 5% test rejected 12% of the time with mean 5 and 200 observations, and 74% with mean 5 and 5,000 observations. With mean 20 it rejected 6% and 11%.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Check of the two sentences changed since the last check today: the condition on expected counts, and the figure 5. Read against the NCRM slides 10-14 and Rodríguez Ch.4 §4.2.2 (PDF p.8) and Ch.3 §3.2.2 (PDF p.11). Poisson fit test simulated for means 0.1 to 50 with 30, 200 and 5,000 observations.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §6.1.2 eqs (15)-(16) and fn.12, printed p.63 (PDF p.73); §6.2.1 eq.(17), printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 eqs (B.11)-(B.13), normal deviance = RSS, chi-squared and F tests, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3 Poisson deviance, chi-squared on n - p, nested differences, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2-3.2.3 deviance of grouped and individual binary data, PDF pp.11-13, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.2.2 eq.(3.24) partial F statistic, printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NCRM, Poisson Regression Models for Count Data, 'Goodness of Fit Statistics for Poisson Regression', slides 12-14: deviance as a fit test; the chi-squared approximation is usually poor when expected cell frequencies are less than 5, sha256:a4da115cc153a2a1e83c17fa1931fd424402736a20339793006ce7f469d0dce2 — https://www.ncrm.ac.uk/resources/online/poisson_regression_models/downloads/Goodness_of_fit_statistics_poisson_regression.pdf
- note: No open issues. The rest of the page is the text checked earlier today, and its other sources are carried over. Medium: the deviance results rest on rank-3 sources, and Dobson & Barnett's naming is known only through Monograph 5 fn.12.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: The conditions now in three formulas: normal response and known dispersion against Rodríguez App. B §B.3.2 (PDF pp.6-7), Poisson response against Ch. 4 §4.2.2 (PDF p.7); scaled deviance and the F test when the dispersion is estimated against Goldburd et al. pp.63-65 (PDF pp.73-75). The split paragraph on the fit test is word for word the same.
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §6.1.2 eqs (15)-(16) and fn.12, printed p.63 (PDF p.73); §6.2.1 eq.(17), printed pp.64-66 (PDF pp.74-76), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 eqs (B.11)-(B.13), normal deviance = RSS, chi-squared and F tests, phi = 1 for binomial and Poisson, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.4 'Poisson Models for Count Data', §4.2.2-4.2.3 Poisson deviance, chi-squared on n - p, nested differences, PDF pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.3 'Logit Models for Binary Data', §3.2.2-3.2.3 deviance of grouped and individual binary data, PDF pp.11-13, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §3.2.2 eq.(3.24) partial F statistic, printed p.77 (PDF p.87), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; NCRM, Poisson Regression Models for Count Data, 'Goodness of Fit Statistics for Poisson Regression', slides 12-14: deviance as a fit test; the chi-squared approximation is usually poor when expected cell frequencies are less than 5, sha256:a4da115cc153a2a1e83c17fa1931fd424402736a20339793006ce7f469d0dce2 — https://www.ncrm.ac.uk/resources/online/poisson_regression_models/downloads/Goodness_of_fit_statistics_poisson_regression.pdf
- note: Claims that did not change rest on the check of run 2026-12-29T11:49Z/b065. Rodríguez Ch. 3, James et al. and the NCRM slides were not reopened.
