---
target: Concepts/Discrete Univariate Distributions.md
created: 2026-09-28
---

## [F-001] Variance-to-mean rule for the negative binomial contradicts the page own trials parameterisation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: major
- status: open
- locus: Choosing the right one, identification bullets, line 39
- claim: The variance-to-mean ratio is a fast identification check: it is < 1 for binomial, = 1 for Poisson, and > 1 for negative binomial.
- evidence: SOA Tables for Exam C App. B.2.1.4 (PDF p.15): the negative binomial N counts failures (support 0,1,2,...), E[N]=r beta, Var[N]=r beta(1+beta), so Var/E = 1+beta > 1; B.2.1.3 binomial Var/E = 1-q < 1; B.2.1.1 Poisson Var/E = 1. But line 33 of this page defines the negative binomial as trials until the r-th success with E[X]=r/p (the Grinstead & Snell 5.1 form, PDF p.195). For that X, Var(X)=r(1-p)/p^2 and Var/E=(1-p)/p, which is below 1 whenever p>1/2: r=3, p=0.75 gives E=4, Var=1.333, ratio 0.333, which the page rule would classify as binomial. The rule is true only for the failures-count form.
- source_rank: 1
- proposed_action: State that the ratio test applies to the failures-count (Loss Models) negative binomial, whose Var/E = 1/p = 1+beta, or drop the negative binomial from the rule.
- applied: false
- fingerprint: bc42d18897e6

## [F-002] Discrete uniform mean (n+1)/2 stated without the {1,...,n} support condition
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: major
- status: open
- locus: Choosing the right one, list item, line 35
- claim: One of n equally likely outcomes -> Discrete Uniform, with E[X] = (n+1)/2
- evidence: Grinstead & Snell 6.2 Exercise 11 (p.264, PDF p.272) gives E(X)=(n+1)/2 and V(X)=(n-1)(n+1)/12 for X chosen at random from the integers 1,2,...,n. Line 35 applies E[X]=(n+1)/2 to any n equally likely outcomes with no support stated. The linked page Concepts/Uniform Discrete.md shows the failure itself: 10 equally likely values 20..29 have mean 24.5, not (10+1)/2 = 5.5.
- source_rank: 3
- proposed_action: Qualify line 35 as uniform on {1,...,n}, or give the general-range mean (a+b)/2.
- applied: false
- fingerprint: 2b69c5e4f602

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: PMF conditions f>=0, sum=1 (G&S Def 1.2); CDF F(x)=P(X<=x) as sum (Pishro-Nik 3.2.1); identification means: binomial np (Exam C mq; G&S p.233), hypergeometric nK/N (Pishro-Nik 3.2.5), geometric trials 1/p (G&S p.262), NB trials r/p (Pishro-Nik 3.2.2), Poisson lambda (Exam C), uniform (n+1)/2 only on 1..n (G&S Ex 6.2.11) -> F-002; binomial-hypergeometric agreement for large population (G&S p.193); ratio rule: binomial 1-q<1, Poisson 1 (Exam C), NB >1 only for failures form -> F-001; example recomputed before reading: 10c=1, c=0.1, F(3)=0.6 (agrees); all six wiki-links resolve; figure embed exists; distribution list matches the Nov 2026 syllabus Topic 2
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Def. 1.2 p.19 (PDF p.27) distribution function m >= 0, sum = 1; 5.1 geometric p.185 (PDF p.193), negative binomial p.187 (PDF p.195), hypergeometric and its binomial limit p.193 (PDF p.201); 6.1 E(Sn)=np p.233 (PDF p.241); 6.2 E(T)=1/p p.262 (PDF p.270), Exercise 11 uniform on 1..n p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; H. Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), fetched 2026-09-27, 3.2.1 CDF definition F_X(x)=P(X <= x), sha256:af20b8d628299ce3fe01503e29617951bd45f4292ce46980c319cd3eede2035b — https://www.probabilitycourse.com/chapter3/3_2_1_cdf.php; 3.2.2 Pascal EX=m/p, sha256:cef561084124ba2a0ab25d131a56f9647e8f53a20ab41be7c4480f11fb27c5bf — https://www.probabilitycourse.com/chapter3/3_2_2_expectation.php; 3.2.5 hypergeometric EX=kb/(b+r), sha256:71f926e8d746785af219018a406d4b28b9aac9e283a7c501119fc6c94584f86e — https://www.probabilitycourse.com/chapter3/3_2_5_solved3_2.php; SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables (binomial, geometric, hypergeometric, negative binomial, Poisson, uniform), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Formulas agree with sources; two major findings open on the identification list (NB ratio rule under the page own parameterisation; missing 1..n condition on the uniform mean).

## [F-001/R] Variance-to-mean rule restricted to the failures-count negative binomial
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Bullet now says the ratio exceeds 1 for the negative binomial counted as failures before the r-th success (Var/E = 1/p) and that the trials count defined on this page has ratio (1-p)/p, below 1 whenever p > 1/2. Checked against SOA Tables for Exam C (page image, PDF p.15): B.2.1.4 E[N] = r beta, Var[N] = r beta(1+beta), so Var/E = 1+beta = 1/p with p = 1/(1+beta); B.2.1.3 binomial Var/E = 1-q < 1; B.2.1.1 Poisson E = Var = lambda (PDF p.14). Trials form X = N + r (Grinstead & Snell 5.1 pp.186-187, PDF pp.194-195): E = r/p, same variance, ratio (1-p)/p; r=3, p=0.75 gives 1/3.

## [F-002/R] Discrete uniform mean tied to the support 1..n
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-002
- status: resolved
- note: Line now reads: one of the integers 1,...,n, each equally likely, E[X] = (n+1)/2, with (a+b)/2 on a,...,b. Grinstead & Snell 6.2 Exercise 11 (p.264, PDF p.272): a number chosen at random from the integers 1,...,n has E(X) = (n+1)/2. On a,...,b (n = b-a+1 values) the shift by a-1 gives (n+1)/2 + a - 1 = (a+b)/2, matching the linked page example 20..29 -> 24.5.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001 and F-002: variance-to-mean ratios recomputed from the Exam C tables (binomial 1-q, Poisson 1, negative binomial failures 1+beta = 1/p) and for the trials form (1-p)/p; discrete uniform mean (n+1)/2 on 1..n per G&S Ex. 11 and (a+b)/2 by shift; example c = 1/10, P(X <= 3) = 0.6 recomputed. Hypergeometric mean nK/N and the CDF definition not re-read this session (carried from the prior pass), hence medium.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 5.1 geometric p.185 (PDF p.193), negative binomial pp.186-187 (PDF pp.194-195), hypergeometric p.193 (PDF p.201); 6.2 Exercise 11 p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15, page image), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:36Z/5c0a
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: additions only; f(k) = P(X>=k) - P(X>=k+1) = F(k) - F(k-1), f(m) = P(X>=m), f(0) = 1 - P(X>=1) re-derived from additivity and the CDF jump identity; no question numbers on page; prior sources still back unchanged content
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 5.1 geometric p.185 (PDF p.193), negative binomial pp.186-187 (PDF pp.194-195), hypergeometric p.193 (PDF p.201); 6.2 Exercise 11 p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15, page image), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §3.2.1 CDF: F_X(x_k) - F_X(x_k - eps) = P_X(x_k), sha256:1684aa6588e7d87737c1d625bd7a606c6f1a6954681ff1a3cd02b084eec1a151 — https://www.probabilitycourse.com/chapter3/3_2_1_cdf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §1.3.2 Axiom 3 (additivity over disjoint events), sha256:f8ea87ae887db4bef1c3ff1b41879371f1573edb8d70c80df361acd52f45fb1d — https://www.probabilitycourse.com/chapter1/1_3_2_probability.php

## [F-003] Moved bullet ends in a colon that now introduces nothing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-11-04T01:06Z/38ca
- date: 2026-11-04
- severity: nit
- status: open
- locus: opening bullets, 'The PMF must satisfy ... = 1:'
- claim: The PMF must satisfy $f(k) \geq 0$ for all $k$ and $\sum_{k} f(k) = 1$:
- evidence: Before 13f4a424 this bullet sat directly above the formula box '> $$P(X = k) = f(k)...$$', which its colon introduced. The restructure moved the bullet below the box, byte-identical, so it is now followed by the next bullet (the CDF definition) and the colon introduces nothing. git diff 13f4a424~1 13f4a424 shows the move.
- source_rank: 4
- proposed_action: Replace the trailing colon with nothing or a full stop when the page is next edited (check the answerability record does not quote the colon first).
- applied: false
- fingerprint: 942ad1f9d50d

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:06Z/38ca
- date: 2026-11-04
- status_set: verified
- confidence: high
- checks_run: diff only: 13f4a424 moves the two opening bullets (PMF definition; PMF conditions) from above the defining formula to below it, byte-identical (checked by byte comparison), and adds an [!idea] card, a collapsed [!tip] and [!warning] card. Move leaves 'The PMF must satisfy ... = 1:' with a colon introducing nothing (F nit). Idea: staircase CDF stepping by f(k), differencing recovers f (Siegrist 2.7). Traps: P(X<3) = F(2), P(X>=3) = 1 - F(2) from F's definition for an integer variable; geometric trials mean 1/p support 1,2,... (G&S p.184, p.227), failures = T - 1 so mean 1/p - 1 = (1-p)/p, support 0,1,... (linearity); Poisson lambda t over an interval of length t (G&S Ex 5.1.11), so lambda/2 for half a year and n*lambda for n years. Tip consistency-checked: 55 exam-p questions tag the page; 'three times as likely' shape in p-029/p-602; payment after the first events in p-216 (pays 1000 for each event after the first two); conditional-probability and joint-table uses present. Links resolve; qc.sh OK.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 5.1 geometric p.185 (PDF p.193), negative binomial pp.186-187 (PDF pp.194-195), hypergeometric p.193 (PDF p.201); 6.2 Exercise 11 p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15, page image), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §3.2.1 CDF: F_X(x_k) - F_X(x_k - eps) = P_X(x_k), sha256:1684aa6588e7d87737c1d625bd7a606c6f1a6954681ff1a3cd02b084eec1a151 — https://www.probabilitycourse.com/chapter3/3_2_1_cdf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §1.3.2 Axiom 3 (additivity over disjoint events), sha256:f8ea87ae887db4bef1c3ff1b41879371f1573edb8d70c80df361acd52f45fb1d — https://www.probabilitycourse.com/chapter1/1_3_2_probability.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 Geometric Distribution p.184 (PDF p.192: T = trials up to and including the first success, P(T=j) = q^{j-1}p, j = 1,2,...); Example 6.2 p.227 (PDF p.235: E(T) = 1/p); §5.1 Exercise 11 p.198-199 (PDF pp.206-207: calls in an interval of length t are Poisson with parameter lambda t), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist (randomservices.org), 2.7 Distribution and Quantile Functions: f(x) = F(x) - F(x^-) for a discrete distribution (the CDF steps by the pmf), HTML fetched 2026-11-04, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables, learning objective and outcomes (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Diff-only re-pass after the concept-page-standard restructure (13f4a424); checker is a different agent from the writer.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/cee2
- date: 2026-11-04
- status_set: verified
- confidence: high
- checks_run: diff only (wording pass, 808e4362): 'stories about what is being counted' moved to an opening bullet as 'each named distribution describes a particular kind of count', same claim; idea card reordered with a concrete opener, staircase/differencing/'at most vs fewer than' claims unchanged; variance-to-mean ratio, geometric conventions and exam-shape bullets split into sentences, values (1/p, (1-p)/p, supports) unchanged. Terminology kept (PMF, CDF). Prior sources unchanged. Open nit F-003 (trailing colon) untouched by this diff, still open.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 5.1 geometric p.185 (PDF p.193), negative binomial pp.186-187 (PDF pp.194-195), hypergeometric p.193 (PDF p.201); 6.2 Exercise 11 p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15, page image), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §3.2.1 CDF: F_X(x_k) - F_X(x_k - eps) = P_X(x_k), sha256:1684aa6588e7d87737c1d625bd7a606c6f1a6954681ff1a3cd02b084eec1a151 — https://www.probabilitycourse.com/chapter3/3_2_1_cdf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-10-30), §1.3.2 Axiom 3 (additivity over disjoint events), sha256:f8ea87ae887db4bef1c3ff1b41879371f1573edb8d70c80df361acd52f45fb1d — https://www.probabilitycourse.com/chapter1/1_3_2_probability.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 Geometric Distribution p.184 (PDF p.192: T = trials up to and including the first success, P(T=j) = q^{j-1}p, j = 1,2,...); Example 6.2 p.227 (PDF p.235: E(T) = 1/p); §5.1 Exercise 11 p.198-199 (PDF pp.206-207: calls in an interval of length t are Poisson with parameter lambda t), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist (randomservices.org), 2.7 Distribution and Quantile Functions: f(x) = F(x) - F(x^-) for a discrete distribution (the CDF steps by the pmf), HTML fetched 2026-11-04, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables, learning objective and outcomes (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Diff-only re-pass after the sentence-rules wording pass (808e4362); checker is a different agent from the writer. No meaning change found.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-11-06T18:01Z/8f44
- date: 2026-11-06
- resolves: F-003
- status: resolved
- note: The rewrite replaced the bullet: it now reads 'A PMF satisfies f(k) >= 0 for every k and sum_k f(k) = 1.' and ends in a full stop; the dangling colon is gone.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:01Z/8f44
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: PMF/CDF definitions and f(k)=F(k)-F(k-1) against Siegrist 2.7; running example recomputed: F = 0.50/0.80/0.95/1.00, E=0.75, E[X^2]=1.35, Var=0.7875, E[100(X-1)+]=25, P(X<=1)=0.80, 1-F(2)=0.05; tail example f = 0.40/0.35/0.15/0.10, E=0.95; f(k)=ck gives c=0.1, P(X<=3)=0.6; identification table means (np, nK/N, 1/p, r/p, lambda, (n+1)/2) against G&S 5.1/6.2; hypergeometric mean 8*5/30=1.33, NB 2/0.1=20; variance-to-mean ratio restricted to the failures form (1/p) with trials ratio (1-p)/p, as F-001 resolved; geometric conventions; Poisson rate over an interval of length t (Siegrist 13.4 P(N_t=n)=e^{-rt}(rt)^n/n!, sums of independent Poissons). Links and media embeds resolve.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 geometric P(T=j)=q^(j-1)p p.185, negative binomial pp.186-187, Poisson as binomial limit p.189, hypergeometric p.193 (PDF pp.193-195, 197, 201); §6.2 Ex. 11 discrete uniform E=(n+1)/2 p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-11-06), 2.7 Distribution and Quantile Functions: for a discrete distribution f(x) = F(x) - F(x^-), sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-11-06), 13.4 The Poisson Distribution: P(N_t=n) = e^{-rt}(rt)^n/n!; modes at a-1 and a for integer a; sum of independent Poissons; N_s given N_t = n is binomial(n, s/t), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 geometric P(T=j) = q^(j-1)p p.185 (PDF p.193); P(T>k) = q^k and memoryless P(T>r+s|T>r) = q^s, also obeyed by the exponential, p.186 (PDF p.194); §6.2 Example 6.19 E(T)=1/p, V(T)=q/p^2 p.262 (PDF p.270), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3); Topic 3 Multivariate Random Variables incl. order statistics (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check after the Exam P teaching-style rewrite; every claim on the page checked, numbers recomputed in python before comparing; checker is a different agent from the writer.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:55Z/43b6
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Definition and f >= 0, sum = 1 (Siegrist 3.1); f(k) = F(k) - F(k-1) and the tail-difference form (Siegrist 3.6). Recomputed first: f(k) = ck gives c = 0.1, P(X <= 3) = 0.6; tail example f = 0.40/0.35/0.15/0.10, E[X] = 0.95; hypergeometric mean 8(5/30) = 1.33, negative binomial trials mean 2/0.1 = 20, Poisson 4. Table means np, nK/N, 1/p, r/p (trials forms, as on Siegrist 11.3/11.4), lambda, (n+1)/2 on 1..n. Trap: Poisson mean scales with the interval, rt (Siegrist 14.4): 2 per half month, 48 per year. Links and figure resolve. Earlier findings F-001 to F-003 stay resolved; the variance-to-mean bullet they concerned is gone from the page.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 3.1 Discrete Distributions: f(x) = P({x}) >= 0, sum over S of f(x) = 1, sha256:5e0c93156553d2ef42ae0822655df7b395f7b555f4e9940c2519be1ad294fc04 — https://www.randomservices.org/random/dist/Discrete.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 3.6 Distribution and Quantile Functions: F(x) = P(X <= x); f(x) = F(x) - F(x^-) for a discrete distribution, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 11.2 The Binomial Distribution: E(Y_n) = np, sha256:223ab179871c6da69d1e68811192935c2f12d9762a62de02336f446dd47b10b9 — https://www.randomservices.org/random/bernoulli/Binomial.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 12.2 The Hypergeometric Distribution: E(Y) = n r/m, sha256:56414fcd41140fbad38e3e39034536cd06144012f8457ed797740bec97e44487 — https://www.randomservices.org/random/urn/Hypergeometric.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 11.3 The Geometric Distribution: E(N) = 1/p, N the trial of the first success, sha256:505e140bf2af5fc070e9d1e4d1e7c49b9ff7b338d87a733deae797ae3ad82178 — https://www.randomservices.org/random/bernoulli/Geometric.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 11.4 The Negative Binomial Distribution: E(V_k) = k/p, V_k the trial of the k-th success, sha256:090f2543374cd589ff963f4addb35f897d0bd1c0c8ff5c08cc7086f659858916 — https://www.randomservices.org/random/bernoulli/NegativeBinomial.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: P(N_t = n) = e^{-rt}(rt)^n/n!, E(N_t) = rt, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §6.2 Exercise 11: X uniform on 1..n has E(X) = (n+1)/2 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check after the short concept-shape rewrite; every number recomputed in python (scipy) before comparing with the page; checker is a different agent from the writer.
