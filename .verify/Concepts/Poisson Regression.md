---
target: Concepts/Poisson Regression.md
created: 2026-10-05
---

## [F-001] Omitting the exposure offset called a classic error; the Monograph's more common set-up models frequency with exposure as the weight
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: lead sentence (line 14) and bullet 2 'The exposure term ...' (line 21)
- claim: With log exposure entered as an offset, it is the standard model for claim Frequency. ... Leaving exposure out (or entering it as an ordinary predictor) is a classic error
- evidence: Monograph 5 sec.2.6 'Exposure Offsets' (printed pp.18-19, PDF pp.28-29): the logged-exposure offset in a claim-count model 'is distinct from modeling claims frequency, i.e., where the target variable is the number of claims divided by the number of exposures, which is the more common practice. In a frequency model, the number of exposures should be included as a weight, but not as an offset. In fact: a claim count model that includes exposure as an offset is exactly equivalent to a frequency model that includes exposure as a weight (but not as an offset)—that is, they will yield the same predictions, relativity factors and standard errors' (fn.5: true for the Poisson/ODP, not the negative binomial); sec.2.7.2 (printed p.21, PDF p.31): the GLM Poisson takes fractional values for claim frequency, 'In such instances it is usually appropriate to set the GLM weight to be the denominator of frequency'; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Rodriguez ch.4 sec.4.3 (PDF p.10) uses log(exposure) as an offset for group totals, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf. So leaving exposure out of the linear predictor is the Monograph's 'more common practice' when the target is frequency weighted by exposure; it is an error only with a claim-count target. The page's bullet 6 (non-integer responses with weights) describes that alternative without connecting it. Entering log exposure as an estimated predictor is a different matter and is not disputed.
- source_rank: 3
- proposed_action: Qualify bullet 2: the offset is needed when the target is the claim count; with a frequency target (claims/exposure) exposure enters as the weight and not as an offset, and for the Poisson/ODP the two give identical predictions, relativities and standard errors (Monograph sec.2.6). Soften 'the standard model' in the lead.
- applied: false
- fingerprint: 8c17a5b798c0

## [F-002] Overdispersion read off deviance/df alone, without the lack-of-fit alternative
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: bullet 3 (line 22) and example 'Detecting Overdispersion' (lines 37-42)
- claim: when the residual Deviance far exceeds its degrees of freedom the data is overdispersed; example: deviance 1,840 on 600 df -> phi ~ 3.07, 'A dispersion near 3 instead of 1 means the counts are far more variable than Poisson allows — overdispersion.'
- evidence: Rodriguez ch.4 sec.4.2.2 (PDF pp.7-8): the Poisson deviance is approximately chi^2 on n-p df 'Thus, the deviance can be used directly to test the goodness of fit of the model' — a large value is lack of fit, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf. Rodriguez, 'Models for Count Data With Overdispersion' (2013, rev. 2022) sec.1 (PDF p.2): 'Normally one would consider a large value of Pearson's chi^2 as evidence of lack of fit. What we are doing here is treating that as pure error to inflate our standard errors. Obviously this requires a high degree of confidence in the systematic part of the model, so we can be reasonably sure that the lack of fit is not due to specification errors but just over-dispersion', sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf. Monograph 5 sec.2.7.2 (PDF p.31) ties overdispersion to risk variation 'not explained by our model's predictors'; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. The vault's Logistic Regression page words the same check as 'overdispersion or a missing term'. The example's arithmetic is right (1840/600 = 3.07; sqrt = 1.75).
- source_rank: 3
- proposed_action: Add the condition: a deviance (or Pearson chi^2) well above its df indicates overdispersion only once the systematic part of the model is trusted; otherwise it signals lack of fit (a missing predictor or interaction, or a wrong link).
- applied: false
- fingerprint: 8f82a258b4c6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: model and rating-relativity interpretation vs ISLR sec.4.6.2; offset vs Rodriguez sec.4.3 and Monograph sec.2.6; V(mu) = mu, phi = 1, overdispersion sources and remedies vs Monograph sec.2.7.2 and Rodriguez c4a; tests vs Rodriguez sec.4.2.3; non-integer responses with weights vs Monograph sec.2.7.2; both examples recomputed (ln mu = -2.323, mu = 0.098; phi = 3.07, sqrt = 1.75); figure bars recomputed (0.100, 0.130, 0.196, 0.244); links resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf, sec.4.6.2 'Poisson Regression on the Bikeshare Data' (log link, multiplicative coefficients, mean = variance, overdispersion footnote; printed pp.167-170, PDF pp.177-180); Rodriguez, GLM lecture notes (Princeton), ch.4 Poisson Models for Count Data, secs.4.2.2-4.2.3 (deviance, Pearson, tests) and 4.3 (offset) (PDF pp.7-10), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodriguez, GLM lecture notes (Princeton), Models for Count Data With Overdispersion, secs.1-2 (quasi-Poisson, negative binomial) (PDF pp.1-3), sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf, sec.2.6 exposure offsets vs weights (PDF pp.28-29); sec.2.7.2 Poisson, ODP and negative binomial (PDF pp.31-32)
- note: Two minor findings opened (F-001 offset-vs-weight framing; F-002 overdispersion read without the lack-of-fit caveat). Linked by the MAS-I exam page only.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Lead now 'the most commonly used model for claim Frequency, with log exposure entered as an offset on a claim-count target or exposure as the weight on a frequency target' (Monograph sec.2.7.2, PDF p.31: 'the most commonly used distribution is the Poisson'). Bullet 2 qualified: the offset is for a claim-count target ('required because more exposure carries the expectation of more claims'); 'The more common practice models frequency (claims / exposure) with exposure as the weight and no offset; for the Poisson the two set-ups give identical predictions, relativities and standard errors'; 'classic error' deleted. Source: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 Exposure Offsets and fn.5 (PDF pp.28-29), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Bullet 3 now: a residual deviance (or Pearson chi^2) far above its df 'is first a sign of lack of fit; it can be read as overdispersion only once the systematic part of the model — its predictors and link — is trusted'. Example 'Detecting Overdispersion' answer now opens 'If the model's predictors and link are right — no missing variable or interaction — a dispersion near 3 ... overdispersion' (arithmetic recomputed: 1840/600 = 3.07, sqrt = 1.75). Sources: Rodriguez ch.4 sec.4.2.2 (deviance as a goodness-of-fit test, PDF pp.7-8), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodriguez, Models for Count Data With Overdispersion sec.1 (PDF p.2: treating a large Pearson chi^2 as over-dispersion 'requires a high degree of confidence in the systematic part of the model ... not due to specification errors'), sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read: most-common frequency model vs Monograph 2.7.2; offset (count target) vs weight (frequency target) equivalence vs Monograph 2.6 and fn.5; lack-of-fit-before-overdispersion vs Rodriguez 4.2.2 and c4a sec.1; examples recomputed (ln mu = -2.323, mu = 0.098, factors 0.100 x 1.30 x 1.51 x 0.5 = 0.098; phi 3.07, sqrt 1.75); links resolve
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; MAS-I reading), sec.4.6.2 (PDF pp.177-180), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodriguez, GLM lecture notes (Princeton), ch.4 secs.4.2.2-4.3 (PDF pp.7-10), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodriguez, GLM lecture notes, Models for Count Data With Overdispersion, secs.1-2 (PDF pp.1-3), sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 (PDF pp.28-29), sec.2.7.2 (PDF pp.31-32), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Resolve run: F-001 and F-002 (minor) resolved.

## [F-003] Deviance over degrees of freedom is near 1 only when expected counts are not small
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Overdispersion', first paragraph
- claim: For a Poisson regression that fits, the residual deviance D is approximately chi-squared with n - (p+1) degrees of freedom, so the ratio is close to 1.
- evidence: Rodríguez Ch. 4 §4.2.2 (PDF p.8) gives the chi-squared result only 'for large samples', and Ch. 3 §3.2.2 (PDF p.11), on the matching binomial deviance, says it holds as group sizes grow and that with individual data the deviance 'cannot be used as a goodness of fit test'. The rule fails for records with small expected counts. Recomputed from the Poisson probabilities, the expected deviance per record is 0.47 at a mean of 0.10, 1.01 at 0.5 and 1.05 at 5. So a correct model for single policies with a claim frequency near 0.10 has a ratio near 0.5, and overdispersion can be missed. The page gives no condition, and its own example has frequencies of 0.10 to 0.20. The example with 1,840 on 600 degrees of freedom is not affected.
- source_rank: 3
- proposed_action: State that the chi-squared approximation needs records with expected counts that are not small, such as grouped data.
- applied: false
- fingerprint: 24ec2aa8d179

## [F-004] Product of the rounded relativities is 1.955, not 1.954
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: trap 'Adding relativities instead of multiplying them'
- claim: A young urban driver's combined relativity is 1.297 × 1.507 = 1.954.
- evidence: 1.297 × 1.507 = 1.95458, which rounds to 1.955. The page's 1.954 is e^0.67 = 1.95424, from the unrounded coefficients 0.26 + 0.41. A reader who multiplies the printed factors gets a different last digit.
- source_rank: 5
- proposed_action: Write the product as e^(0.26 + 0.41) = 1.954, or give 1.955.
- applied: false
- fingerprint: 3f69af0daeaf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: model, relativities, variance function, offset, weight, deviance ratio, overdispersion and remedies compared with the sources; examples recomputed before comparing: -1.63 and 0.196; 0.100, 1.297, 1.507; -2.323 and 0.098; 3.07 and 1.75; trap 1.804; figure values 0.10, 0.130 and 0.196 and bar heights agree with the first example; expected Poisson deviance per record computed at five means; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §4.6.2 Poisson regression, eqs (4.35)-(4.37), exp(beta_j), mean-variance, no negative fitted values, printed pp.167-170 (PDF pp.177-180), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 4 'Poisson Models for Count Data', §4.2.2 deviance, PDF pp.7-8; §4.3.2 offset for group totals, PDF pp.9-10, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch. 3 'Logit Models for Binary Data', §3.2.2 when the deviance is approximately chi-squared, PDF p.11, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), addendum 'Models for Count Data With Overdispersion', §1 quasi-Poisson, standard errors times the root of phi, lack of fit first, PDF pp.1-2; §2 negative binomial, PDF p.3, sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf; Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), App. B 'Generalized Linear Model Theory', §B.3.2 deviance and scaled deviance, eqs (B.11)-(B.12), PDF p.6, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.5 variance with a weight, PDF p.26; §2.6 offsets, and the claim count and frequency set-ups giving the same results, PDF pp.27-29; §2.7.2 Poisson, overdispersed Poisson and negative binomial, PDF pp.31-32, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading), publisher eBook preview, contents, §9.2 'Poisson regression', PDF p.11, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf
- note: All formulas and examples agree with the sources, apart from one last digit. Open: one minor issue (small expected counts) and one nit (rounding). The earlier F-001 and F-002 stay fixed. Rodríguez estimates phi from Pearson's chi-squared; the example uses the deviance and says 'about'. Medium because the offset and overdispersion material rests on rank 3 sources.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the ratio is now named. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Rodríguez, Lecture Notes on GLMs, Ch. 4, deviance and n - p degrees of freedom, pp.7-8, sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf; Rodríguez, Lecture Notes on GLMs, Ch. 4 addendum (Over-Dispersed Count Data), φ > 1 is over-dispersion, p.1, sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf
- note: The claims that did not change stand on the earlier passes in this log.
