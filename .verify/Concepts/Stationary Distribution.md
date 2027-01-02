---
target: Concepts/Stationary Distribution.md
created: 2026-10-04
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- status_set: verified
- confidence: medium
- checks_run: balance equations, normalisation and the drop-one-equation method; existence/uniqueness (finite irreducible), limit (aperiodic), periodic caveat; mean return time 1/pi_j; long-run reward; two-state, nearest-neighbour (detailed balance) and doubly stochastic shortcuts; absorbing-state degeneracy - each matched to Ross Ch.4 (older edition), Grinstead & Snell, Siegrist and CreditMetrics; both examples recomputed in Python (least-squares solve of pi P = pi, sum = 1) before comparing: pi = (0.500, 0.375, 0.125), average loss 50, return time to H 8 years, H share of loss 1/3; pi = (21/62, 23/62, 18/62) = (0.339, 0.371, 0.290), dropped N equation gives 23 - all match; links resolve; LaTeX balanced
- sources_checked: Ross, Introduction to Probability Models, Ch. 4 'Markov Chains' (course-hosted copy on NTNU TMA4265 page; edition earlier than the 11th-13th the 2026 outline lists, file dated 2012-09-06): Sec. 4.4 Theorem 4.1 and Remarks (ii)-(iii) (unique solution iff positive recurrent; long-run proportion; limit if aperiodic) pp.205-206; pi_j = 1/m_jj p.212; Proposition 4.3 long-run average reward sum r(j) pi_j and Ex. 4.23 BMS average premium pp.215-216; Ex. 4.31 nearest-neighbour chain time reversible, pi_i alpha_i = pi_{i+1}(1-alpha_{i+1}) p.238; Exercise 20 doubly stochastic p.266, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 - https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed.), Ch. 11: Thm 11.3 absorption with probability 1 PDF p.425; Ex. 11.16 periodic ergodic non-regular chain PDF p.441; Thms 11.7-11.12 and 'Equilibrium' PDF pp.442-447; Ex. 11.19-11.20 solving wP = w using all but one equation PDF p.444; Thm 11.15 mean recurrence r_i = 1/w_i PDF p.463, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e - https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random, 'Discrete-Time Markov Chains' (two-state chain P_01 = p, P_10 = q -> f = (q/(p+q), p/(p+q)); doubly stochastic -> uniform invariant), sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 - https://www.randomservices.org/random/markov/Discrete.html; Siegrist, Random, 'Stationary and Limiting Distributions' (finite irreducible class is positive recurrent; unique invariant f(x) = 1/mu(x); ergodic limit; periodic behaviour), sha256:d4719c5e1cb9ad3be4fbf84c8dd849390f7d1ad15ced112f6312be83e5545680 - https://www.randomservices.org/random/markov/Limiting.html; Siegrist, Random, 'Discrete-Time Birth-Death Chains', section 'Time Reversal' (every irreducible recurrent birth-death chain is reversible), sha256:11fd7af4e9d00fb72857d73ce96bd41e6a78c0e4ad172587025d7096858dee94 - https://www.randomservices.org/random/markov/BirthDeath.html; CreditMetrics Technical Document (J.P. Morgan 1997; RiskMetrics 2007 reprint), Sec. 6.4 'since default is an absorbing state, eventually all firms will default', PDF p.91, sha256:b9e9cf7e01f8cc89dedd1ca1c1df377714c6ecefa99c587d1addbb130d7367c7 - https://www.msci.com/documents/10199/93396227-d449-4229-9143-24a94dab122f
- note: No findings. Notation note: Grinstead & Snell's 'ergodic' = irreducible; the page uses Ross's sense (aperiodic + positive recurrent) - consistent with the MAS-I reading. Confidence medium: rank-2 coverage is an older-edition course-hosted Ross chapter; the rest is rank 3.

## [C-002] Dollar figures in C-001 checks_run lost to shell expansion
- entry_type: correction
- author: agent:validate-v1
- run_id: 2026-10-04T20:47Z/8861
- date: 2026-10-04
- locus: log entry C-001, checks_run
- note: Erratum to C-001 (same run): the checks_run text reads "average loss 50" because the recorder command was double-quoted and the shell expanded "$7". The recomputed figure, which matches the page, is $750 (0.500 x 400 + 0.375 x 800 + 0.125 x 2,000). No change to the status or to the page.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-29T11:49Z/b065
- date: 2026-12-29
- status_set: verified
- confidence: medium
- checks_run: full pass on the rewritten page: balance equations, uniqueness, long-run proportion, return time, limit, dropping one equation, doubly stochastic case and long-run average compared with Ross, Grinstead & Snell and Siegrist; examples recomputed in exact fractions before comparing: 7/8; (21, 23, 18)/62, which is also Ross Example 4.18; (2/5, 1/5, 1/5, 1/5); (1/2, 3/8, 1/8) and an average of 750; wiki-links and their headings resolve; math delimiters balanced
- sources_checked: Ross, Introduction to Probability Models, Ch 4 'Markov Chains' (an earlier edition than the 12th ed. the 2026 MAS-I outline assigns; course-hosted copy on the NTNU TMA4265 page, PDF p.n = printed p.184+n), Theorem 4.1 and Remarks (ii)-(iii) pp.205-206 (PDF pp.21-22), Example 4.18 (21/62, 23/62, 18/62) p.206, stationary start and pi_j = 1/m_jj p.212 (PDF p.28), Proposition 4.3 and the average reward pp.215-216 (PDF pp.31-32), nearest-neighbour chain p.238 (PDF p.54), Exercise 20 p.266 (PDF p.82), sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL version dated 4 July 2006), Ch 11, Example 11.19 and solving wP = w with all but one equation pp.436-437 (PDF pp.444-445), Thm 11.8 every fixed row vector is a multiple of w p.435 (PDF p.443), Thm 11.15 r_i = 1/w_i (PDF p.463), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), Ch 15 §3 'Discrete-Time Markov Chains': 'Doubly Stochastic Matrices': the uniform distribution on a finite state space is invariant, sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html; Siegrist, Random (randomservices.org), Ch 15 §6 'Stationary and Limiting Distributions': a finite irreducible set is positive recurrent; an irreducible positive recurrent chain has the unique invariant density 1/mu(x), sha256:d4719c5e1cb9ad3be4fbf84c8dd849390f7d1ad15ced112f6312be83e5545680 — https://www.randomservices.org/random/markov/Limiting.html; Siegrist, Random (randomservices.org), Ch 15 §13 'Discrete-Time Birth-Death Chains': every irreducible recurrent birth-death chain is reversible, sha256:11fd7af4e9d00fb72857d73ce96bd41e6a78c0e4ad172587025d7096858dee94 — https://www.randomservices.org/random/markov/BirthDeath.html
- note: No issues found. No source read states the shortcut of assuming equal probabilities for interchangeable states; the page has the reader check every balance equation, and the uniqueness result in Ross p.205 then makes the answer right. CreditMetrics is no longer cited, because the page no longer uses it. Medium because the Ross chapter read is an earlier edition than the one on the outline and the other sources are rank 3.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T05:52Z/7120
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Checked after an edit for the Exam MAS-I formula sheet. What changed: the box now names the long-run average per period. Checked that statement against the source passages cited, and that no other formula or example on the page changed.
- sources_checked: Ross, Introduction to Probability Models, Ch. 4 Markov Chains, long-run average of r(X_n), PDF p.31, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf
- note: The claims that did not change stand on the earlier passes in this log.
