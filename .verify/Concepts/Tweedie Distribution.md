---
target: Concepts/Tweedie Distribution.md
created: 2026-10-04
---

## [F-001] Tweedie said to force frequency and severity to share the same relativities; the Monograph says they move in the same direction
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: bullet 2 (one-step pure premium), line 29
- claim: Fitted with a log link, it models pure premium in one step ... — convenient, but it forces frequency and severity to share the same relativities.
- evidence: Monograph 5 sec.2.7.3 (printed pp.24-25, PDF pp.34-35): with mu varying by record and phi, p constant, 'a Tweedie GLM contains the implicit assumption that frequency and severity "move in the same direction"'; sec.5.1.1 (p.44, PDF p.54) repeats it. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. It does not say the relativities are equal, and from the Monograph's own eqs 7-9 (mu = lambda*alpha*theta, p = (alpha+2)/(alpha+1), phi = lambda^(1-p)(alpha*theta)^(2-p)/(2-p)) they are not: solving with phi and p fixed gives lambda proportional to mu^(2-p) and alpha*theta to mu^(p-1), so a pure-premium relativity r splits into r^(2-p) on frequency and r^(p-1) on severity — equal only at p = 1.5. Recomputed for the page's own example (p = 1.6, relativity e^0.22 = 1.246): frequency 1.092, severity 1.141.
- source_rank: 3
- proposed_action: Replace 'share the same relativities' with the Monograph's 'move in the same direction' (a predictor that raises pure premium raises both components).
- applied: false
- fingerprint: a51c07401de5

## [F-002] How p is chosen and its typical range contradict Larsen and the Monograph
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: bullet 3 (power parameter), line 30
- claim: p is usually estimated by profile likelihood over a grid (typically 1.4-1.7 for personal lines) rather than fitted alongside beta.
- evidence: Larsen (MAS-I reading) p.2: 'In some software packages, one can specify the Tweedie distribution, which will in turn cause the software package to find the best value for the power, p, parameter when solving for the parameters (betas)', sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf. Monograph 5 sec.2.7.3 (pp.24-25, PDF pp.34-35) lists three ways: software estimating p 'as part of the model-fitting process'; testing candidate values against log-likelihood or cross-validation; or judgmental selection ('common choices being 1.6, 1.67 or 1.7'); and 'Values of p used in insurance modeling typically range between 1.5 and 1.8'. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Neither source says grid profiling is the usual method, and the 1.4-1.7 'personal lines' range is in neither.
- source_rank: 2
- proposed_action: Transcribe the Monograph: p may be estimated by the software with the betas, chosen from candidate values by log-likelihood or cross-validation, or selected judgmentally (1.6, 1.67, 1.7); typical insurance range 1.5-1.8.
- applied: false
- fingerprint: e9eb046e3d8c

## [F-003] Tweedie deviance said to have no closed form
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: minor
- status: open
- locus: bullet 4 (dispersion and deviance), line 31
- claim: The Dispersion Parameter phi is estimated from the data, and the Deviance has no simple closed form — the density itself requires an infinite series, so model comparison leans on AIC and holdout error.
- evidence: scikit-learn 1.9.1 User Guide sec.3.4.6.9 'Mean Poisson, Gamma, and Tweedie deviances' gives the Tweedie deviance in closed form for general p: 2( max(y,0)^(2-p)/((1-p)(2-p)) - y*yhat^(1-p)/(1-p) + yhat^(2-p)/(2-p) ), sha256:7e740e140ba75771bb1c7de132babfd958c277b5529d187e7ba744e69729120c — https://scikit-learn.org/stable/modules/model_evaluation.html. Recomputed (rank 5): the closed form equals the definition 2*integral_mu^y (y-t)/t^p dt (1.4100036 both ways at y=3, mu=1.2, p=1.6). It is the density's normalising term that needs a series — and that is what AIC (a log-likelihood) needs, so the 'so model comparison leans on AIC' inference runs backwards. Monograph 5 sec.2.7.3 (p.25) chooses p by log-likelihood or cross-validation; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.
- source_rank: 3
- proposed_action: Delete 'the Deviance has no simple closed form — ' and the 'so model comparison leans on AIC' inference, or state that the unit deviance is closed form while the density needs a series.
- applied: false
- fingerprint: 51ac14517671

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: power-variance definition, table rows and compound Poisson-gamma structure vs Larsen p.2 and Monograph sec.2.7.3; point mass at zero vs Monograph; freq/sev vs pure-premium trade-offs vs Monograph sec.5.1.1; F-001 re-derived from Monograph eqs 7-9 (frequency ~ mu^(2-p), severity ~ mu^(p-1)); F-003 closed form re-run (1.4100036 both ways at y=3, mu=1.2, p=1.6); examples recomputed (e^5.52 = 249.6, e^5.30 = 200.3, e^0.22 = 1.246); figure read; links resolve
- sources_checked: Larsen, 'Generalized Linear Models', CAS Study Note (Dec 2015, rev. June 2016; MAS-I reading), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf, p.2 'Tweedie Distributions' (Var = a E(Y)^p; p = 0, 1, (1,2), 2, 3; compound Poisson-gamma; software estimating p); Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf, sec.2.7.3 (Tweedie, eqs 5-9, point mass at zero, p range, PDF pp.32-35); sec.5.1.1 (frequency/severity vs pure premium, PDF pp.53-54); scikit-learn User Guide, sec.3.4 'Mean Poisson, Gamma, and Tweedie deviances' (closed-form Tweedie deviance), sha256:7e740e140ba75771bb1c7de132babfd958c277b5529d187e7ba744e69729120c — https://scikit-learn.org/stable/modules/model_evaluation.html
- note: F-001 (major), F-002 and F-003 (minor) confirmed and left open. No new findings. Exam pages linking it: MAS-I, PCPA.

## [F-004] lambda in P(Y=0) = e^-lambda never defined
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- severity: nit
- status: open
- locus: formula block line 2 and bullet 1
- claim: N ~ Poisson (no parameter named), then P(Y = 0) = e^{-lambda} and, in the second example, e^{-lambda}
- evidence: The page's lambda is the Poisson parameter of the claim count N; Monograph 5 sec.2.7.3 (eqs.7-9, PDF pp.33-34) writes the Tweedie as Poisson(lambda) counts of gamma(alpha, theta) amounts, Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.3 (PDF pp.34-35), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.
- source_rank: 3
- proposed_action: Write N ~ Poisson(lambda) in the formula block.
- applied: true
- fingerprint: 24fe99c2a7fc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Bullet 2: 'it forces frequency and severity to share the same relativities' replaced by 'with phi and p constant across records it implicitly assumes frequency and severity move in the same direction: a predictor that raises pure premium raises both components'. Source: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.3 (PDF pp.34-35), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf ('a Tweedie GLM contains the implicit assumption that frequency and severity "move in the same direction" ... that increase is made up of an increase in both its frequency and severity components'). Check (rank 5): at p = 1.6 a pure-premium relativity e^0.22 = 1.246 splits into 1.246^0.4 = 1.092 on frequency and 1.246^0.6 = 1.141 on severity — same direction, not the same relativity.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Bullet 3 transcribes the Monograph: p held constant; estimated by the software with beta, chosen from candidate values by log-likelihood or cross-validation, or selected judgmentally (1.6, 1.67 or 1.7); insurance values typically 1.5 to 1.8. 'Profile likelihood over a grid' as the usual method and the 1.4-1.7 range deleted. Sources: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.3 (PDF pp.34-35), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Larsen p.2 (software finds the best p when solving for the betas), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-003
- status: resolved
- note: Bullet 4: 'the Deviance has no simple closed form — the density itself requires an infinite series, so model comparison leans on AIC and holdout error' replaced by the closed-form unit deviance d(y,mu) = 2[y^(2-p)/((1-p)(2-p)) - y mu^(1-p)/(1-p) + mu^(2-p)/(2-p)]; the unsourced density/AIC inference deleted. Source: scikit-learn User Guide sec.3.4.6.9 'Mean Poisson, Gamma, and Tweedie deviances' (re-fetched this session, same hash), sha256:7e740e140ba75771bb1c7de132babfd958c277b5529d187e7ba744e69729120c — https://scikit-learn.org/stable/modules/model_evaluation.html. Recomputed: closed form = 2 integral_mu^y (y-t)/t^p dt = 1.4100036 at y = 3, mu = 1.2, p = 1.6; at y = 0 the closed form reduces to 2 mu^(2-p)/(2-p).

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-004
- status: resolved
- note: Formula block now N ~ Poisson(lambda). Source: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.3 (PDF pp.34-35), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read against its source: same-direction assumption vs Monograph 2.7.3 (split re-derived: freq 1.092, sev 1.141 at p = 1.6); p determination and 1.5-1.8 range vs Monograph 2.7.3 and Larsen p.2; closed-form unit deviance vs scikit-learn and numerical integration (1.4100036); lambda now defined; power-variance table vs Larsen p.2; examples recomputed (e^5.52 = 249.6, e^5.30 = 200.3, e^0.22 = 1.246); links resolve
- sources_checked: Larsen, 'Generalized Linear Models', CAS Study Note (Dec 2015, rev. June 2016; MAS-I reading), p.2 'Tweedie Distributions', sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.3 (eqs.7-9, point mass at 0, p range and choice, PDF pp.33-35), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; scikit-learn User Guide sec.3.4.6.9 'Mean Poisson, Gamma, and Tweedie deviances' (closed-form Tweedie deviance), sha256:7e740e140ba75771bb1c7de132babfd958c277b5529d187e7ba744e69729120c — https://scikit-learn.org/stable/modules/model_evaluation.html
- note: Resolve run: F-001 (major), F-002, F-003 (minor) and F-004 (nit, applied) resolved. Medium: the insurance-practice claims rest on the rank-3 Monograph.

## [F-005] Poisson row needs a dispersion parameter of 1
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: Definition bullet on the dispersion parameter, and table row p = 1
- claim: $\phi$ is the dispersion parameter, a free parameter estimated from the data; $p = 1$ gives the Poisson distribution.
- evidence: Monograph 5 sec.2.7.2 (printed p.21, PDF p.31): for a true Poisson distribution phi = 1, and the version that lets phi take any positive value is the overdispersed Poisson. With phi free, the p = 1 row is the overdispersed Poisson, not the Poisson the table names. Larsen p.2 and Monograph sec.2.7.3 also list p = 1 as Poisson without the condition, so this is a missing qualifier rather than a wrong row. sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- source_rank: 3
- proposed_action: Add to the Poisson row or the bullet that the Poisson distribution has phi = 1.
- applied: false
- fingerprint: afd7b6570d77

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Variance, range of p, all five table rows, compound Poisson-gamma structure, zero probability, choice of p and the deductible warning against Larsen and Monograph 5. Same-direction claim recomputed from eqs.7-9. Examples recomputed: 0.905 and 200; 5.52, 249.6, 200.3, 1.246. Figure read: spike at zero and a right-skewed positive part. Links resolve.
- sources_checked: Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016; MAS-I reading), p.2 'Tweedie Distributions' (power variance, the five cases, zeros with continuous positive values, software estimating p), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.7.1 gamma and inverse Gaussian (PDF pp.29-30), sec.2.7.2 Poisson dispersion (PDF p.31), sec.2.7.3 Tweedie (range of p, eqs.7-9, point mass at 0, same-direction assumption, choice of p; PDF pp.32-35), sec.5.1.1 frequency/severity versus pure premium (PDF pp.53-54), sec.9.1 footnote 19 (a higher deductible usually raises severity; PDF p.99), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf
- note: One nit left open. Medium: the family and its cases are in Larsen (rank 2); the regression section and the warning rest on the rank-3 Monograph. The scikit-learn citation is dropped because the page no longer gives the deviance formula.
