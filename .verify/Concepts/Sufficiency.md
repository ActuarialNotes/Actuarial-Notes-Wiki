---
target: Concepts/Sufficiency.md
created: 2026-10-05
---

## [F-001] 'An MLE is always a function of a sufficient statistic' omits the uniqueness condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: major
- status: open
- locus: bullet 4, line 24
- claim: A [[Maximum Likelihood Estimation|MLE]] is always a function of a sufficient statistic, so it automatically satisfies the sufficiency criterion
- evidence: Siegrist, Random §6.6 (point/Sufficient.html): 'Suppose that U is sufficient for theta and that there exists a maximum likelihood estimator of theta. Then there exists a maximum likelihood estimator V that is a function of U' - one such MLE exists, not 'always'; the following paragraph applies it to 'the unique maximum likelihood estimator'. When the MLE is not unique the claim fails: Siegrist §6.3 (point/Likelihood.html), uniform on [a, a+1]: 'Any statistic V in [X_(n) - 1, X_(1)] is a maximum likelihood estimator of a', and §6.6 gives (X_(1), X_(n)) as minimally sufficient for a; so V = X_(n) - 1 + (1 + X_(1) - X_(n)) * 1{X_1 > X_2} is an MLE that is not a function of (X_(1), X_(n)) (rank-5 construction from the sourced facts). The syllabus section is Hogg §7.3 'Properties of a Sufficient Statistic' (contents only - the text was not read).
- source_rank: 3
- proposed_action: Add the condition: 'If the MLE is unique, it is a function of any sufficient statistic (and an MLE that is a function of T can always be chosen)'. Not applied - the fix is new wording.
- applied: false
- fingerprint: ea09a4fe7429

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: low
- checks_run: Definition (conditional distribution free of theta) and factorization (Siegrist §6.6); Rao-Blackwell (E(V|U) unbiased and uniformly better) and Lehmann-Scheffe (§6.6); MLE vs sufficient statistic (§6.6, §6.3 - F-001). Examples worked before comparing: Bernoulli P(X = x | T = t) = 1/C(n, t) (Siegrist §6.6: uniform on the arrangements); Poisson l(lambda) = -n lambda + T ln lambda - sum ln x_i!, lambda-hat = T/n (§6.3, §6.6). Links resolve; figure generator sufficiency() checked (both samples total 7, prod x_i! = 12 vs 4, likelihood ratio 3, common peak 7/6). MAS-I Domain B task 8 lists sufficiency as a criterion.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1 (estimate mean and variance), 2 (sufficient statistic), 4 (critical values from a sampling distribution), 7 (order statistics), 8 (MLE; consistency, unbiasedness, sufficiency, efficiency, minimum variance, MSE; censoring and truncation), 9 (PDF p.4); Hogg Domain B §§4.1, 5.1, 6.1–6.5, 7.1–7.6 and Tse §§12.1, 12.3 (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Siegrist, Random, §6.3 Maximum Likelihood (likelihood = pdf with roles reversed; log-likelihood; interior vs boundary maxima; invariance; Bernoulli/Poisson/normal/gamma MLEs; Uniform[0,h]: MLE X_(n), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Uniform[a,a+1]: MLE not unique), sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html; Siegrist, Random, §6.6 Sufficient, Complete and Ancillary Statistics (definition via the conditional distribution; Fisher–Neyman factorization; MLE vs sufficient statistic; Rao–Blackwell; Lehmann–Scheffé; Bernoulli, Poisson (UMVUE ((n−1)/n)^Y of e^{−θ}), normal, gamma, uniform; exponential family natural statistic minimally sufficient and complete), sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html
- note: Open major F-001 ('an MLE is always a function of a sufficient statistic' without uniqueness), hence low confidence. Hogg, McKean & Craig 8th ed. (the MAS-I reading) is not free; only its printed contents were read (topic placement), so formulas rest on rank-3 open references.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Bullet 4 now: 'If a MLE exists, one can always be chosen that is a function of the sufficient statistic, and a unique MLE always is one - so it satisfies the sufficiency criterion. Without uniqueness only that choice is guaranteed: for Uniform[a, a+1], any statistic in [X_(n) - 1, X_(1)] is an MLE of a'. Siegrist, Random §6.6 (point/Sufficient.html): 'Suppose that U is sufficient for theta and that there exists a maximum likelihood estimator of theta. Then there exists a maximum likelihood estimator V that is a function of U', and the unique-MLE case that follows it; (X_(1), X_(n)) is minimally sufficient for the uniform location parameter when h is known. Siegrist §6.3 (point/Likelihood.html): uniform on [a, a+1], 'there is not a unique maximum likelihood estimator. Any statistic V in [X_(n) - 1, X_(1)] is a maximum likelihood estimator of a'. The Poisson example (unique MLE T/n) is unchanged and still right.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: F-001 edit re-read against Siegrist §6.6 and §6.3; conditional-distribution definition, Fisher-Neyman factorization, Rao-Blackwell, Lehmann-Scheffe (§6.6) re-read; Bernoulli example recomputed: P(X = x | T = t) = 1/C(n, t), free of p; Poisson example: l(lambda) = -n lambda + T ln lambda - sum ln x_i!, l' = 0 at lambda-hat = T/n (unique, concave); links and figure embed resolve; every cited web source re-fetched live this session (Siegrist pages, Stanford STATS 200 L14/L15, PSU STAT 415 L7, LDA) and its sha256 matches the cited one; cached PDFs re-hashed
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1 (estimate mean and variance), 2 (sufficient statistic), 4 (critical values from a sampling distribution), 7 (order statistics), 8 (MLE; consistency, unbiasedness, sufficiency, efficiency, minimum variance, MSE; censoring and truncation), 9 (PDF p.4); Hogg Domain B §§4.1, 5.1, 6.1–6.5, 7.1–7.6 and Tse §§12.1, 12.3 (PDF p.6), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Siegrist, Random, §6.3 Maximum Likelihood (likelihood = pdf with roles reversed; log-likelihood; interior vs boundary maxima; invariance; Bernoulli/Poisson/normal/gamma MLEs; Uniform[0,h]: MLE X_(n), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Uniform[a,a+1]: MLE not unique), sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html; Siegrist, Random, §6.6 Sufficient, Complete and Ancillary Statistics (definition via the conditional distribution; Fisher–Neyman factorization; MLE vs sufficient statistic; Rao–Blackwell; Lehmann–Scheffé; Bernoulli, Poisson (UMVUE ((n−1)/n)^Y of e^{−θ}), normal, gamma, uniform; exponential family natural statistic minimally sufficient and complete), sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html
- note: Resolve run: every open finding closed. Medium, not high: the MAS-I reading (Hogg, McKean & Craig 8th ed.) is not free, so the formulas rest on rank-3 open references, and the worked examples are the vault's own.

## [F-002] A function of a sufficient statistic can lose information
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: sentence after the first formula, 'Such an estimator loses none of the information'
- claim: Any estimator that is a function of a sufficient statistic T loses none of the information that the sample holds about theta.
- evidence: The sources say this of T itself, and of one-to-one functions of T, not of every function of T. Siegrist, Random §5.1 and §6.6: statistics related by a one-to-one function give equivalent information, and a statistic equivalent to a sufficient one is sufficient; Shao, Stat 609 Lecture 24, slide 10, also says one-to-one. Counterexample from Siegrist: for a uniform on [a, a + 1], T = (X_(1), X_(n)) is minimally sufficient for a (§6.6) and X_(1) is a maximum likelihood estimator of a (§6.3). X_(1) is a function of T, so it meets the page's criterion, but it is not sufficient because both order statistics are needed. A constant is also a function of T and holds no information. The estimators in the page's own examples, such as T/n, are one-to-one functions of T, so those examples are right.
- source_rank: 3
- proposed_action: Delete the sentence, or limit it to a one-to-one function of T. The point that holds for every estimator of this form is that it uses nothing in the sample beyond T.
- applied: false
- fingerprint: 582233d66aab

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: low
- checks_run: Whole page read against the sources. Log-likelihood from the factorization, MLE as a function of T with the unique and non-unique cases, Rao-Blackwell, Lehmann-Scheffe. Examples recomputed first: Xbar = T/n is a function of T and X_1 and (X_1 + X_2)/2 are not; Poisson MLE T/n = 10/5 = 2. Figure: both samples total 7 and the estimate is 7/6. Links, headings and math delimiters checked.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Siegrist, Random: Maximum Likelihood, §6.3: likelihood of a random sample is the product of the densities; Poisson MLE = sample mean; uniform[0,h]: E(X_(n)) = nh/(n+1), (n+1)X_(n)/n unbiased, 2M unbiased; uniform[a,a+1]: any statistic in [X_(n)−1, X_(1)] is an MLE, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html; Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html; Siegrist, Random: Random Samples, Introduction, §5.1: random sample = independent and identically distributed sequence; a statistic is a function of the data, sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf; Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf
- note: Low because one major issue is open: the page says every function of a sufficient statistic keeps all the information, which holds only for one-to-one functions. The rest of the page agrees with the sources. The exam's own reading, Hogg, McKean & Craig (8th ed.), is not free and was not read, so the formulas rest on open university references.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-002
- status: resolved
- note: The sentence is now limited to a one-to-one function: the estimator is then itself a sufficient statistic and holds all of the information that the sample holds about theta. Siegrist, Random §5.1: statistics related by a one-to-one function are equivalent and 'give equivalent information'. §6.6: a statistic equivalent to a sufficient one is sufficient, and a sufficient statistic 'contains all of the information about θ that is available in the entire data variable'. Shao, Stat 609 Lecture 24, slide 10, also uses one-to-one functions.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Delta pass on the edited text; the unchanged text was checked earlier in this run and is the same text. New sentence compared with Siegrist §5.1 and §6.6 and Shao Lecture 24 slide 10. It is consistent with the page's example: T/n is a one-to-one function of T.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 2, 7, 8, 9 (p.4) and Hogg, McKean & Craig sections for Domain B (p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Siegrist, Random: Maximum Likelihood, §6.3: likelihood of a random sample is the product of the densities; Poisson MLE = sample mean; uniform[0,h]: E(X_(n)) = nh/(n+1), (n+1)X_(n)/n unbiased, 2M unbiased; uniform[a,a+1]: any statistic in [X_(n)−1, X_(1)] is an MLE, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html; Siegrist, Random: Sufficient, Complete and Ancillary Statistics, §6.6: a sufficient statistic contains all of the information about θ in the sample; a statistic equivalent to a sufficient one is sufficient; definition by the conditional distribution; Fisher–Neyman factorization; MLE and posterior as functions of a sufficient statistic; Rao–Blackwell; completeness; Lehmann–Scheffé; Bernoulli, Poisson, normal, gamma, uniform cases; exponential families, sha256:4d7402f2a960ea2b4232e57e4ee5992ac29801b9269f300f17f8e83074d5a0e4 — https://www.randomservices.org/random/point/Sufficient.html; Siegrist, Random: Random Samples, Introduction, §5.1: random sample = independent and identically distributed sequence; a statistic is a function of the data; statistics related by a one-to-one function are equivalent and give equivalent information, sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; Shao, UW–Madison Stat 609 Lecture 24: Completeness, slide 3 completeness; slide 6 X_(n) complete and sufficient for uniform(0,θ); slide 9 Theorem 6.2.25, exponential-family statistic sufficient always and complete when the parameter space contains an open set; slide 10 normal pair (ΣX_i, ΣX_i²) and one-to-one functions, sha256:ef589e88120335466f7658d99d2cbe5c2f05b6fcb0adf98b048a4e0e9c8f7cbd — https://pages.stat.wisc.edu/~shao/stat609/stat609-24.pdf; Shao, UW–Madison Stat 610 Lecture 4: UMVUE, slide 12 Rao–Blackwell; slide 14 Lehmann–Scheffé (unique UMVUE; fails when T is only minimal sufficient) and UMVUE (1 + 1/n)X_(n) for uniform(0,θ), sha256:f8e06dc5bb3e44d43ec3393269095d1184ff72f25d51460e33c245964b189598 — https://pages.stat.wisc.edu/~shao/stat610/stat610-04.pdf
- note: No issues open. Medium because the exam's own reading, Hogg, McKean & Craig (8th ed.), is not free and was not read, so the page rests on open university references.
