---
target: Concepts/Poisson Distribution.md
created: 2026-09-28
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: high
- checks_run: pmf e^-lambda lambda^k/k!, k=0,1,... (Exam C B.2.1.1); E=Var=lambda (Exam C; G&S p.263); binomial limit np=lambda (G&S p.263); claim-count usage (14 SOA sample questions pair Poisson with claim counts; Exam C (a,b,0) frequency class); same lambda parameterisation as the Loss Models table used by Exam MAS-I, so no CAS/SOA difference; example recomputed before reading: e^-3 = 0.049787 -> 0.0498, about 5% (agrees); media embeds exist
- sources_checked: SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 6.2 Poisson as the limit of binomial with n to infinity, p to 0, np = lambda fixed, and variance lambda, p.263 (PDF p.271), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Questions (Aug 2026 revision), 14 questions modelling claim counts as Poisson, sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:36Z/5c0a
- date: 2026-10-30
- status_set: verified
- confidence: high
- checks_run: additions only; lambda = -ln P(X=0) from pmf and ln as inverse of exp; even/odd sums re-derived: (e^l + e^-l)/2 = cosh l, e^-l cosh l = (1+e^-2l)/2, odd = (1-e^-2l)/2, against OpenStax Maclaurin series and cosh definition; no question numbers on page (p-613/p-434 ratios not transcribed); prior sources still back unchanged content
- sources_checked: SOA, Tables for Exam C (Fall 2009), Appendix B.2 (a,b,0) class: B.2.1.1 Poisson (PDF p.14); B.2.1.2 geometric, B.2.1.3 binomial, B.2.1.4 negative binomial (PDF p.15), sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 6.2 Poisson as the limit of binomial with n to infinity, p to 0, np = lambda fixed, and variance lambda, p.263 (PDF p.271), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; SOA Exam P Sample Questions (Aug 2026 revision), 14 questions modelling claim counts as Poisson, sha256:e47245963f7d2c1c4f8cc5ff1baf2090542d923ac47cbeb27d1f657ac51bf5f0 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 eq. 5.2 Poisson pmf, P(X=0) ~ e^-lambda, p.189 (PDF p.197), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; OpenStax Calculus Volume 2 (HTML fetched 2026-10-30), §6.3 Taylor and Maclaurin Series, Example 6.16: Maclaurin series of e^x = sum x^n/n!, converging for all x, sha256:d31b601074d1b8cc7241191e2d4ec581e3524ae4ec5907a6c500f2ad4683f9dd — https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series; OpenStax Calculus Volume 1 (HTML fetched 2026-10-30), §1.5 Exponential and Logarithmic Functions: natural log as inverse of e^x; Hyperbolic Functions, cosh x = (e^x + e^-x)/2, sha256:bb31120fbd3eefab30afe72f26fb353e84b3d34084c59d0f8b0521d1b4703113 — https://openstax.org/books/calculus-volume-1/pages/1-5-exponential-and-logarithmic-functions

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:01Z/8f44
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: pmf, E=Var=lambda (G&S 5.1, 6.2); table lambda=3 recomputed (0.0498/0.1494/0.2240/0.2240/0.1680/0.1008), modes 2 and 3 (Siegrist 13.4: modes a-1 and a for integer a), recursion lambda/k; P(X>=2)=1-4e^-3=0.8009; lambda=-ln 0.05=2.996; half-as-likely zero: 2+ln2=2.69; binomial limit (G&S p.189, p.263): Bin(200,0.01) P>=2 0.5954 vs Poisson 0.5940; even/odd (1±e^{-2 lambda})/2 from the e^x series (OpenStax 6.3), 0.5012 for lambda=3, checked by direct summation.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 Poisson as limit of binomial with np = lambda, b(n,p,k)/b(n,p,k-1) ~ lambda/k, eq. 5.2 p.189 (PDF p.197); §6.2 Poisson variance lambda p.263 (PDF p.271), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-11-06), 13.4 The Poisson Distribution: P(N_t=n) = e^{-rt}(rt)^n/n!; modes at a-1 and a for integer a; sum of independent Poissons; N_s given N_t = n is binomial(n, s/t), sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; OpenStax Calculus Volume 2 (HTML fetched 2026-11-06), §6.3 Example 6.16: Maclaurin series of e^x = sum x^n/n!, all x, sha256:d31b601074d1b8cc7241191e2d4ec581e3524ae4ec5907a6c500f2ad4683f9dd — https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series; OpenStax Calculus Volume 1 (HTML fetched 2026-11-06), §1.5 natural log as the inverse of e^x, sha256:bb31120fbd3eefab30afe72f26fb353e84b3d34084c59d0f8b0521d1b4703113 — https://openstax.org/books/calculus-volume-1/pages/1-5-exponential-and-logarithmic-functions
- note: Full re-check after the Exam P teaching-style rewrite; every claim on the page checked, numbers recomputed in python before comparing; checker is a different agent from the writer.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:55Z/43b6
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Recomputed first (scipy): e^-3 = 0.0498, 3e^-3 = 0.1494, P(X >= 2) = 0.8009; e^-4 = 0.0183; pmf for mean 3, k = 0..5: 0.0498/0.1494/0.2240/0.2240/0.1680/0.1008, modes 2 and 3; -ln 0.05 = 2.996 (3.00); lambda^2/2 = lambda^4/8 gives lambda = 2; 2 + ln 2 = 2.693; e^-1 = 0.3679; (1 + e^-2)/2 = 0.5677; 1 - 3e^-2 = 0.5940, exact binomial(200, 0.01) P(X >= 2) = 0.5954. Statements against Siegrist 14.4 (pmf, mean = variance, mode rule, sums, conditional binomial with p = lambda_1/(lambda_1+lambda_2) as s/t with a = rs, b = r(t-s), count over t units has mean rt, binomial limit), 14.5 (thinning, mean lambda p) and 4.6 (even count). Links and media resolve.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.4 The Poisson Distribution: pmf e^{-a}a^n/n!; g(n-1) < g(n) iff n < a; single mode floor(a), modes a-1 and a for whole a; E = var = rt; sums of independent Poissons; P(N_s = k | N_t = n) binomial(n, s/t); infinitely divisible; binomial(n, p_n) to Poisson(a) when np_n -> a; normal rule of thumb, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 14.5 Thinning and Combining: type-1 points form a Poisson process with rate pr, sha256:e07aab3aa8206236541466f57719dcdce9fdf7f1f21a9dd5357d89034cf623ba — https://www.randomservices.org/random/poisson/Splitting.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 4.6 Generating Functions: P(N even) = [1 + P(-1)]/2; Poisson P(N even) = (1 + e^{-2a})/2, sha256:40fa48baaa2d9caa1ce28569da70af31c2cf65cd86f0fe091974481ad6a2b625 — https://www.randomservices.org/random/expect/Generating.html; SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 Univariate Random Variables (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check after the short concept-shape rewrite; every number recomputed in python (scipy) before comparing with the page; checker is a different agent from the writer.
