---
target: Concepts/Mean Time Spent in Transient States.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: s_ij recursion, matrix form, S = (I - P_T)^-1, f_ij formula and the A-absorbing device diffed against Ross §4.6; Neumann series, 'fundamental matrix' naming, row sum = time to absorption and absorption probabilities = S times the one-step transitions into r diffed against G&S Thm 11.4 / Def 11.3 / Thm 11.5 / Thm 11.6; Example 1 recomputed (det 0.10, S = [[3,1],[2,4]], 4 months, f_OL = 1/4; brute-force hitting probability of L from O = 0.25); Example 2 recomputed exactly with fractions: S = (1/13)[[19,15,9],[10,25,15],[4,10,19]], s_21 = 0.769, s_22 = 1.923, s_23 = 1.154, s_11 = 1.462, row sum 50/13 = 3.846, f_21 = 10/19 = 0.526 = gambler's-ruin ruin probability for i = 1, N = 3, p = 0.6; every intermediate line of both answers re-run; KaTeX render via the app pipeline: 72 spans, 0 errors; all 4 wiki-links resolve
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, printed pp.185-280, PDF p.n = printed p.184+n), §4.6 Mean Time Spent in Transient States pp.230-232 (PDF pp.46-48): P_T with row sums < 1, s_ij and Eq. (4.18) s_ij = delta_ij + sum_k P_ik s_kj, recurrent states drop out, S = I + P_T S, S = (I - P_T)^-1 and the inverse exists, f_ij = (s_ij - delta_ij)/s_jj, make the states of A absorbing for the time to enter A; Examples 4.26-4.27, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., CHANCE Project GNU FDL version dated 4 July 2006), §11.2 Absorbing Markov Chains: Theorem 11.4 N = (I - Q)^-1 = I + Q + Q^2 + ..., n_ij expected visits with the initial state counted, p.418 (PDF p.426); Definition 11.3 'fundamental matrix' p.419 (PDF p.427); Theorem 11.5 t = Nc p.419; Theorem 11.6 B = NR p.420 (PDF p.428), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), Ch 15 §4 'Transience and Recurrence': (P^n)_B = (P_B)^n on the transient states, G_B = sum P_B^n, I_B - P_B invertible when B is finite, sha256:24edb8bd0237b0e3abd7beeae48596f35421c9aa35653c6845cfaebb223c5535 — https://www.randomservices.org/random/markov/Recurrence.html; Siegrist, Random (randomservices.org), Ch 12 §10 'Timid Play': win probability f(x) used for the gambler's-ruin cross-check in Example 2, sha256:e0ac4e5bbd2287e7322092c87063ddb9afdea4bbeacf83ab9597df579d86459b — https://www.randomservices.org/random/games/Timid.html
- note: Verified, medium: every formula and condition checked, both worked examples recomputed independently (exact fractions) and every displayed line agrees. Medium because the Ross text read is an earlier edition than the 12th ed. on the outline, and the Neumann series, row-sum and absorption-probability bullets rest on Grinstead & Snell (rank 3). Notation: Ross writes S and s_ij over the transient states of any finite chain; G&S's N and its theorems are stated for absorbing chains, which is the setting the page names when it cites them. No findings.

## [F-001] First-entry method leaves out that the chain must be able to reach the state
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Expected time until the chain first enters a state', first paragraph
- claim: After the target states are made absorbing, the remaining states are then transient, and the row sums of S give the expected times until the chain first enters them.
- evidence: Ross §4.6 p.232 says making the states of A absorbing turns into a transient state only 'any state outside of A from which an eventual transition into A is possible'. The page says all the remaining states become transient. A state that cannot reach A can stay recurrent: with states 1, 2 and 3, state 2 absorbing, and state 1 moving to 2 or 3 with probability 1/2 each, the row sum for state 1 with A = {3} is 1, but the chain may never enter state 3, so the expected time is infinite. The page's own example is not affected, because Low and Medium both reach High.
- source_rank: 2
- proposed_action: State the condition that A can be reached from every other state, for example by limiting the paragraph to an irreducible chain.
- applied: false
- fingerprint: 141977982a4b

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: every formula and condition compared with Ross §4.6 and Grinstead & Snell §11.2, the 2 x 2 inverse with MathWorld; examples recomputed in exact fractions before comparing: S = [[3,1],[2,4]], 4 months, f_OL = 1/4, row Low (20, 10), 30 years; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, PDF p.n = printed p.184+n), §4.6 pp.230-232 (PDF pp.46-48): P_T, Eq. (4.18) for s_ij, S = I + P_T S, S = (I - P_T)^-1, f_ij = (s_ij - delta_ij)/s_jj, making the states of A absorbing, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL version dated 4 July 2006), Ch 11, §11.2: Thm 11.4 expected visits with the initial state counted p.418 (PDF p.426), Thm 11.5 and its proof, the row sum is the expected time to absorption pp.419-420 (PDF pp.427-428), Def 11.1 absorbing state p.416 (PDF p.424), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), Ch 15 §4 'Transience and Recurrence': a path between transient states passes only through transient states; I_B - P_B invertible when B is finite, sha256:24edb8bd0237b0e3abd7beeae48596f35421c9aa35653c6845cfaebb223c5535 — https://www.randomservices.org/random/markov/Recurrence.html; Wolfram MathWorld, 'Matrix Inverse', Eqs. (2)-(4): inverse of a 2 x 2 matrix, sha256:98a6d0b60dade473c23b3a9a4571d8670dfef7bc19f9efb6dcdad499b373d81f — https://mathworld.wolfram.com/MatrixInverse.html
- note: All formulas and all four examples agree with the sources. One minor issue open: the first-entry method needs the target to be reachable from every other state. Medium because the Ross chapter read is an earlier edition than the one on the outline and the other sources are rank 3.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now says what the row sum of S gives. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Ross, Introduction to Probability Models, Ch. 4 Markov Chains, eq. 4.18 and S = (I - P_T)^-1, PDF pp.46-47, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf
- note: The claims that did not change stand on the earlier passes in this log.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The page now adds the condition that the chain can reach one of the target states from every remaining state. Grinstead & Snell, Def. 11.1 (PDF p.424), calls a chain absorbing only if an absorbing state can be reached from every state, and Theorems 11.4-11.5 (PDF pp.426-427) need that.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T07:30Z/df29
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: S = (I - P_T)^-1 with the starting period counted, Grinstead & Snell Theorem 11.4; row sums as the expected time to absorption, Theorem 11.5; the new reachability condition, Def. 11.1; f_ij = (s_ij - delta_ij)/s_jj from Siegrist's H(x,y) = G(x,y)/(1 + G(y,y)) with S = I + G. Recomputed S = [[3, 1], [2, 4]], 4 months, (20, 10) and 30 years, and 0.25.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), sec.11.2, Def. 11.1 PDF p.424, Theorems 11.4-11.5 PDF pp.426-427, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), Markov chains, Transience and Recurrence, Counting Variables and Potentials: R = I + G; H(x,y) = G(x,y)/[1 + G(y,y)] for transient y, sha256:24edb8bd0237b0e3abd7beeae48596f35421c9aa35653c6845cfaebb223c5535 — https://www.randomservices.org/random/markov/Recurrence.html
- note: F-001 closed. The earlier citation was a chapter of Ross's commercial textbook on a student web page; two open textbooks now carry every formula, so it is dropped.
