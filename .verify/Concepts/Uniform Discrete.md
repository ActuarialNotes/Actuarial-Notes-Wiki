---
target: Concepts/Uniform Discrete.md
created: 2026-09-28
---

## [F-001] Deductible example says a deductible of 4 removes 3.4, more than the 4
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: major
- status: open
- locus: example Deductible Applied to a Discrete Uniform Loss, closing sentence, line 45
- claim: the deductible removes 3.4, more than the 4 it nominally withholds, because it also zeroes out the four smallest losses entirely.
- evidence: Recomputed before reading: E[X]=5.5, E[Y]=E[(X-4)+]=21/10=2.1 (agrees with the page), so the amount removed is E[X]-E[Y]=E[min(X,4)]=(1+2+3+4x7)/10=3.4. 3.4 is less than 4, not more. Every loss has at most the deductible withheld: a loss below it has only its own amount withheld (Anderson & Brown, Risk and Insurance, SOA P-21-05, Deductibles section: if the loss is less than 500 the insurer will not pay; a loss of 2000 pays 1500). So the mean amount removed can never exceed the deductible, and zeroing out the small losses is why it falls below 4, not above. Rank-5 arithmetic falsifies the sentence; the 2.1 result survives.
- source_rank: 1
- proposed_action: Replace the clause more than the 4 it nominally withholds, because it also zeroes out the four smallest losses entirely with a statement that the removed amount E[min(X,4)] = 3.4 is less than 4 because losses of 1 to 3 lose only their own amount.
- applied: false
- fingerprint: 7ae8c56db57c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: pmf 1/n on 1..n; E=(n+1)/2, Var=(n^2-1)/12 (G&S Ex 6.2.11); general range {a..b}: n=b-a+1, E=(a+b)/2, Var=(n^2-1)/12 by shift invariance (G&S Ex 6.2.10a); die example recomputed: 3.5, 35/12=2.9167 (agrees; G&S p.261); deductible example recomputed: E[Y]=2.1 (agrees), closing sentence wrong -> F-001; range 20..29 recomputed: 24.5, 99/12=8.25 (agrees); continuous-uniform comparison: 25/12=2.083 recomputed, but the (b-a)^2/12 formula itself was not checked against a source this session (it belongs to Uniform Continuous Distribution); link and figure embed exist
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 6.2 Exercise 11: X chosen at random from 1..n has E(X)=(n+1)/2, V(X)=(n-1)(n+1)/12, and Exercise 10(a) D(X+c)=D(X), p.264 (PDF p.272); die mean 7/2 and variance 35/12 p.261 (PDF p.269), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), Deductibles section, sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf
- note: Formulas for the discrete uniform agree with G&S; open major F-001 on the deductible example prose (result 2.1 is correct). The continuous-uniform variance cited for contrast was not source-checked this session.

## [F-001/R] Deductible remark corrected: 3.4 is less than the deductible of 4
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Closing sentence now states the deductible removes E[min(X,4)] = (1+2+3+4x7)/10 = 3.4 on average, less than the full 4, because a loss of 1, 2 or 3 is withheld only up to its own amount. Recomputed: E[X] = 5.5, E[(X-4)+] = 21/10 = 2.1, 5.5 - 2.1 = 3.4. Anderson & Brown, P-21-05, Deductibles section (PDF p.7): a loss below the deductible is not paid, and a loss of 2000 with a 500 deductible pays 1500, so no loss has more than the deductible withheld.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001: mean and variance on 1..n against G&S Ex. 11; die 3.5 and 35/12, range 20..29 mean 24.5 and variance 99/12 = 8.25, deductible example 2.1 and removed amount 3.4 all recomputed. The continuous-uniform variance comparison (25/12) was not re-read against its source this session, hence medium.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), 6.2 Exercise 11: X chosen at random from 1..n has E(X) = (n+1)/2, V(X) = (n-1)(n+1)/12, p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), Deductibles section (PDF p.7), sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:01Z/8f44
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: pmf 1/n, E=(n+1)/2, Var=(n^2-1)/12 (G&S Ex. 6.2.11); general range (a+b)/2 and (n^2-1)/12 for unit spacing (Siegrist 5.22); continuous (b-a)^2/12 (Siegrist 5.21); die-settlement example 3.5, 91/6, 35/12, E[10N^2+50N]=326.67, shift to 11..16 mean 13.5; 25/12 continuous comparison; deductible example E[(X-4)+]=2.1 and E[X^4]=3.4 (P-21-05 deductible definition); 20..29: 24.5 and 8.25.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §6.2 Exercise 11: X chosen at random from 1..n has E(X) = (n+1)/2 and V(X) = (n-1)(n+1)/12; sum of squares n(n+1)(2n+1)/6, p.264 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-11-06), 5.22 Discrete Uniform Distributions: on {a, a+h, ..., b}, E(X) = (a+b)/2, var(X) = (n^2-1)h^2/12, sha256:a506d04abf9a8a26ebb000acde57d76a97462be43e855e92c983e6f2d09cbac2 — https://www.randomservices.org/random/special/UniformDiscrete.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-11-06), 5.21 The Uniform Distribution on an Interval: E(X) = (a+b)/2, var(X) = (b-a)^2/12, sha256:8e9ed89d801bc2780eab168757688e254a9484275e8d068c1fd000bf625c8558 — https://www.randomservices.org/random/special/UniformContinuous.html; Anderson & Brown, Risk and Insurance (SOA study note P-21-05, 2005), VI Limits on Policy Benefits, Deductibles (PDF p.7): nothing paid on a loss below the deductible, the excess paid above it, sha256:1cb44e7f9ee240a9a0597a89dbf3a055ab70d07a8739132c75440051ee655922 — https://www.soa.org/globalassets/assets/files/edu/P-21-05.pdf
- note: Full re-check after the Exam P teaching-style rewrite; every claim on the page checked, numbers recomputed in python before comparing; checker is a different agent from the writer.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:55Z/43b6
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Recomputed first: P(die >= 5) = 2/6; die mean 3.5, variance 35/12 = 2.9167; 20..29: n = 10, mean 24.5, variance 8.25 (numpy var of 20..29 = 8.25); deductible 4 on 1..10: (1+...+6)/10 = 2.1; trap (6-1)^2/12 = 25/12 against 35/12. Formulas against Siegrist 5.22 (shift of the standard form by 1 gives (n+1)/2) and G&S Ex. 6.2.11; adding a constant leaves the variance (Siegrist 4.3); continuous formula (b-a)^2/12 (Siegrist 5.21). Links and figure resolve.
- sources_checked: Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.22 Discrete Uniform Distributions: pdf 1/n; standard form on {0..n-1} E = (n-1)/2, var = (n^2-1)/12; on a..b E = (a+b)/2, var = (n^2-1)h^2/12, sha256:a506d04abf9a8a26ebb000acde57d76a97462be43e855e92c983e6f2d09cbac2 — https://www.randomservices.org/random/special/UniformDiscrete.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 5.21 The Uniform Distribution on an Interval: var = (b-a)^2/12, sha256:8e9ed89d801bc2780eab168757688e254a9484275e8d068c1fd000bf625c8558 — https://www.randomservices.org/random/special/UniformContinuous.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, HTML fetched 2026-12-19), 4.3 Variance: var(a + bX) = b^2 var(X), sha256:f0c1c5b0b4846e96d07f956599d1a428069c9402f2481a9e9ab3d6ca123f02bf — https://www.randomservices.org/random/expect/Variance.html; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §6.2 Exercise 11: X uniform on 1..n has E(X) = (n+1)/2, V(X) = (n-1)(n+1)/12 (PDF p.272), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf
- note: Full re-check after the short concept-shape rewrite; every number recomputed in python (scipy) before comparing with the page; checker is a different agent from the writer.
