---
target: Concepts/Control Variable.md
created: 2026-10-04
---

## [F-001] A territory/class priced outside the model is listed as a control variable; the Monograph enters it as an offset
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: major
- status: open
- locus: bullet 1 (common control variables), line 18
- claim: Common control variables in ratemaking include accident year or calendar year (to absorb trend) and a territory or class variable that is priced separately outside the model.
- evidence: Monograph 5 sec.2.6 (printed p.17, PDF p.27): where 'a base loss cost that varies by region or class ... is derived outside of the GLM-based analysis', 'the GLM must be made aware of its existence so that the estimated coefficients for the other variables are optimal in its presence. GLMs provide the facility to do so through the use of an offset'; sec.9.2 (p.90, PDF p.100): for territories modelled separately, 'This is accomplished by including territory in your model as an offset'. The Monograph's 'control variable' (sec.5.1.3, p.46, PDF p.56) is the temporal variable (year) included so trend, development and rate changes 'do not influence the parameter estimates of the rating variables' — the page's first example. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; a PCPA syllabus reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Calling a separately priced territory or class a control variable inverts the control-vs-offset distinction MAS-I task C6 tests ('Understand and apply control and offset variables in GLMs', 2026 outline PDF p.5).
- source_rank: 3
- proposed_action: Delete 'and a territory or class variable that is priced separately outside the model' (the rest of the sentence is the Monograph sec.5.1.3 usage), or say such variables enter as offsets per secs.2.6 and 9.2.
- applied: false
- fingerprint: 52e1a7f09803

## [F-002] 'Control variables are still checked for significance and reasonableness' — not found in any source read
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- severity: minor
- status: open
- locus: bullet 4, line 21
- claim: Control variables are still checked for statistical significance and reasonableness in the parameter estimate table, even though they will not appear in the final rating plan
- evidence: Not located in the sources read for this page. Monograph 5 sec.5.1.3 (printed p.46, PDF p.56) describes the temporal control variable only as picking up trend, development and rate-change effects 'so that they do not influence the parameter estimates of the rating variables', adding that 'the individual effects of development, trend, etc. are usually not of interest in models built for the purpose of rating' — nothing on testing the control's own significance; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf. Neither the 2026 MAS-I outline (task C6, PDF p.5; sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf) nor Larsen (pp.1-3; Larsen, 'Generalized Linear Models', CAS Study Note (Dec 2015, rev. June 2016; MAS-I reading), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf) says anything on it.
- source_rank: 3
- proposed_action: Cite a source for the practice or delete the bullet.
- applied: false
- fingerprint: 26b8d04ba203

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: definition and year-as-control vs Monograph sec.5.1.3; F-001 re-confirmed against Monograph secs.2.6/9.2; coefficient estimated vs offset fixed at 1 vs Monograph sec.2.6; omitted-variable effect on correlated rating variables vs Monograph sec.2.9; example (calendar year as control) vs sec.5.1.3; figure read; links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; PCPA reading, rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf, sec.5.1.3 (temporal variable as a control, PDF p.56); sec.2.6 and sec.9.2 (separately priced territory/class as an offset, PDF pp.27, 100); sec.2.9 (GLM separates each variable's effect from correlated ones, PDF p.37); CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), task C6, PDF p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-001 (major) confirmed and left open. New F-002 (minor): the 'still checked for significance' bullet has no source. Linked by the MAS-I exam page only.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Bullet 1 split: the control variable is now the temporal variable (accident or calendar year) picking up trend, loss development and rate changes the target has not been adjusted for (Monograph sec.5.1.3, PDF p.56); new bullet: a territory or class priced separately outside the model is not a control variable but enters as an offset with its coefficient fixed, so the other variables are fitted in its presence (Monograph sec.2.6, PDF p.27: base loss cost by region or class 'derived outside of the GLM' -> 'GLMs provide the facility to do so through the use of an offset'; sec.9.2, PDF p.100: 'including territory in your model as an offset'). Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-002
- status: resolved
- note: Bullet 'Control variables are still checked for statistical significance and reasonableness in the parameter estimate table ...' deleted: no source read this session states it (Monograph sec.5.1.3 PDF p.56 says only that the temporal effects 'are usually not of interest' and are controlled for; its one significance remark is about testing year after the target has already been adjusted, a different claim). Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: every edit re-read: temporal control variable vs Monograph 5.1.3; separately priced territory/class as an offset vs Monograph 2.6 and 9.2; deleted bullet confirmed unsourced; estimated-vs-fixed coefficient vs Monograph 2.6; omitted-variable effect vs Monograph 2.9; example (calendar year as control) vs 5.1.3; figure labels read (no territory/class claim); links resolve
- sources_checked: Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 (PDF p.27), sec.2.9 (PDF p.37), sec.5.1.3 (PDF p.56), sec.9.2 (PDF p.100), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 6 (PDF p.5), sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Resolve run: F-001 (major) and F-002 (minor) resolved. Medium: the page rests on the rank-3 Monograph.

## [F-003] Offsets are said not to be rating variables
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: major
- status: open
- locus: section Control variables and offsets, opening sentence
- claim: A control variable and an offset both enter the linear predictor without being rating variables.
- evidence: The sources use offsets mainly for rating variables whose factors were set outside the model. Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6, printed p.17 (PDF p.27), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf: the base loss cost and the deductible are offsets, and an offset 'will be part of the rating plan the GLM is intended to produce'. NAIC, Regulatory Review of Predictive Models White Paper (adopted Dec 2020), App. C, PDF p.50, sha256:cda812a0225495507e8e496c05dd9fd4f9f1dd76feaa414b02b6dc742a41aaac — https://content.naic.org/sites/default/files/CA-WP_0.pdf: the relativities of offset variables 'are included in the model and the final rating algorithm'. The table below the sentence also says an offset is used in the rates.
- source_rank: 3
- proposed_action: Delete 'without being rating variables'.
- applied: true
- fingerprint: ec1a2265c1f7

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- resolves: F-003
- status: resolved
- note: Deleted 'without being rating variables', the clause the sources contradict. The sentence now reads 'A control variable and an offset both enter the linear predictor, but their coefficients are treated differently'. No other wording changed.

## [F-004] No source found for setting the rates at one level of a control variable
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: opening section, 'or the rates are set at one chosen level of it', and the table's last row
- claim: When the relativities are extracted, the control variable is dropped, or the rates are set at one chosen level of it.
- evidence: Dropping it is supported: NAIC, Regulatory Review of Predictive Models White Paper (adopted Dec 2020), App. C, PDF p.46, sha256:cda812a0225495507e8e496c05dd9fd4f9f1dd76feaa414b02b6dc742a41aaac — https://content.naic.org/sites/default/files/CA-WP_0.pdf says its relativities 'are not used in the final rating algorithm'. Neither that paper nor Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.5.1.3, printed p.46 (PDF p.56), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf mentions setting the rates at one chosen level. Under a log link the two choices give the same relativities for the other variables and differ only by a constant in the base rate, so the clause is unsourced rather than wrong.
- source_rank: 3
- proposed_action: Cite a source for the second option, or delete it here and in the table. The Predictor Variable page and masi-an-099 say the same thing.
- applied: false
- fingerprint: 033a182eb3fb

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full page: definition and the three conditions vs the NAIC definition and the two conditions for omitted variable bias; year as the usual control vs Monograph 5.1.3; estimated vs fixed at 1, and purpose, vs Monograph 2.6; example reasoning vs Monograph 5.1.3 and 2.9; figure viewed; links resolve
- sources_checked: NAIC, Regulatory Review of Predictive Models White Paper (adopted Dec 2020), App. C, Control Variable (PDF p.46) and Offset Variable (PDF p.50), sha256:cda812a0225495507e8e496c05dd9fd4f9f1dd76feaa414b02b6dc742a41aaac — https://content.naic.org/sites/default/files/CA-WP_0.pdf; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.2.6 (PDF p.27), sec.2.9 (PDF p.37), sec.5.1.3 (PDF p.56), sec.9.2 (PDF p.100), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), ch.10 printed p.170 (PDF p.182), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; James et al., An Introduction to Statistical Learning, 2nd ed. (2021; MAS-I reading), sec.4.3.4 printed pp.137-139 (PDF pp.147-149; confounding), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Wikipedia, Omitted-variable bias, the two conditions for the bias, sha256:d3580d28530eafe9671dc86452054afaf52dd6782d17fa40b5c534716d9a2598 — https://en.wikipedia.org/wiki/Omitted-variable_bias; CAS Exam MAS-I Content Outline 2026 (the copy published on 2026-12-29), Domain C task 6 (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: F-003 (major) corrected and resolved in this pass. F-004 (minor) open. Medium because of F-004 and because the sources for the definition are not MAS-I readings. The CAS has replaced the outline PDF since October; task C6 is the same.
