---
target: Concepts/Gambler's Ruin Problem.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: formula for p != 1/2 and p = 1/2, recursion and difference form, three-class structure, N -> infinity limit and the direction of its inequality (p > 1/2 favoured / p <= 1/2 certain ruin) diffed against Ross Eq. 4.14 and the limit on p.219; duration formula diffed against Siegrist Timid Play and confirmed numerically (row sum of (I - P_T)^-1 for p = 0.6, N = 10, i = 3 = 20.806; p = 1/2, N = 10, i = 3 gives 21 = 3 x 7); Example 1 stem diffed against F2019 Q10 page image, recomputed exactly 1/244 = 0.0041 both ways = CAS key A; Example 2 stem diffed against F2018 Q10 page image, 1 - 24/50 = 0.52 = CAS key B; Example 3 recomputed exactly: (2/3)^3 = 8/27 = 0.2963, P_3 = 41553/58025 = 0.7161, duration 48291/2321 = 20.806, 1 - P_3 = 0.2839; KaTeX render via the app pipeline: 63 spans, 0 errors; all 3 wiki-links resolve
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, printed pp.185-280, PDF p.n = printed p.184+n), §4.5.1 The Gambler's Ruin Problem pp.217-219 (PDF pp.33-35): chain with P00 = PNN = 1, three classes {0}, {1..N-1}, {N}, P_i = pP_{i+1} + qP_{i-1}, P_{i+1} - P_i = (q/p)(P_i - P_{i-1}), Eq. (4.14) P_i = (1-(q/p)^i)/(1-(q/p)^N) for p != 1/2 and i/N for p = 1/2, N -> infinity limit 1-(q/p)^i if p > 1/2 and 0 if p <= 1/2, Example 4.24 two players (i = 5, N = 15, p = 0.6); §4.6 Examples 4.26-4.27 pp.231-232, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Siegrist, Random (randomservices.org), Ch 12 §10 'Timid Play': f(x) = ((q/p)^x - 1)/((q/p)^a - 1) for p != 1/2 and x/a for p = 1/2; expected number of trials g(x) = x/(q-p) - (a/(q-p)) f(x) for p != 1/2 and x(a-x) for p = 1/2, sha256:e0ac4e5bbd2287e7322092c87063ddb9afdea4bbeacf83ab9597df579d86459b — https://www.randomservices.org/random/games/Timid.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., CHANCE Project GNU FDL version dated 4 July 2006), §11.2 Absorbing Markov Chains, Theorem 11.5 (t = Nc, row sums of the fundamental matrix give time to absorption) p.419 (PDF p.427), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; CAS Exam MAS-I Fall 2019, Q10 — official exam paper (scan), PDF p.14; Final Answer Key PDF p.50 (Q10 = A), sha256:32e26dbc1bd463e053ea0f9116473551be6d1b2f35b6d3670a716ecb86a141bd — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-19.pdf; CAS Exam MAS-I Fall 2018, Q10 — official exam paper (scan), PDF p.14; Final Answer Key PDF p.50 (Q10 = B), sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf
- note: Verified, medium: every claim checked, both CAS examples match their page images and CAS final keys, all numbers recomputed independently. Medium because the Ross text read is an earlier edition than the 12th ed. on the outline and the expected-duration formula is confirmed at rank 3 (Siegrist) only. No findings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: Full pass on the rewritten page. Both cases of the formula, the two-player substitution and the limits read against Ross Eq. (4.14) and Siegrist. Examples recomputed by solving the linear system P_i = pP_{i+1} + qP_{i-1}, without the closed form: 0.6398 for p = 0.6, i = 2, N = 5; ruin 0.6 for a fair game from 12 with target 30; 0.5278 for p = 0.45, i = 4, N = 6; ruin 0.2963 for p = 0.6 from 3 with a target of 300 standing in for no target, equal to (2/3)^3. Method checked on two CAS questions read from the page images: Fall 2018 Q10 gives 1 - 24/50 = 0.52 (key B) and Fall 2019 Q10 gives 0.0041 (key A). Links checked.
- sources_checked: Ross, Introduction to Probability Models, Ch. 4 'Markov Chains' (course-hosted copy on the NTNU TMA4265 page; an earlier edition than the 2026 MAS-I outline lists), Ex. 4.6 p.187 (absorbing states 0 and N); §4.5.1 pp.217-219: transient states 1 to N-1, Eq. (4.14) for p != 1/2 and p = 1/2, limits as N goes to infinity, Ex. 4.24 two players; Ex. 4.27 p.232, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Siegrist, Random (randomservices.org), Ch. 12 §10 'Timid Play' (probability of reaching the target for p != 1/2 and p = 1/2; play starts over from the current fortune), sha256:e0ac4e5bbd2287e7322092c87063ddb9afdea4bbeacf83ab9597df579d86459b — https://www.randomservices.org/random/games/Timid.html; CAS Exam MAS-I Fall 2019, Q10, official exam paper (scan), PDF p.14; Final Answer Key PDF p.50 (Q10 = A), sha256:32e26dbc1bd463e053ea0f9116473551be6d1b2f35b6d3670a716ecb86a141bd — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-19.pdf; CAS Exam MAS-I Fall 2018, Q10, official exam paper (scan), PDF p.14; Final Answer Key PDF p.50 (Q10 = B), sha256:47ced888a314db1a5e29e28c0a52f989966b21a079b1c08634b73dc90e844296 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exammasi_fmasi-18.pdf
- note: No issues found. Confidence medium: the only copy of the syllabus text reachable is a course-hosted chapter from an earlier edition; the other references rank below it.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: each formula now carries its condition on p; both were recomputed by iterating the chain for i=3, N=8. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Siegrist, Random, games/Timid, ruin probabilities for p ≠ 1/2 and p = 1/2, sha256:e0ac4e5bbd2287e7322092c87063ddb9afdea4bbeacf83ab9597df579d86459b — https://www.randomservices.org/random/games/Timid.html
- note: The claims that did not change stand on the earlier passes in this log.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Whole page. Both cases of the formula, the meaning of P_i now printed in the box, the absorbing and transient states, the two-player substitution and the limit against Ross; the formula also against Siegrist. Examples recomputed by iterating P_i = pP_(i+1) + qP_(i-1), without the closed form: 0.6398, ruin 0.6, 0.5278 and ruin 0.2963.
- sources_checked: Ross, Introduction to Probability Models, §4.5.1 pp.217-219 (PDF pp.33-35), Eq. (4.14), limits as N grows, Ex. 4.24 two players, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Timid Play, probability of reaching the target for p ≠ 1/2 and p = 1/2, sha256:e0ac4e5bbd2287e7322092c87063ddb9afdea4bbeacf83ab9597df579d86459b — https://www.randomservices.org/random/games/Timid.html
- note: No issues found. The box now says that P_i is the probability of reaching N before 0, as Ross defines it. Ross is a course-hosted chapter from an earlier edition than the one on the outline.
