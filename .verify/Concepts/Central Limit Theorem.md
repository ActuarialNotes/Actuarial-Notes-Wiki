---
target: Concepts/Central Limit Theorem.md
created: 2026-09-28
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: high
- checks_run: CLT statement (i.i.d., mean mu, finite variance sigma^2, (S_n - n mu)/(sigma sqrt n) -> N(0,1)) against G&S Thm 9.4 (discrete) and Thm 9.6 (continuous), both for a common distribution with mean mu and variance sigma^2. S_n approx N(n mu, n sigma^2): G&S Thm 6.9 moments plus SOA Q65 and Q86 (total approximated as normal with the sum mean and SD). Example recomputed before reading: mean 100,000, SD 300 sqrt(200)=4,242.6, z=0.943 -> 0.94, SOA table Phi(0.94)=0.8264, P=0.1736 (agrees). Figure exists; escaped currency outside math is the vault Obsidian shape.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 Central Limit Theorem (printed p.343, PDF p.351), Thm 9.6 Central Limit Theorem (printed p.357, PDF p.365), Thm 6.9 (printed p.260, PDF p.268), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q65 (PDF p.22), Q86 (PDF pp.26-27), Q459 (PDF p.128), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA Exam P normal distribution table (rev. 4/29/21), row z=0.9 (column .04 = 0.8264), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA Probability Exam syllabus, November 2026, Topic 3 (Multivariate Random Variables) learning outcomes g-i, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: No findings. MAS-I also links this page; usage is the same theorem.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:03Z/5586
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Every number on the page recomputed in python (scipy 1.18) before comparing with the page: table SD(S_n) 400/2,000/4,000/8,000 and SD(mean) 400/80/40/20; 8,000 is 2% of 400,000; Phi(-2)=0.0228; 1-Phi(1.25)=1-0.8944=0.1056 (table); try-its 300 sqrt200=4242.6, z=0.943 -> table 0.94 0.8264 -> 0.1736 (about 0.174); Poisson mean 9 SD 3, mean of 36 SD 0.5, Phi(2)-Phi(-2)=0.9545; 75/12=6.25, SD 2.5, 0.9545. Statement (i.i.d., finite variance, standardized sum to N(0,1)) against G&S Thm 9.4/9.6 and Siegrist 6.4; skewed summands need larger n (Siegrist 6.4); Poisson as a sum of daily Poissons (Siegrist 14.4); normal summands exactly normal (Siegrist 5.6); uniform variance 1/12 (Siegrist 5.21); CLT on Exam P (syllabus Topic 3 outcome i). Links and embed resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 and Thm 9.6 Central Limit Theorem (PDF pp.351, 365), read 2026-11-06, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 6.4 The Central Limit Theorem: standard score Z_n of the partial sum converges to standard normal; mean mu, variance sigma^2 in (0, infinity); the more abnormal the basic distribution the larger n must be; continuity correction; binomial and Poisson as sums (HTML fetched 2026-11-06), sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 14.4 The Poisson Distribution: Poisson infinitely divisible: a sum of any number of i.i.d. Poisson variables (HTML fetched 2026-11-06), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 5.6 The Normal Distribution: sum of independent normals normal (HTML fetched 2026-11-06), sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes, 5.21 The Uniform Distribution on an Interval: var of uniform (b-a)^2/12 (HTML fetched 2026-11-06), sha256:8e9ed89d801bc2780eab168757688e254a9484275e8d068c1fd000bf625c8558 — https://www.randomservices.org/random/special/UniformContinuous.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z=0.7-2.0 and selected-percentile row (0.90 1.2816, 0.95 1.6449, 0.975 1.9600, 0.99 2.3263), PDF p.2, read 2026-11-06, sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3); Topic 3 outcome i) Central Limit Theorem (PDF p.4), read 2026-11-06, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check of the rewritten page. No findings.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:55Z/43b6
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Recomputed first (scipy): mean 100,000, SD 4,000, z = -2, Phi(-2) = 1 - 0.9772 = 0.0228; average SD 40, z = 1.25, 1 - 0.8944 = 0.1056; trap 400/100 = 4, 50/4 = 12.5 SDs; die: mean 3.5, variance 35/12, sum 350 and 3,500/12 = 291.7. Statement, sample-mean form and the three conditions against G&S 9.4/9.6 and Siegrist 6.4; skewed summands need more terms (Siegrist 6.4, 'the more abnormal the basic distribution, the larger n'); binomial and Poisson as sums (Siegrist 6.4, 14.4); normal summands exactly normal (Siegrist 5.6). Links and figure resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 (discrete) and Thm 9.6 (continuous) Central Limit Theorem, common distribution with mean mu and variance sigma^2 (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: i.i.d. with 0 < sigma < infinity; E(Y_n) = n mu, var(Y_n) = n sigma^2; Z_n = (Y_n - n mu)/(sqrt(n) sigma) = (M_n - mu)/(sigma/sqrt n) converges to standard normal; the more abnormal the distribution the larger n must be; binomial standard score, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: infinitely divisible, a sum of independent Poisson(a/n), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.6 The Normal Distribution: a sum of independent normals is normal, sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.22 Discrete Uniform Distributions: var = (n^2-1)/12, sha256:a506d04abf9a8a26ebb000acde57d76a97462be43e855e92c983e6f2d09cbac2 — https://www.randomservices.org/random/special/UniformDiscrete.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z = 1.2, 2.0 (PDF pp.1-2), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables, Central Limit Theorem (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check after the short concept-shape rewrite; every number recomputed in python (scipy) before comparing with the page; checker is a different agent from the writer.

## [F-001] The 96% needs a continuity correction the page never mentions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/ccd3
- date: 2026-12-28
- severity: nit
- status: open
- locus: What the Central Limit Theorem is for
- claim: the normal table shows that the total is between 316 and 384 about 96% of the time
- evidence: The total of 100 dice has mean 350 and standard deviation 17.08. By the method this page teaches, z = 34/17.08 = 1.99 and the SOA normal table gives 2(0.9767) - 1 = 0.953, or 95%. The 96% comes from widening the range by half a unit at each end (the continuity correction, Siegrist 6.4): z = 34.5/17.08 = 2.02 gives 2(0.9783) - 1 = 0.957. The exact probability is 0.957, so 96% is true, but a reader who checks it with this page's formula gets 95%.
- source_rank: 1
- proposed_action: Either change 'about 96%' to 'about 95%', which this page's formula and the table give, or keep 96% and mention the continuity correction on the page.
- applied: false
- fingerprint: c5353280c5d3

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/ccd3
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Diff re-pass: the added motivation card. 6 ways to total 7 with two dice. 100 dice: mean 350, standard deviation 17.08. Exact probability of 316 to 384 inclusive by convolution 0.9568; normal table 0.9566 with the continuity correction (z = 2.02), 0.9534 without it (z = 1.99). Whole page read.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 (discrete) and Thm 9.6 (continuous) Central Limit Theorem, common distribution with mean mu and variance sigma^2 (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: i.i.d. with 0 < sigma < infinity; E(Y_n) = n mu, var(Y_n) = n sigma^2; Z_n = (Y_n - n mu)/(sqrt(n) sigma) = (M_n - mu)/(sigma/sqrt n) converges to standard normal; the more abnormal the distribution the larger n must be; binomial standard score, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: infinitely divisible, a sum of independent Poisson(a/n), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.6 The Normal Distribution: a sum of independent normals is normal, sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.22 Discrete Uniform Distributions: var = (n^2-1)/12, sha256:a506d04abf9a8a26ebb000acde57d76a97462be43e855e92c983e6f2d09cbac2 — https://www.randomservices.org/random/special/UniformDiscrete.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z = 1.2, 2.0 (PDF pp.1-2), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables, Central Limit Theorem (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: The card's 96% is right to the nearest percent with a continuity correction. One nit open: the page doesn't mention that step.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-28T18:39Z/4555
- date: 2026-12-28
- resolves: F-001
- status: resolved
- note: Range changed to 315 to 385. This page's formula gives z = 35/17.08 = 2.05 and 0.960 from the SOA table, the continuity correction gives z = 2.08 and 0.962, and the exact probability is 0.963. All round to 96%.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:39Z/4555
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Re-check of the one changed sentence in the motivation card. Total of 100 dice, 315 to 385 inclusive: exact by convolution 0.9625; normal table 2(0.9798) - 1 = 0.9596 at z = 2.05; with the half-unit continuity correction 2(0.9812) - 1 = 0.9624 at z = 2.08. Excluding the end values the exact probability is 0.9568, also 96%. The rest of the page is unchanged since the pass earlier today.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Thm 9.4 (discrete) and Thm 9.6 (continuous) Central Limit Theorem, common distribution with mean mu and variance sigma^2 (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 6.4 The Central Limit Theorem: i.i.d. with 0 < sigma < infinity; E(Y_n) = n mu, var(Y_n) = n sigma^2; Z_n = (Y_n - n mu)/(sqrt(n) sigma) = (M_n - mu)/(sigma/sqrt n) converges to standard normal; the more abnormal the distribution the larger n must be; binomial standard score; half-unit continuity correction, sha256:ee6dc9f8e9feb14f19f96a0206c3289a4aedfc014f5e3dabf79422e1dc29f9e3 — https://www.randomservices.org/random/sample/CLT.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: infinitely divisible, a sum of independent Poisson(a/n), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.6 The Normal Distribution: a sum of independent normals is normal, sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.22 Discrete Uniform Distributions: var = (n^2-1)/12, sha256:a506d04abf9a8a26ebb000acde57d76a97462be43e855e92c983e6f2d09cbac2 — https://www.randomservices.org/random/special/UniformDiscrete.html; SOA, Exam P normal distribution table (rev. 4/29/21), standard normal table rows z = 1.2, 2.0 (2.05, 2.08) (PDF pp.1-2), sha256:5dbd8a242813fe585c3eb085d32617ff14bcaa0517ca547b263e7b03541a8bcb — https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables, Central Limit Theorem (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: F-001 fixed. No open findings.
