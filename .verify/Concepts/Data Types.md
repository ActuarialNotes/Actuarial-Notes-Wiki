---
target: Concepts/Data Types.md
created: 2026-10-04
---

## [F-001] Page nests ordinal under categorical; the MAS-I outline lists categorical and ordinal as separate types
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- severity: nit
- status: open
- locus: opening definition and the Numeric/Categorical formula block
- claim: Categorical: nominal, ordinal, binary — ordinal is presented as a kind of categorical variable.
- evidence: CAS Exam MAS-I Content Outline 2026, Section C task 5 (p.5): 'Distinguish among categorical, ordinal, and continuous predictors and their interactions' — the outline uses 'categorical' for unordered levels and names 'ordinal' as a third type (sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf). The page's nesting is the usual statistical taxonomy and is not wrong: Siegrist, Random, Ch.6 §1 treats nominal and ordinal as levels of measurement of qualitative/discrete variables (sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html), and pandas' categorical type 'might have an order' (User Guide 'Categorical data', sha256:f2643db9e1c77824c0a0fad64f881fd62095d7bd9ae0acc3218bc37dcef97bbd). Flagged as a usage difference for MAS-I readers, not reconciled.
- source_rank: 1
- proposed_action: Add one line noting that the MAS-I outline's 'categorical, ordinal, and continuous' uses categorical to mean unordered (nominal) levels.
- applied: false
- fingerprint: 14a97ca93926

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: numeric/categorical split = ISLR §2.1.5 (quantitative vs qualitative a.k.a. categorical); continuous (values in an interval) vs discrete = Siegrist §6.1; nominal (names; few operations make sense 'even if numbers are used for the encoding') and ordinal (only order meaningful; differences not meaningful) = Siegrist §6.1; storage type is not statistical type and must be declared = ISLR §2.3.5 (numeric cylinders treated as quantitative; as.factor converts) and pandas 'category' dtype corresponding to R's factor; k - 1 indicator columns = ISLR §3.3.1; response type -> model (counts -> Poisson, binary -> logistic, zero mass plus continuous -> Tweedie) = Larsen p.2 and ISLR §2.1.5; examples worked first: 26 vehicle ages 0-25; e^(0.05 x 7) = e^0.35 = 1.4191 (stated 1.419), e^0.05 = 1.0513 (stated 1.051), 8 territories -> 7 coefficients — all match; links resolve (no figure on page); scope = MAS-I outline tasks C5 and C9.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction' (type and level of measurement: continuous/discrete, nominal, ordinal), sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §2.1.5 quantitative vs qualitative (categorical) variables, printed p.28 (PDF p.39); §2.3.5 cylinders stored numeric treated as quantitative until as.factor(), printed p.50 (PDF p.61); §3.3.1 qualitative predictors, 'one fewer dummy variable than the number of levels', printed p.86 (PDF p.96), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; pandas 3.0.6 User Guide, 'Categorical data' (category dtype; comparison with R's factor), sha256:f2643db9e1c77824c0a0fad64f881fd62095d7bd9ae0acc3218bc37dcef97bbd — https://pandas.pydata.org/docs/user_guide/categorical.html; Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016), pp.1-2 ('QQ and Box Plots…', 'Tweedie Distributions'), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C Extended Linear Models, tasks 5 and 9, p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf
- note: Linked by MAS-I ('data types', task C9) and DISC-DA ('Data Classifications'); DISC-DA's course text is not public and was not checked. One nit open (outline usage of 'categorical' vs 'ordinal'). Medium: ISLR (rank 2) confirms the quantitative/qualitative split and coding; the nominal/ordinal/discrete detail rests on Siegrist and pandas (rank 3).

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- resolves: F-001
- status: resolved
- note: Added a bullet after Nominal/Ordinal/Binary: 'The MAS-I outline counts differently. Its task C5 asks candidates to distinguish categorical, ordinal, and continuous predictors — three kinds, so there categorical means unordered (nominal) levels. This page uses the wider sense, in which nominal and ordinal are both levels of measurement of a qualitative (categorical) variable.' Support: outline 2026 task C5 wording re-read (PDF p.5); Siegrist Ch.6 §1 'Levels of Measurement' (qualitative variables nominal; ordinal = only order meaningful); ISLR §2.1.5 PDF p.39 (qualitative, 'also known as categorical'). Taxonomy left as it was; convention flagged, not reconciled.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T21:11Z/3707
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: New bullet re-read against the outline task C5 (PDF p.5), Siegrist §6.1 levels of measurement and ISLR §2.1.5 (PDF p.39). Rest of page unchanged since C-001; examples re-run: e^(0.05*7) = e^0.35 = 1.4191 (1.419), e^0.05 = 1.0513 (1.051), 8 territories -> 7 coefficients, veh_age 0-25 -> 26 values. Links resolve (no figure). F-001 closed; no open findings.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C task 5 'Distinguish among categorical, ordinal, and continuous predictors and their interactions…', PDF p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §2.1.5 'Regression Versus Classification Problems' (quantitative vs qualitative, also known as categorical), printed p.28 (PDF p.39), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction' (levels of measurement: qualitative variables are nominal; ordinal = only order meaningful; continuous vs discrete), sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html
- note: Medium: nominal/ordinal/discrete detail rests on Siegrist (rank 3); ISLR (rank 2) and the outline confirm the quantitative/qualitative split and the outline's three-way usage.

## [C-003] Delta re-check after the DISC-DA tip and traps
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv01
- date: 2026-10-10
- status_set: verified
- confidence: medium
- checks_run: Delta check: git diff 6669d816 (last pass C-002, 2026-10-05) -> HEAD adds only a 'How it appears on the exam' tip and three 'Exam traps'. Tip: DISC-DA topic 1 'Planning an Insurer Data Modeling Project' contains 1.d 'Data Classifications', and the course has 'Working with Structured Data' / 'Working with Unstructured Data' (4.a-b) and 'Insurer Operational Data' / 'External Data Sources' (2.a, 2.c) = DISC DA syllabus PDF pp.2-3; MAS-I distinguishes categorical, ordinal and continuous predictors = outline task C5 (PDF p.5). Traps: codes are labels (nominal: few operations make sense even if numbers are used) = Siegrist §6.1; ordinal = only order meaningful, differences not = Siegrist §6.1; count vs continuous: bar chart for a variable taking a small set of values, histogram for continuous = r4ds §1.4.1-1.4.2, count model for counts = Larsen pp.1-2 and the page's already-verified response-type bullet. Re-fetched every prior source: ISLR, MAS-I outline, Siegrist, pandas and Larsen hashes unchanged. Links resolve. Rest of page unchanged since C-002.
- sources_checked: The Institutes, CAS DISC DA – Introduction to Data and Analytics Course Syllabus (© 2023), Course Syllabus, PDF pp.2-3 (topics 1-10 and their lettered sections), sha256:d4d823238bd55da3339a9a1ad682029c9a7aa9d4bcb0c18b319d499a00f6ba16 — https://www.casact.org/sites/default/files/2022-12/DISC_DA.pdf; CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C tasks 5 and 9, PDF p.5, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), §2.1.5 quantitative vs qualitative (categorical), PDF p.39; §3.3.1 one fewer dummy variable than levels, PDF p.96, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction', Levels of Measurement (nominal; ordinal: only order meaningful, differences not; continuous vs discrete), sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; pandas 3.0.6 documentation, User Guide 'Categorical data' (category dtype; R's factor), sha256:f2643db9e1c77824c0a0fad64f881fd62095d7bd9ae0acc3218bc37dcef97bbd — https://pandas.pydata.org/docs/user_guide/categorical.html; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.1 'Data visualization', §1.4.1 categorical variable -> bar chart (small set of values); §1.4.2 numerical variable, continuous -> histogram, sha256:871721caf69ea711517d9a4f0f627806da4200f6f7fd0068aa89530943339ad4 — https://r4ds.hadley.nz/data-visualize.html
- note: The tip's description of question shapes is study guidance; the only public statement of DISC-DA question form is CAS's 'application-based multiple-choice', so that part is not a checked claim. Medium, as before: nominal/ordinal detail rests on Siegrist and pandas (rank 3).

## [F-002] Discrete variables are defined as integer-valued only
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: nit
- status: open
- locus: opening list, 'discrete' bullet
- claim: A discrete variable takes integer values, such as the number of claims on a policy.
- evidence: A discrete variable need not take integer values. Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction', 'Type': 'a discrete variable is one whose set of possible values forms a discrete set', sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html. A no-claims discount of 0%, 12.5% or 25% is discrete and not an integer. The page's example, a claim count, is correct.
- source_rank: 3
- proposed_action: Define a discrete variable as one whose possible values are separate, such as a count.
- applied: false
- fingerprint: b0281f072c26

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass. Every type in the opening list vs Dobson §1.2 and Siegrist; MAS-I usage of 'categorical' vs outline task C5; k - 1 indicators and collinearity with the intercept vs ISLR §3.3.1 and Monograph 5 §2.9; thin levels and credibility vs Monograph 5; response distributions vs Monograph 5 §2.7 and ISLR §2.1.5; plot table vs R for Data Science; factor and category vs pandas. Example recomputed first: e^0.05 = 1.0513, e^0.35 = 1.4191, 7 coefficients for 8 levels. Six columns classified independently, same result. Links and the Model Structure section link resolve.
- sources_checked: CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Section C tasks 5 and 9, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf; Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018; MAS-I reading), publisher eBook preview, §1.2 Scope, printed p.2 (PDF p.19): nominal, ordinal and continuous scales; binary as a two-category nominal; factor and levels, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf; James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021; MAS-I reading), §2.1.5 quantitative and qualitative (categorical), printed p.28 (PDF p.39); §3.3.1 one fewer dummy variable than levels, printed pp.83-86 (PDF pp.93-96); §3.3.2 linearity assumption, printed p.87 (PDF p.97), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (Random Services), Ch.6 §1 'Introduction', type and level of measurement (continuous, discrete, nominal, ordinal; numbers used as codes; age as continuous), sha256:0af72fbf0202413525cae99e696cfa70014a803d6c5ac7a7dcafd1577742414f — https://www.randomservices.org/random/sample/Introduction.html; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), §2.4.2 sparse levels have wide standard errors, printed p.15 (PDF p.25); §2.7.1-2.7.2 gamma for severity, Poisson for counts, printed pp.19-21 (PDF pp.29-31); §2.9 aliasing, printed p.28 (PDF p.38); §2.10 credibility for thin levels, printed pp.28-29 (PDF pp.38-39), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; pandas documentation, User Guide 'Categorical data' (category dtype; R's factor), sha256:3bbe3cb7505182eb258923b756f5a2a5f8dd49048b4eb90c71ce4a0bccc345d9 — https://pandas.pydata.org/docs/user_guide/categorical.html; Wickham, Çetinkaya-Rundel & Grolemund, R for Data Science (2e), Ch.1 'Data visualization': bar chart, histogram, side-by-side box plots, scatterplot by variable type, sha256:5e0e0d704ee0c11853e2d6677d70783a5a0056a61e4f0af47c935fd84709e854 — https://r4ds.hadley.nz/data-visualize.html
- note: Dobson & Barnett, a MAS-I reading, now supports the nominal, ordinal and continuous split directly. Medium: the discrete type, plots and software rest on rank-3 sources. Plotting the logarithm of a right-skewed variable is common practice and was not found in a source read here. One nit open.
