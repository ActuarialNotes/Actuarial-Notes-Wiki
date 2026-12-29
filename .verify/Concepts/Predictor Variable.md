---
target: Concepts/Predictor Variable.md
created: 2026-10-04
---

## [F-001] Calls dropping a collinear predictor 'a mistake'; ISLR gives it as a standard remedy
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: example 'How Collinearity Hides a Real Effect', answer, last sentence (line 49)
- claim: Dropping [vehicle value] on that basis is a mistake; combining the correlated variables or accepting the joint effect is the better response.
- evidence: ISLR 2nd ed. §3.3.3 'Collinearity' (printed pp.102-103, PDF pp.112-113, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf): 'When faced with the problem of collinearity, there are two simple solutions. The first is to drop one of the problematic variables from the regression. This can usually be done without much compromise to the regression fit, since the presence of collinearity implies that the information that this variable provides about the response is redundant ... The second solution is to combine the collinear variables together into a single predictor.' CAS Monograph 5 §2.9 (PDF pp.37-38, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf) also lists removing all but one of a correlated group first. The page's underlying point - a low t-statistic under collinearity is not evidence the effect is absent (ISLR p.102: collinearity reduces power) - is supported; calling the drop 'a mistake' contradicts the reading. The VIF arithmetic recomputes exactly (VIF 6.25, SE 0.10, t 3.75 -> 1.50).
- source_rank: 2
- proposed_action: Reword: the low t-statistic does not show the effect is absent; dropping one of the collinear predictors or combining them are the two standard remedies (ISLR §3.3.3). Authoring - not applied.
- applied: false
- fingerprint: ef891f4db29f

## [F-002] 'Covariate' given as a general synonym; Dobson & Barnett reserve it for quantitative predictors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: nit
- status: open
- locus: lead sentence (line 14)
- claim: A predictor variable is also called an explanatory or independent variable, a covariate, a feature, or a rating variable.
- evidence: Dobson & Barnett 4th ed. §1.2 (printed p.2, PDF p.19 of the publisher preview, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf): 'A qualitative, explanatory variable is called a factor ... A quantitative explanatory variable is sometimes called a covariate.' ISLR §2.1 (printed p.15, PDF p.26, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf) gives 'predictors, independent variables, features, or sometimes just variables', without 'covariate'. General usage often treats covariate as any predictor, so this is a notation difference with the syllabus text, not an error.
- source_rank: 2
- proposed_action: Optionally note that Dobson & Barnett use 'covariate' for a quantitative predictor and 'factor' for a qualitative one. Not applied.
- applied: false
- fingerprint: 5c8b6f8f39e8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: synonyms vs ISLR §2.1 and Dobson §1.2 (F-002 nit on 'covariate'); 'holding the other predictors fixed' vs ISLR p.72; k-1 indicators vs ISLR p.86; offset coefficient fixed at 1 vs Monograph 5 §2.6; control variable vs Monograph 5 §5.1; VIF = 1/(1 - R_j^2) vs ISLR p.102; 'independent is misleading' vs Dobson p.2; training vs test error vs ISLR §6.1; both examples recomputed (11 territory indicators; VIF 6.25, SE 0.10, t 3.75 -> 1.50) and the collinearity advice checked against ISLR §3.3.3 (F-001); links resolve; no figure
- sources_checked: James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §2.1 (printed p.15, PDF p.26); §3.2 (printed p.72, PDF p.82); §3.3.1 (printed pp.83-87); §3.3.3 collinearity/VIF (printed pp.99-103, PDF pp.109-113); §6.1 (printed pp.227-235), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.2 Scope (printed p.2, PDF p.19), sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C tasks 5-6, PDF p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.6 offsets PDF pp.27-28; §2.9 multicollinearity/VIF PDF pp.37-38; §5.1 control variable PDF p.56, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: Verified, medium: control-variable and offset claims rest on CAS Monograph 5 (rank 3); one minor (F-001) and one nit (F-002) open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Example 'How Collinearity Hides a Real Effect', last sentence: 'Dropping it on that basis is a mistake; combining the correlated variables or accepting the joint effect is the better response' replaced by: the low t-statistic does not show that the effect is absent; the two standard remedies are to drop one of the collinear predictors, usually at little cost to the fit since the information it carries is largely redundant, or to combine them into a single predictor. Source: ISLR 2nd ed. §3.3.3 'Collinearity', printed pp.101-103 (PDF pp.111-113): collinearity reduces the power of the test ('we may fail to reject H0: beta_j = 0'); 'there are two simple solutions. The first is to drop one of the problematic variables ... This can usually be done without much compromise to the regression fit, since ... the information that this variable provides about the response is redundant ... The second solution is to combine the collinear variables together into a single predictor', sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf. VIF arithmetic recomputed: 1/(1 - 0.84) = 6.25, SE 0.04 x 2.5 = 0.10, t 3.75 -> 1.50.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Lead now notes that usage of 'covariate' varies: Dobson & Barnett reserve it for a quantitative explanatory variable and call a qualitative one a factor; the general synonym list is kept. Source: Dobson & Barnett 4th ed. §1.2, printed p.2 (PDF p.19 of the publisher preview: 'A qualitative, explanatory variable is called a factor ... A quantitative explanatory variable is sometimes called a covariate'), sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: both edits re-read against their sources; VIF = 1/(1 - R_j^2) vs ISLR p.102; collinearity lowers t / power vs ISLR p.101; remedies vs ISLR pp.102-103; k-1 indicators vs ISLR p.86; offset with coefficient fixed at 1 on the link scale vs Monograph 5 §2.6; control variable (temporal effect controlled, not of interest for rating) vs Monograph 5 PDF p.56; control and offset variables vs MAS-I Task C6; training error falls as predictors are added vs ISLR §6.1.1-6.1.3; both examples recomputed (11 territory indicators; VIF 6.25, SE 0.10, t 3.75 -> 1.50); links resolve; no figure
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018) — publisher eBook preview, §1.2 Scope, printed pp.2-3 (PDF pp.19-20), sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.3.1 printed p.86 (PDF p.96); §3.3.3 Collinearity printed pp.101-103 (PDF pp.111-113); §6.1.1-6.1.3 printed pp.227-234 (PDF pp.235-242), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.6 Offsets PDF pp.27-28; §5 control variables PDF p.56; §1.2 log-link relativities PDF p.21, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C description and tasks 1-9, PDF p.5; reading list PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Resolve run: F-001 and F-002 closed. Medium: the control-variable and offset claims rest on CAS Monograph 5 (rank 3), and the examples are the vault's own.

## [C-003] Locator correction for the CAS Monograph 5 source in this run's pass
- entry_type: correction
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- note: This run's pass cites CAS Monograph 5 '§1.2 log-link relativities PDF p.21'. The section number is wrong: PDF p.21 is in §2.4.1 'Treatment of Continuous Variables' (log-link relativity as an exponent of the coefficient), and the base-level / indicator-column treatment of a categorical variable that the check relied on is §2.4.2 'Treatment of Categorical Variables', PDF pp.22-23 (re-read this session; sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf). The verdict is unchanged.

## [F-003] Multicollinearity is described only as highly correlated predictors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: section 'Correlated predictors', first sentence
- claim: When predictors are highly correlated, which is multicollinearity, the variance of their coefficient estimates is inflated.
- evidence: ISLR §3.3.3 printed p.102 (PDF p.112): collinearity can exist 'between three or more variables even if no pair of variables has a particularly high correlation. We call this situation multicollinearity.' CAS Monograph 5 §2.9 (PDF p.38) draws the same line and says a correlation matrix does not show it. A reader of this sentence could check pairs of predictors and stop. The VIF formula that follows does handle the general case.
- source_rank: 2
- proposed_action: Describe it as a strong linear relationship among the predictors, as the Multicollinearity page does.
- applied: false
- fingerprint: 6c960e58d1b1

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: names, linear predictor, transformed predictors, k - 1 coefficients, the word 'independent', rating, control and offset variables, VIF and its thresholds compared with the sources; examples recomputed before comparing: ln 200 = 5.2983, -2.4105, 0.0898; VIF 6.25, SE 0.10, t = 1.50 and 3.75; roles in the frequency file checked against Monograph 5; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading), publisher eBook preview, §1.2 Scope: response, explanatory, predictor and independent variables, 'covariate', PDF pp.19-20, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), eq. (3.19) and reading a coefficient printed p.72 (PDF p.82); §3.3.1 one fewer dummy variable than levels printed p.86 (PDF p.96); §3.3.3 collinearity and VIF printed pp.101-103 (PDF pp.111-113); 'covariates' for predictors printed pp.155 and 167 (PDF pp.165, 177), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.4.1 one coefficient for a continuous variable, logged predictors, PDF pp.20-21; §2.4.2 indicator columns PDF pp.22-23; §2.6 offsets PDF pp.27-29; §2.9 correlation and VIF PDF pp.37-38; §5.1 temporal control variable PDF p.56, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026, Domain C tasks 5-6, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: All formulas and examples agree with the sources. One nit open. The page no longer carries the F-002 note on 'covariate'; ISLR itself uses 'covariates' for predictors in general, so listing it as a synonym is supported. Medium because control variables and offsets rest on Monograph 5 (rank 3), which supports estimating a time effect to control for it but does not itself say to drop it or set it at one level when rates are built.
