---
target: Concepts/Chi-Squared Distribution.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: definition, moments and additivity against Dobson §1.4.2; density, gamma/exponential links, normal approximation and the sample-variance result against Siegrist; LRT statement against Rodriguez (B.13); table description and every quoted value read off CAS table PDF p.20 (lower-tail convention: 95% interval uses the 0.025 and 0.975 columns, upper 5% critical value the 0.950 column); examples recomputed in python before comparing (3.24/19.02 = 0.1703, 3.24/2.70 = 1.200; 2(ell2 - ell1) = 9.4 between 9.35 and 11.34 -> p in (0.01, 0.025)); links resolve exactly
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 Chi-squared distribution items 1-2 and 7 (sum of squares of n independent N(0,1) is chi-squared(n); E = n, var = 2n; reproductive property), printed pp.9-10 (PDF pp.26-27); §1.4.3-1.4.4 t and F defined from chi-squared, PDF pp.27-28, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables, 'Lower-tail areas for Chi-square distributions', df 1-50, columns 0.005, 0.010, 0.025, 0.050, 0.950, 0.975, 0.990, 0.995 (df 9: 2.70 and 19.02; df 3: 7.81, 9.35, 11.34), PDF p.20, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'ChiSquare' page: pdf x^(n/2-1) e^(-x/2)/(2^(n/2) Gamma(n/2)) as the gamma with shape n/2 and scale 2; 2 df = exponential with scale 2; sum of independent chi-squares adds the degrees of freedom; for large n approximately normal with mean n and variance 2n, sha256:f7b0f71fc588c1fe691b9de903b5aa28a70a68b8f4e659aa2adb6ca4abc831b3 — https://www.randomservices.org/random/special/ChiSquare.html; Siegrist, Random, §6 Random Samples, 'Special Properties of Normal Samples' page: V = (n-1)S^2/sigma^2 has the chi-square distribution with n-1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html; Rodríguez, Generalized Linear Models notes, Appendix B 'Generalized Linear Model Theory', §B.3.2 Likelihood Ratio Tests and the Deviance, eq. (B.13): -2 log lambda = (D(omega1) - D(omega2))/phi for nested models with p1 < p2 parameters, asymptotically chi-squared with p2 - p1 df, PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Hogg, McKean & Craig, Introduction to Mathematical Statistics, 8th ed. (Global Edition), publisher eBook preview, Contents PDF p.7 (§4.7 Chi-Square Tests) and PDF p.8 (§8.3 Likelihood Ratio Tests), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Hogg Sections 4.7 and 8.3 assigned (Domain B), PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: All claims agree with the sources and the interval example uses the lower-tail CAS table correctly. Notation note, not a finding: 'drop in deviance divided by the dispersion parameter' is right for the unscaled deviance (Rodriguez B.13; Goldburd Monograph 5 §6.1.2); Goldburd fn 12 notes some texts call the scaled deviance 'deviance', in which case the statistic is the drop itself. Confidence medium: density, normal-sample and LRT statements rest on rank-3 references.

## [F-001] Does not link the related page Noncentral Chi-Squared Distribution
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- severity: nit
- status: open
- locus: property bullets (related concepts)
- claim: The page defines the central chi-squared distribution and links the t and F distributions built from it, but does not link the Noncentral Chi-Squared Distribution page (the distribution of the same sum of squares when the normal means are not all zero).
- evidence: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 Chi-squared distribution items 1-4 and 7 (sum of squares of n independent N(0,1) is chi-squared(n); E = n, var = 2n; item 4: Y_i = Z_i + mu_i with at least one mu_i non-zero gives the non-central chi-squared chi^2(n, lambda), lambda = sum mu_i^2, mean n + lambda, variance 2n + 4 lambda; reproductive property), printed pp.9-10 (PDF pp.26-27); §1.4.3-1.4.4 t and F defined from chi-squared, PDF pp.27-28, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf. Hogg, McKean & Craig, Introduction to Mathematical Statistics, 8th ed. (Global Edition), publisher eBook preview, Contents PDF p.7 (§4.7 Chi-Square Tests), PDF p.8 (§8.3 Likelihood Ratio Tests) and PDF p.9 (§9.3 Noncentral chi^2 and F-Distributions), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf; outline 2026 p.6 assigns Hogg 9.3 to Domain C. Concepts/Noncentral Chi-Squared Distribution.md exists.
- source_rank: 2
- proposed_action: Add one short sourced bullet defining the noncentral case and linking the page.
- applied: true
- fingerprint: fa6eb1038ffb

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Added after the Additivity bullet: '**Noncentral:** if the Z_i are replaced by independent N(mu_i, 1) variables with at least one mu_i != 0, the sum of squares has the noncentral chi-squared distribution chi^2(n, lambda), lambda = sum mu_i^2', linked to [[Noncentral Chi-Squared Distribution]]. Source: Dobson & Barnett 4th ed. §1.4.2 item 4, printed p.9 (PDF p.26), sha256:40ed0b25... (Y_i = Z_i + mu_i, at least one mu_i non-zero; chi^2(n, lambda) with lambda = sum mu_i^2). Notation matches the page's n and Dobson's lambda. All 14 links resolve exactly.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Every claim re-read this session against the cached sources (hashes re-computed, all match): definition, E = n, Var = 2n, additivity and the new noncentral bullet (Dobson §1.4.2 items 1-4, 7, PDF pp.26-27); density as gamma(n/2, scale 2), 2 df = exponential scale 2, additivity, large-n normal approximation (Siegrist ChiSquare); (n-1)S^2/sigma^2 ~ chi^2(n-1) (Siegrist Normal samples); LRT -2 log lambda = deviance drop / phi on p2 - p1 df (Rodríguez B.13 PDF pp.6-7); table convention and values df 9: 2.70, 19.02; df 3: 7.81, 9.35, 11.34 (CAS tables PDF p.20); Hogg 4.7, 8.3, 9.3 titles. Examples recomputed in python: 3.24/19.02 = 0.170, 3.24/2.70 = 1.200; 2(ell2 - ell1) = 9.4, between 9.35 and 11.34 -> p in (0.01, 0.025). All [[links]] resolve exactly; LaTeX balanced.
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 Chi-squared distribution items 1-4 and 7 (sum of squares of n independent N(0,1) is chi-squared(n); E = n, var = 2n; item 4: Y_i = Z_i + mu_i with at least one mu_i non-zero gives the non-central chi-squared chi^2(n, lambda), lambda = sum mu_i^2, mean n + lambda, variance 2n + 4 lambda; reproductive property), printed pp.9-10 (PDF pp.26-27); §1.4.3-1.4.4 t and F defined from chi-squared, PDF pp.27-28, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables, 'Lower-tail areas for Chi-square distributions', df 1-50 (df 9: 2.70 and 19.02; df 3: 7.81, 9.35, 11.34), PDF p.20, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'ChiSquare' page: gamma with shape n/2 and scale 2; 2 df = exponential with scale 2; X + Y chi-square with m + n df; sum of n squared standard normals; large-n normal approximation with mean n and variance 2n, sha256:f7b0f71fc588c1fe691b9de903b5aa28a70a68b8f4e659aa2adb6ca4abc831b3 — https://www.randomservices.org/random/special/ChiSquare.html; Siegrist, Random, §6 Random Samples, 'Special Properties of Normal Samples' page: V = (n-1)S^2/sigma^2 has the chi-square distribution with n-1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html; Rodríguez, Generalized Linear Models notes, Appendix B §B.3.2 Likelihood Ratio Tests and the Deviance, eq. (B.13), PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Hogg, McKean & Craig, Introduction to Mathematical Statistics, 8th ed. (Global Edition), publisher eBook preview, Contents PDF p.7 (§4.7 Chi-Square Tests), PDF p.8 (§8.3 Likelihood Ratio Tests) and PDF p.9 (§9.3 Noncentral chi^2 and F-Distributions), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Hogg Domain B 4.7, 8.3 and Domain C 9.3 assigned, PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Verified medium, as before: density, normal-sample and LRT statements rest on rank-3 references. No open findings.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: Re-recorded C-002 without change: the CI sync commit b491f7a8 ran on a commit that held this run's content edit but not yet the C-002 pass, so it marked the block stale; the merge d5f451ed then kept its 'stale' status beside C-002's content hash and sources. The file's bytes are those C-002 verified (content_hash matches, verify_check clean). Checks as in C-002.
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 Chi-squared distribution items 1-4 and 7 (sum of squares of n independent N(0,1) is chi-squared(n); E = n, var = 2n; item 4: Y_i = Z_i + mu_i with at least one mu_i non-zero gives the non-central chi-squared chi^2(n, lambda), lambda = sum mu_i^2, mean n + lambda, variance 2n + 4 lambda; reproductive property), printed pp.9-10 (PDF pp.26-27); §1.4.3-1.4.4 t and F defined from chi-squared, PDF pp.27-28, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables, 'Lower-tail areas for Chi-square distributions', df 1-50 (df 9: 2.70 and 19.02; df 3: 7.81, 9.35, 11.34), PDF p.20, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), §4 Special Distributions, 'ChiSquare' page: gamma with shape n/2 and scale 2; 2 df = exponential with scale 2; X + Y chi-square with m + n df; sum of n squared standard normals; large-n normal approximation with mean n and variance 2n, sha256:f7b0f71fc588c1fe691b9de903b5aa28a70a68b8f4e659aa2adb6ca4abc831b3 — https://www.randomservices.org/random/special/ChiSquare.html; Siegrist, Random, §6 Random Samples, 'Special Properties of Normal Samples' page: V = (n-1)S^2/sigma^2 has the chi-square distribution with n-1 degrees of freedom, sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html; Rodríguez, Generalized Linear Models notes, Appendix B §B.3.2 Likelihood Ratio Tests and the Deviance, eq. (B.13), PDF pp.6-7, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Hogg, McKean & Craig, Introduction to Mathematical Statistics, 8th ed. (Global Edition), publisher eBook preview, Contents PDF p.7 (§4.7 Chi-Square Tests), PDF p.8 (§8.3 Likelihood Ratio Tests) and PDF p.9 (§9.3 Noncentral chi^2 and F-Distributions), sha256:7fd80607a820477e03ff2c8f3469f5cfa57d095d766cbc29d39d723ef5a69a99 — https://api.pageplace.de/preview/DT0400.9781292264783_A39514650/preview-9781292264783_A39514650.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Hogg Domain B 4.7, 8.3 and Domain C 9.3 assigned, PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Status restored to what C-002 recorded; no content change since.

## [F-002] Example asks for a smallest significance level it never gives
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: example under 'Testing a normal variance': "What is the smallest significance level at which"
- claim: The question asks for the smallest significance level at which H0 is rejected, and the answer stops at "rejected at the 2.5% level but not at the 1% level".
- evidence: The smallest significance level at which H0 is rejected is by definition the p-value (Siegrist, Random, Hypothesis Testing, Introduction, 'P-value', https://www.randomservices.org/random/hypothesis/Introduction.html, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a). Here it is P(V <= 8.55) with 19 degrees of freedom, 0.0198, so 2.5% is not the smallest level. The CAS table only places it between 0.010 (7.63) and 0.025 (8.91). The arithmetic and the table values in the answer are right.
- source_rank: 3
- proposed_action: Reword the question to ask between which two levels in the table the smallest significance level lies, or end the answer with: the smallest level, the p-value, is between 0.010 and 0.025.
- applied: false
- fingerprint: 35da6c27c10d

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. All four examples recomputed in python before reading the answers: mean 5, variance 10; 3.24/19.02 = 0.1703 and 3.24/2.70 = 1.200; 19(45)/100 = 8.55, p = 0.0198; 2(4.7) = 9.4 on 3 d.f., between 9.35 and 11.34. New sections on testing a variance and the lower-tail table checked against Siegrist and the table image. Every formula and quoted table value checked. Links resolve.
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.4.2 items 1-3 and 7, printed pp.9-10 (PDF pp.26-27): sum of squares of n independent N(0,1); mean n, variance 2n; standardized normals (1.4); reproductive property, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Tables (version 01/15/2018), 'Lower-tail areas for Chi-square distributions', PDF p.20, read by eye: df 9: 2.70, 19.02; df 19: 7.63, 8.91, 10.12; df 3: 0.35, 7.81, 9.35, 11.34, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random), 'The Chi-Square Distribution', gamma with shape n/2 and scale 2; sum of independent chi-squares adds the degrees of freedom, sha256:f7b0f71fc588c1fe691b9de903b5aa28a70a68b8f4e659aa2adb6ca4abc831b3 — https://www.randomservices.org/random/special/ChiSquare.html; Siegrist, Random, 'Special Properties of Normal Samples', (n-1)S^2/sigma^2 is chi-square with n-1 d.f.; n(M-mu)^2/sigma^2 = Z^2 is chi-square with 1 d.f., sha256:d9a62017ae3a8488aedac3eceedb15d8b68243ae60894104ab88564ace25ff79 — https://www.randomservices.org/random/sample/Normal.html; Siegrist, Random, 'Tests in the Normal Model', Tests of the Standard Deviation: V = (n-1)S^2/sigma_0^2, one-sided rejection regions, matching confidence interval for the variance, sha256:fd7bc50171fc51310f41e9132005b66cdbbd31bf507a70a0246394b05a379ab2 — https://www.randomservices.org/random/hypothesis/Normal.html; Siegrist, Random, Hypothesis Testing 'Introduction', P-value defined as the smallest significance level for which H0 is rejected, sha256:fb05a9d71b55ba113e2f71afa052bc059b35f2c5b6946012c19ecbc693faab1a — https://www.randomservices.org/random/hypothesis/Introduction.html; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B §B.3.2, PDF pp.6-7, eqs. (B.11)-(B.13): likelihood ratio statistic for nested models = drop in deviance / phi, asymptotically chi-squared on p2 - p1 d.f., sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; CAS Exam MAS-I Content Outline 2026, PDF p.6: Hogg, McKean & Craig sections 4.5-4.7 and 8.3 assigned, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: One open minor finding, F-002: the variance-test question asks for a smallest level the answer does not state. All figures are right. Medium: the variance-test and likelihood-ratio statements rest on rank-3 references.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the variance statistic now says it needs a normal sample. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: NIST/SEMATECH e-Handbook, Chi-Square Test for the Variance, test statistic, sha256:e8b7030222de17aeb58f8f74abb88c0b1f05d11a2eb139eed87b6705c69285ec — https://www.itl.nist.gov/div898/handbook/eda/section3/eda358.htm; Siegrist, Random, interval/Normal, V is chi-square with n-1 degrees of freedom for a normal sample, sha256:21c59dd27f38c17148de5af35d53d94a01c51cd4f230c81d75e91173a9917586 — https://www.randomservices.org/random/interval/Normal.html
- note: The claims that did not change stand on the earlier passes in this log.
