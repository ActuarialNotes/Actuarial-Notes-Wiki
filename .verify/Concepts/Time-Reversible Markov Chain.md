---
target: Concepts/Time-Reversible Markov Chain.md
created: 2026-10-05
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-05
- status_set: verified
- confidence: medium
- checks_run: definition, Q_ij, detailed balance and its rate reading, the x_i shortcut, one-step chains, the three-state necessary condition, the cycle criterion and the weighted-graph walk diffed against Ross §4.8 and Siegrist TimeReversal / WalkGraph / BirthDeath; Example 1 recomputed: level chain built (claim prob 0.2, floors/caps at the ends), stationary vector by eigenvector = (64,16,4,1)/85 = (0.753, 0.188, 0.047, 0.012), average premium 9120/85 = 107.29; Example 2 recomputed: column sums 1 so pi uniform (eigenvector check), Q = P transpose, pi_S P_SF = 0.133 vs pi_F P_FS = 0.033, cycle S-F-H-S 0.064 vs S-H-F-S 0.001; KaTeX render via the app pipeline: 57 spans, 0 errors; all 3 wiki-links resolve
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, printed pp.185-280, PDF p.n = printed p.184+n), §4.8 Time Reversible Markov Chains pp.236-242 (PDF pp.52-58): stationary ergodic chain traced backward, Q_ij = pi_j P_ji / pi_i, time reversible iff Q_ij = P_ij, Eq. (4.21) pi_i P_ij = pi_j P_ji and its rate interpretation p.237; Eq. (4.22) nonnegative x_i summing to 1 with x_i P_ij = x_j P_ji => reversible and x_i = pi_i p.237; Example 4.31 nearest-neighbour chain on 0..M reversible (moves i -> i+1 and back alternate) pp.238-239; Example 4.32 random walk on a connected graph with symmetric arc weights, pi_i = sum_j w_ij / sum_i sum_j w_ij, pp.240-241; 'usually no solution' and Eq. (4.25) P_ik P_kj P_ji = P_ij P_jk P_ki, Theorem 4.2 cycle criterion p.242; Theorem 4.1 Eq. (4.7) p.205, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Siegrist, Random (randomservices.org), Ch 15 §7 'Time Reversal in Discrete-Time Chains': reversibility via the balance equation; solving the reversibility condition 'is often easier than using the definition of invariance directly'; Kolmogorov cycle condition — an irreducible positive recurrent chain is reversible iff every cycle has the probability of its reversal, sha256:9aa4f030ec3b7f9225284b497d4fd8b4c114088e999509049b9bf829b7d4a62f — https://www.randomservices.org/random/markov/TimeReversal.html; Siegrist, Random (randomservices.org), Ch 15 §14 'Random Walks on Graphs': a random walk on a connected graph with conductance c is reversible with respect to C(x) = sum_y c(x,y), sha256:ae887db7f9a51245ae88a050f75b470aabeee64f2257ed9aeeea0eef091640e8 — https://www.randomservices.org/random/markov/WalkGraph.html; Siegrist, Random (randomservices.org), Ch 15 §13 'Discrete-Time Birth-Death Chains': every irreducible recurrent birth-death chain is reversible, sha256:11fd7af4e9d00fb72857d73ce96bd41e6a78c0e4ad172587025d7096858dee94 — https://www.randomservices.org/random/markov/BirthDeath.html
- note: Verified, medium: every claim checked and both examples recomputed independently. Medium because the Ross text read is an earlier edition than the 12th ed. on the outline. Notation/scope: Ross's Theorem 4.2 carries the hypothesis 'P_ij = 0 whenever P_ji = 0'; the page states the cycle criterion without it, which is Siegrist's (rank 3) form for irreducible positive recurrent chains — the hypothesis is implied by the cycle condition, so not a defect. The weighted-graph bullet omits Ross's 'connected graph'; under the page's own scope (an ergodic chain) connectivity is implied. No findings.

## [F-001] One-state-at-a-time chains are called time reversible without a condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- severity: minor
- status: open
- locus: section 'Chains that move one state at a time', first sentence
- claim: A chain whose states are 0, 1, 2, ... and that moves at most one state up or down in each step is time reversible.
- evidence: Ross Example 4.31 p.238 shows this for finitely many states 0, 1, ..., M, and Siegrist ('Discrete-Time Birth-Death Chains', Time Reversal) states it for an irreducible, recurrent chain. The page's list 0, 1, 2, ... has no upper end and it gives no condition. A chain on 0, 1, 2, ... that moves up with probability 0.6 and down with probability 0.4 drifts upward and has no stationary distribution, so it has no pi_i to satisfy the page's equation and does not meet the page's own definition, which requires an ergodic chain. The bonus-malus example has four levels and is not affected.
- source_rank: 2
- proposed_action: Give the states as 0, 1, ..., M, as Ross does, or say that the chain is ergodic.
- applied: false
- fingerprint: c6101febc79a

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: Q_ij, detailed balance, the x_i argument, one-state moves, the cycle criterion and the symmetric case compared with Ross §4.8, Grinstead & Snell §11.5 and Siegrist; examples recomputed in exact fractions before comparing: (1/3, 2/3) with both flows 1/6; (64, 16, 4, 1)/85 and 9,120/85 = 107.29; cycle products 0.064 and 0.001 with a uniform stationary distribution; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, PDF p.n = printed p.184+n), §4.8 pp.236-242 (PDF pp.52-58): Q_ij, time reversible when Q_ij = P_ij, Eq. (4.21) and its rate reading, Eq. (4.22) for the x_i, Example 4.31 nearest-neighbour chain, Eq. (4.25) and Theorem 4.2, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL version dated 4 July 2006), Ch 11, §11.5 'Reversibility' p.463 (PDF p.471): reverse transition matrix w_j p_ji / w_i, and an ergodic chain is reversible if and only if w_i p_ij = w_j p_ji, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), Ch 15 §7 'Time Reversal in Discrete-Time Chains': solving the reversibility condition is often easier than using invariance directly; Kolmogorov cycle condition for an irreducible positive recurrent chain; a finite chain with a symmetric matrix is reversible with a uniform invariant distribution, sha256:9aa4f030ec3b7f9225284b497d4fd8b4c114088e999509049b9bf829b7d4a62f — https://www.randomservices.org/random/markov/TimeReversal.html; Siegrist, Random (randomservices.org), Ch 15 §13 'Discrete-Time Birth-Death Chains': every irreducible recurrent birth-death chain is reversible, sha256:11fd7af4e9d00fb72857d73ce96bd41e6a78c0e4ad172587025d7096858dee94 — https://www.randomservices.org/random/markov/BirthDeath.html; Siegrist, Random (randomservices.org), Ch 15 §3 'Discrete-Time Markov Chains': a symmetric stochastic matrix is doubly stochastic, and the uniform distribution is invariant on a finite state space, sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html
- note: All formulas and all three examples agree with the sources. One minor issue open: the one-state-at-a-time result needs finitely many states or an ergodic chain. Ross's Theorem 4.2 adds the condition that P_ij = 0 whenever P_ji = 0; the page follows Siegrist's form, and the cycle condition implies it for an irreducible chain. Medium because the Ross chapter read is an earlier edition than the one on the outline and the other sources are rank 3.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: detailed balance now says it holds for every pair of states. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Ross, Introduction to Probability Models, Ch. 4 Markov Chains, PDF p.53, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf
- note: The claims that did not change stand on the earlier passes in this log.
