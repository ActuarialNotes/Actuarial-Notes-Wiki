---
target: Concepts/Normal Approximation.md
created: 2026-09-28
---

## [F-001] Poisson normal approximation stated without a source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: minor
- status: open
- locus: bullet 3, line 22
- claim: a Poisson$(\lambda)$ approximately $N(\lambda, \lambda)$ for large $n$ or $\lambda$ — each is a sum of i.i.d. pieces.
- evidence: The binomial half is sourced: Grinstead & Snell Thm 9.1 (printed p.328, PDF p.336) and Thm 9.2 give the normal limit of b(n,p) with mean np and SD sqrt(npq). No source read this session states that Poisson(lambda) is approximately N(lambda, lambda) for large lambda, or that a Poisson variable is a sum of i.i.d. Poisson pieces: a text search of G&S for Poisson with normal/sum/convolution found nothing relevant, and SOA sample solution Q459 (PDF p.128) applies the CLT to the mean of 64 Poisson observations, not to a single Poisson variable. Standard and not contradicted, but unsourced.
- source_rank: 3
- proposed_action: Cite a source for the Poisson case (Poisson additivity plus the CLT, or a text stating the large-lambda normal approximation) or drop the Poisson clause.
- applied: false
- fingerprint: e44f61522136

## [F-002] Tail-understatement claim for skewed severities unsourced
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: minor
- status: open
- locus: bullet 5, line 24
- claim: The approximation is weakest in the tails and for small $n$ with skewed summands. Claim severities are right-skewed, so the normal tends to **understate** the chance of a very large aggregate loss.
- evidence: No source read this session makes this claim: the word skew occurs zero times in the Grinstead & Snell text, its CLT statements (Thm 9.4, PDF p.351; Thm 9.6, PDF p.365) are limit statements with no rate or tail comparison, and no SOA Exam P sample solution read discusses it. Not contradicted; stated as fact without support.
- source_rank: 3
- proposed_action: Add a citation (e.g. a loss-models text on the normal approximation to aggregate losses) or mark it as an unsourced remark.
- applied: false
- fingerprint: 823894de35f9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: P(S_n<=s) and P(Xbar<=x) standardisations: G&S Thm 9.4/9.6 and SOA Q459 (SD of mean of 64 Poisson(16) = 4/8 = 0.5). Continuity correction k+0.5 and k-0.5: G&S 9.1 printed p.332 (35 to 65 successes, n=100, p=.5 -> -3.1 to 3.1) and SOA Q71 (at most 90 -> below 90.5, z=2.28). Binomial N(np, npq): G&S Thm 9.1. Fund n mu + z sigma sqrt n: SOA Q65 (90th percentile = mean + 1.282 SD); z_0.95 = 1.6449 in SOA table, page uses 1.645. Example 1 recomputed: 100,000 + 1.645(20,000) = 132,900; 332.25 per member; loading 82.25 = 32.9% (agrees). Example 2: mean 50, var 47.5, SD 6.892, z=1.378 -> 1.38, table 0.9162, P=0.0838; uncorrected z=1.451 -> 1.45, table 0.9265, 0.0735 (agree). Example 3: 0.05 sqrt(n) >= 1.645 -> n >= 1,082.41 -> 1,083 (agrees). Links Independent and Identically Distributed, Normal Distribution, Central Limit Theorem, Sample Mean, Moments for Linear Combinations, Binomial Distribution, Poisson Distribution, Probabilities for Linear Combinations, Percentile resolve; LaTeX fine.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.1 (printed p.328, PDF p.336), 1/2 correction worked example in 9.1 (printed p.332, PDF p.340), Thm 9.4 (PDF p.351), Thm 9.6 (PDF p.365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q65 (PDF p.22), Q71 (PDF p.23), Q459 (PDF p.128), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Exam P normal distribution table (rev. 4/29/21), rows z=1.3 and 1.4 and the Values of z for selected Pr(Z<z) row (0.95 -> 1.6449), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA Probability Exam syllabus, November 2026, Topic 3 (Multivariate Random Variables) learning outcomes g-i, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Formulas and all three examples verified. Open minors F-001/F-002 are unsourced side claims, not formulas. The exact binomial 0.0867 in example 2 was checked only by own summation (rank 5: consistent, not a confirmation).

## [F-001/R] Poisson normal approximation now sourced
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Siegrist, The Poisson Distribution > Normal Approximation: if N is Poisson with a large parameter a, N is approximately normal with mean a and standard deviation sqrt(a) (continuity correction advised), and N has the distribution of a sum of n i.i.d. Poisson(a/n) variables — the sum-of-i.i.d.-pieces reading on the page. Text unchanged; the source is added to the pass.

## [F-002/R] Unsourced skew/tail bullet replaced by a sourced rule of thumb
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-002
- status: resolved
- note: No source read states the tail-understatement claim (the G&S text never mentions skew), so the bullet was deleted. In its place: how large n must be depends on the summands; for a binomial the rule of thumb is np and n(1-p) both at least 5 (Siegrist, Poisson distribution page, binomial comparison).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001, F-002: CLT statements (G&S Thms 9.1, 9.4, 9.6), Poisson approximation and binomial rule of thumb (Siegrist). Examples recomputed against the SOA table: fund 100,000 + 1.645(20,000) = 132,900; P(N >= 60) = 1 - Phi(1.38) = 1 - 0.9162 = 0.0838, uncorrected 1 - Phi(1.45) = 0.0735, exact binomial 0.0867 (computed); n >= 32.9^2 = 1082.4.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.1 CLT for binomial distributions (PDF p.336), Thm 9.4 (PDF p.351), Thm 9.6 (PDF p.365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Random (randomservices.org), The Poisson Process > The Poisson Distribution (normal approximation N(a, a) for large a with continuity correction; infinitely divisible; binomial normal rule of thumb np, n(1-p) >= 5), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; SOA Exam P normal distribution table (rev. 4/29/21), rows z = 1.3 and 1.4 and the Values of z for selected Pr(Z<z) row (0.95 -> 1.6449), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:03Z/5586
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Every number on the page recomputed in python (scipy 1.18) before comparing with the page: portfolio: mean 100,000, SD 20,000, z=1.5, 1-0.9332=0.0668 (table); binomial(400,0.1): corrected z=1.583 -> 0.0567, exact P(N>=50)=0.0601; P(N<=35): z=-0.75 -> 0.2266, exact 0.2296; uncorrected z=1.667 -> 0.0478; Poisson 6,400 SD 80; fund 132,900, 332.25 per policy, loading 82.25 = 32.9%; n >= (1.645 x 4/0.1)^2 = 4329.6 -> 4,330; try-its 270,000 + 2.326 x 36,000 = 353,736, 393.04 per member; binomial(1000,0.05): SD 6.892, z=1.378 -> table 1.38 0.9162 -> 0.0838, exact 0.0867, uncorrected 1-Phi(1.45)=0.0735; CV 2: sqrt n >= 32.9, n >= 1082.4 -> 1,083. Formulas: CLT statement and sums (G&S 9.4, 9.6; Siegrist 6.4); continuity correction direction and binomial rule of thumb (Siegrist 6.4); Poisson N(lambda, lambda) and infinite divisibility (Siegrist 14.4); exact-normal case for normal summands (Siegrist 5.6); percentile values from the SOA table. Links resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 and Thm 9.6 Central Limit Theorem (PDF pp.351, 365), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 6.4 The Central Limit Theorem: CLT for the standard score of a sum; the more abnormal the distribution the larger n must be; continuity correction for integer-valued sums; binomial rule of thumb np >= 5 and n(1-p) >= 5 (HTML fetched 2026-11-06), sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 14.4 The Poisson Distribution: normal approximation N(a, a) for large a with continuity correction; Poisson infinitely divisible (HTML fetched 2026-11-06), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 5.6 The Normal Distribution: sum of independent normals normal (HTML fetched 2026-11-06), sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z=0.7-2.0 and selected-percentile row (0.90 1.2816, 0.95 1.6449, 0.975 1.9600, 0.99 2.3263), PDF p.2, read 2026-11-06, sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3); Topic 3 outcome i) Central Limit Theorem (PDF p.4), read 2026-11-06, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check of the rewritten page. No findings.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:55Z/43b6
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Recomputed first (scipy): 400 policies mean 100,000, SD 20,000, z = 1.5, 1 - 0.9332 = 0.0668; binomial(400, 0.1) mean 40, SD 6, z = 9.5/6 = 1.583 rounded 1.58, 1 - 0.9429 = 0.0571 (table), exact P(N >= 50) = 0.0601; Poisson 6,400, SD 80, z = 100.5/80 = 1.256 rounded 1.26, 1 - 0.8962 = 0.1038; fund 100,000 + 1.645(20,000) = 132,900; (1.645 x 4/0.1)^2 = 4,329.6, 4,330 policies. Statement and sum moments (G&S 9.4, 9.6; Siegrist 6.4); continuity correction and its direction (Siegrist 6.4); N(lambda, lambda) and N(np, np(1-p)) with the rule of thumb of 5 (Siegrist 14.4); upper tail by symmetry Phi(-z). Links resolve.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: Y_n approximately normal with mean n mu and variance n sigma^2; continuity correction j - 1/2 for {j <= Y_n}; binomial standard score, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: N approximately normal with mean a, SD sqrt(a); binomial normal approximation rule of thumb np and n(1-p) at least 5, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z = 1.2, 1.5 and the selected-percentile row (0.95 -> 1.6449) (PDF pp.1-2), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 and Thm 9.6 Central Limit Theorem (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf
- note: Full re-check after the short concept-shape rewrite; every number recomputed in python (scipy) before comparing with the page; checker is a different agent from the writer.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:23Z/b94c
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Diff re-pass: the number-of-policies box now says what n achieves, as an approximation (≲), k is named as the loading, and the continuity heading says 'for a whole-number sum'. Siegrist 6.4: S_n is approximately normal with mean nμ and variance nσ², so P(S_n > (1 + k)nμ) ≈ 1 − Φ(kμ√n/σ), which is at most α when n is at least the stated bound. Recomputed for α from 0.01 to 0.9, at the bound and above it. The approximation sign is needed: exponential claims with k = 0.1 and α = 0.05 give n = 271 and an exact probability of 0.053. With a premium of (1 + k)μ a policy, premiums are (1 + k)nμ, so the loading reading holds. Whole page read.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: Y_n approximately normal with mean n mu and variance n sigma^2; continuity correction j - 1/2 for {j <= Y_n}; binomial standard score, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: N approximately normal with mean a, SD sqrt(a); binomial normal approximation rule of thumb np and n(1-p) at least 5, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z = 1.2, 1.5 and the selected-percentile row (0.95 -> 1.6449) (PDF pp.1-2), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 and Thm 9.6 Central Limit Theorem (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 6.4 The Central Limit Theorem: for large n, Y_n is approximately normal with mean nμ and variance nσ², read 2027-01-02, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html
