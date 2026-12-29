---
target: Concepts/Joint Probability Function.md
created: 2026-09-28
---

## [F-001] Conditional described as fixing one variable, without renormalising
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- severity: minor
- status: open
- locus: bullet list, line 20
- claim: [[Conditional Probability Function]]s are obtained by fixing one variable
- evidence: Pishro-Nik §5.2.3 gives the conditional as the joint divided by the marginal of the conditioning variable, f_X|Y(x|y) = f_XY(x,y)/f_Y(y), from P(A|B) = P(A∩B)/P(B) with P(B) > 0; the linked page Conditional Probability Function gives the same discrete form. Fixing Y=1 in the example table on this page gives the slice (0.20, 0.10), which sums to 0.30, not 1; the conditional pmf of X given Y=1 is (2/3, 1/3). The bullet omits the division by p_Y(y), so a student reading it would take p(x,1) itself as the conditional.
- source_rank: 3
- proposed_action: Reword to: obtained by fixing one variable and dividing by its marginal, p_{X|Y}(x|y) = p(x,y)/p_Y(y).
- applied: false
- fingerprint: 62b0d109b750

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: p(x,y)=P(X=x,Y=y), p>=0 and double sum = 1: MIT 7a §3.1 p.2; marginals by summing out: MIT 7a §3.7 p.7 and SOA Q244 official solution (marginal by adding columns); example recomputed before reading the answer: table sums to 1.00, P(X=1,Y=1)=0.10, P(X=1)=0.30, agrees; discrete-only framing matches syllabus outcome a); links resolve; open minor F-001 (conditional bullet omits renormalisation) does not affect a formula
- sources_checked: Orloff & Bloom, MIT OCW 18.05 Introduction to Probability and Statistics (Spring 2022), Reading 7a: Joint Distributions, Independence — §3.1 joint pmf properties p.2, §3.2 joint pdf properties and constant-density area rule p.3, §3.4 joint cdf and f = d2F/dxdy p.5, §3.5 cdf properties p.6, §3.7 marginal pmf p.7, §3.8 marginal pdf p.8, §4 independence and Ex. 13 pp.9-10, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; SOA Exam P Sample Solutions (Aug 2026 revision), Q244 (marginal by adding columns, PDF p.72), Q239 (discrete joint cdf, PDF p.71), Q410 (discrete joint cdf, PDF p.115), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.2.3 Conditioning and Independence (P(A|B)=P(A∩B)/P(B); f_X|Y = f_XY/f_Y; independence gives f_X|Y = f_X), web page as fetched 2026-09-28, sha256:440ec280d6efdc0929cc844b4e80449f095eeb361179491311b023da88395b95 — https://www.probabilitycourse.com/chapter5/5_2_3_conditioning_independence.php; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [F-001/R] Conditional now divides by the marginal
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- resolves: F-001
- status: resolved
- note: Bullet now reads: fixing one variable and dividing by its marginal, p_X|Y(x|y) = p(x,y)/p_Y(y) for p_Y(y) > 0, as Pishro-Nik §5.2.3 gives the discrete conditional PMF P_X|Y(x_i|y_j) = P_XY(x_i,y_j)/P_Y(y_j). Example answer adds the conditional from the table: P(X=1|Y=1) = 0.10/0.30 = 1/3 and P(X=0|Y=1) = 2/3 (recomputed).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T02:59Z/919b
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Re-verified after resolving F-001: definition and properties (Pishro-Nik §5.1.1), marginals by summing out (Q244), conditional as joint over marginal (Pishro-Nik §5.2.3). Example recomputed: table sums to 1; P(X=1)=0.30; P(X=1|Y=1)=1/3.
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.1.1 Joint Probability Mass Function (sum of the joint PMF over its range = 1; marginal PMF), web page as fetched 2026-09-28, sha256:29a5a73be1d726200cac31415dba2c0cd3ec0184d5f6f81d333ac195ab3a707a — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.2.3 Conditioning and Independence (discrete conditional PMF P_X|Y = P_XY/P_Y), web page as fetched 2026-09-28, sha256:a87cccc76b2d0a5139f26cd6a59fa1aac41b982e3e3d2d16bb353b9c41dac04c — https://www.probabilitycourse.com/chapter5/5_2_3_conditioning_independence.php; SOA Exam P Sample Solutions (Aug 2026 revision), Q244 (marginal by adding columns, PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-30T18:36Z/7439
- date: 2026-10-30
- status_set: verified
- confidence: medium
- checks_run: Diff against 0287511f read in full: additions only, no prior sentence changed; earlier content and its prior sources (re-cited) unchanged; new wiki-links resolve; LaTeX balanced; no question numbers, scenario or wording on the page (compared with the items' question files). Event sum P((X,Y) in A) (Pishro-Nik 5.1.1 verbatim); table reading and P(X+Y=s) = sum_x p(x,s-x) are that formula for the events named; p(x,s-x) = p_X(x)p(s-x|x) and P(X=x|X+Y=s) = p(x,s-x)/P(X+Y=s) from the conditional PMF definition (5.2.3). Multinomial PMF, ordering count, k=2 binomial and marginal binomial (Siegrist 11.5); k=3 form substituted; E[N_i]=np_i and P(N_i>=1)=1-(1-p_i)^n are the binomial mean and complement of P(N_i=0).
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.1.1 Joint Probability Mass Function (sum of the joint PMF over its range = 1; marginal PMF), web page as fetched 2026-09-28, sha256:29a5a73be1d726200cac31415dba2c0cd3ec0184d5f6f81d333ac195ab3a707a — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.2.3 Conditioning and Independence (discrete conditional PMF P_X|Y = P_XY/P_Y), web page as fetched 2026-09-28, sha256:a87cccc76b2d0a5139f26cd6a59fa1aac41b982e3e3d2d16bb353b9c41dac04c — https://www.probabilitycourse.com/chapter5/5_2_3_conditioning_independence.php; SOA Exam P Sample Solutions (Aug 2026 revision), Q244 (marginal by adding columns, PDF p.72), sha256:efade84ea0ba886e00f07be817c94eae33d3b2ec5ca378e6cad4b74d77136135 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-solutions.pdf; SOA, Probability Exam (Exam P) Syllabus, November 2026, Topic 3 Multivariate Random Variables, learning objective and outcomes a)-i), PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF: P((X,Y) in A) = sum of P_XY over (A cap R_XY); R_XY taken as R_X x R_Y with some P_XY zero; marginal PMF eq. (5.1), HTML fetched 2026-10-30, sha256:eeadad2f381a4b909be811c27c4f8b6e9e85b96678a9fa9a25bf57ade8bfbabf — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.2.3 Conditioning and Independence: f_{X|A}(x) = f_X(x)/P(A) on A, conditional expectation as the integral against f_{X|A}; independent X, Y have f_XY = f_X f_Y and E[g(X)h(Y)] = E[g(X)]E[h(Y)], HTML fetched 2026-10-30, sha256:b9e764e0b2adb7b888334dd58ee563d47c9c6cd66bd666fa4fa24c7d5e3b32a4 — https://www.probabilitycourse.com/chapter5/5_2_3_conditioning_independence.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 11.5 The Multinomial Distribution: each sequence with outcome i occurring j_i times has probability p_1^{j_1}...p_k^{j_k}, the number of such sequences is the multinomial coefficient; generalizes Bernoulli trials (k = 2); Y_i is binomial with parameters n and p_i, HTML fetched 2026-10-30, sha256:eee1779c2c22be3a73f51f9149c846395c8ba2cbe8609433afd865b3c9a50e2e — https://www.randomservices.org/random/bernoulli/Multinomial.html
- note: Re-passed after the Exam P G8 additions (w6); new passages checked against the cited open sources and the short derivations re-done.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T01:07Z/3baf
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (b578a615): idea card (marginal sums a row/column; conditional divides by the slice total, the known value as the new sample space) read in G&S §4.1; four traps checked — restricted support recomputed in code for c(x+2y), x<=y on 0..3 (restricted c=1/50, full rectangle 1/72, too small), conditional divides by p_Y(y), independence needs every cell (G&S Def. 4.4, Orloff 7a §4), four-term CDF differencing read in Pishro-Nik §5.1.2 and checked in code on a random 3x3 pmf; exam bullets consistency-checked against Exam P syllabus Topic 3 a-e and the 37 exam-p questions tagged to the page (p-169 c(x+2y), p-574 missing entries, p-449 joint CDF table, p-031 multinomial); earlier content unchanged
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability, E taken as the new sample space (p.133, PDF p.141); Def. 4.4 independence: joint = product of marginals for any choice of values (p.143, PDF p.151), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §4 independence, p(x_i,y_j) = p_X(x_i)p_Y(y_j), Ex. 12 cell-by-cell check (pp.9-10), sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.1.2 Joint CDF, P(x1<X<=x2, y1<Y<=y2) = F(x2,y2) - F(x1,y2) - F(x2,y1) + F(x1,y1), sha256:646c853a86eef7a2b0def6d7492b5deecc3c3e8bd6743391eeff0209bf1b2880 — https://www.probabilitycourse.com/chapter5/5_1_2_joint_cdf.php; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), learning outcomes a-e (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Diff-only re-pass after the concept-page restructure (writer: another agent); no findings.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-04T04:24Z/40e5
- date: 2026-11-04
- status_set: verified
- confidence: medium
- checks_run: diff only (wording pass, 94c30f2a): marginal bullet 'summing the joint PMF over the other variable' = 'summing out one variable'; [[Marginal Probability Function|...]] alias resolves; idea card's new opening (sum = 3 example) and 'probability of any event is the sum of the cells in that event' restate the page's unchanged events bullet; conditional = row/column as the whole sample space per G&S §4.1 (E as new sample space); example answer numbers unchanged (0.10, 0.20+0.10 = 0.30, 1/3); tip, CDF-differencing and independence traps reworded with no fact, number or formula changed; 'too small, so every probability calculated from it is wrong' = prior meaning
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 conditional probability, E taken as the new sample space (p.133, PDF p.141); Def. 4.4 independence: joint = product of marginals for any choice of values (p.143, PDF p.151), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §4 independence, p(x_i,y_j) = p_X(x_i)p_Y(y_j), Ex. 12 cell-by-cell check (pp.9-10), sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.1.2 Joint CDF, P(x1<X<=x2, y1<Y<=y2) = F(x2,y2) - F(x1,y2) - F(x2,y1) + F(x1,y1), sha256:646c853a86eef7a2b0def6d7492b5deecc3c3e8bd6743391eeff0209bf1b2880 — https://www.probabilitycourse.com/chapter5/5_1_2_joint_cdf.php; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), learning outcomes a-e (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Wording pass: meaning unchanged; no findings.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:00Z/29d9
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Recomputed in python: event sums 0.35, 0.50, 0.30; distribution of X+Y (0.30, 0.35, 0.25, 0.10); P(X=1|Y=1)=4/7; P(X=1|X+Y=2)=0.80; c=1/12 on x<=y vs 1/18 on the square; Try-its 0.10/0.30/1/3, c=1/14 and 5/9, P(S=2)=0.21 and 0.5714. Formulas (event as sum of cells, marginal, conditional = joint/marginal, multinomial PMF and binomial marginals, four-term cell recovery) against Pishro-Nik 5.1.1/5.2.2, MIT 7a, Siegrist Conditional and Multinomial, G&S Def 4.4. Links resolve.
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF: P((X,Y) in A) = sum of P_XY over A; marginal PMFs by summing, HTML fetched 2026-11-06, sha256:25ee67175334059751c65c27c7c49c0d7bbd0d30063358dd957815fe58fa6779 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.1 joint pmf properties p.2; §3.7 marginal pmf by summing rows/columns p.7; §4 independence cell by cell, Ex. 12 pp.9-10, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Def. 4.4 independence: joint = product of marginals for any choice of values (PDF p.151), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.5 Conditional Distributions: g(x|y) = f(x,y)/h(y) for fixed y; the denominator is the normalizing constant, HTML fetched 2026-11-06, sha256:ad76250f09b0c4438869894ebb75a07a5cf0465944d7b5ff2b3c270fcc3b369e — https://www.randomservices.org/random/dist/Conditional.html; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.2.2 Joint CDF: F_X(x) = F(x,inf); F(inf,inf) = 1; F(-inf,y) = F(x,-inf) = 0; rectangle rule F(x2,y2) - F(x1,y2) - F(x2,y1) + F(x1,y1); independence gives F = F_X F_Y; f = d2F/dxdy, HTML fetched 2026-11-06, sha256:e13e9b9b4648413fda67c6474c945f7a80b9cbced541aae04663da2c8af8829e — https://www.probabilitycourse.com/chapter5/5_2_2_joint_cdf.php; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Multinomial Distribution: joint PMF with multinomial coefficient; each Y_i ~ Binomial(n, p_i), HTML fetched 2026-11-06, sha256:eee1779c2c22be3a73f51f9149c846395c8ba2cbe8609433afd865b3c9a50e2e — https://www.randomservices.org/random/bernoulli/Multinomial.html; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 outcomes a-b (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Re-check of the rewritten page (teaching-style rewrite). Every claim and number checked; all prior findings remain closed.

## [C-007] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T02:58Z/33e2
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: Full re-check. Recomputed: f(1,1) = 0.1; table sums to 1; P(X+Y >= 2) = 0.35; P(X+Y = 2) = 0.25; support x <= y sums x+y to 12 (c = 1/12) vs 18 over all nine pairs. P(X+Y = s) and the difference rule are the event-sum formula of Pishro-Nik §5.1.1 applied to {x + y = s}; product for independent pairs from §5.1.3. Aggregate-loss sentence against Loss Data Analytics S_N. Source cache reused (same sha256 as the November pass for MIT 18.05 and Siegrist pages; probabilitycourse.com pages re-fetched with new hashes, a dynamic page). No SOA sample question is cited here, so the 2026-05 re-issue of the sample PDFs does not bear on this pass. All wiki-links and section anchors resolve; $$ balanced.
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF, sum over R_XY = 1; P((X,Y) in A) = sum of P_XY over A; marginal PMFs by summing, HTML fetched 2026-12-19, sha256:1ef5f5f4c0bc086a2d3a4687102fd27b39321d932d9a87e062ddcb286a5ab801 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.3 Conditioning and Independence, conditional PMF P_X|Y = P_XY/P_Y; independence gives product, HTML fetched 2026-12-19, sha256:150b7cd11102c665a7cf5bf0086fdcb1aae0fd06d5630615b454ef04d9135b79 — https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.1 joint pmf properties 0 <= p <= 1 and double sum 1, p.2; §3.7 marginals as row and column sums, p.7, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Frees et al., Loss Data Analytics (OpenActTexts), Ch. 5 Aggregate Loss Models, §5.1/5.3 collective risk model S_N = X_1 + ... + X_N, HTML fetched 2026-12-19, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-check of the page as rewritten into the short concept shape; every definition, formula and number checked against sources read this session. No findings.

## [C-008] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/ccd3
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Diff re-pass: the added motivation card. With P(A) = P(B) = 0.40, P(A and B) lies between max(0, 0.80 - 1) = 0 and 0.40 (Bonferroni and the increasing property, Siegrist). Whole page read.
- sources_checked: Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.1 Joint PMF, sum over R_XY = 1; P((X,Y) in A) = sum of P_XY over A; marginal PMFs by summing, HTML fetched 2026-12-19, sha256:1ef5f5f4c0bc086a2d3a4687102fd27b39321d932d9a87e062ddcb286a5ab801 — https://www.probabilitycourse.com/chapter5/5_1_1_joint_pmf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §5.1.3 Conditioning and Independence, conditional PMF P_X|Y = P_XY/P_Y; independence gives product, HTML fetched 2026-12-19, sha256:150b7cd11102c665a7cf5bf0086fdcb1aae0fd06d5630615b454ef04d9135b79 — https://www.probabilitycourse.com/chapter5/5_1_3_conditioning_independence.php; Orloff & Bloom, MIT OCW 18.05 (Spring 2022), Reading 7a: Joint Distributions, Independence, §3.1 joint pmf properties 0 <= p <= 1 and double sum 1, p.2; §3.7 marginals as row and column sums, p.7, sha256:12cf136bbcbef819e1a2530cbfcf15ea06ae83ec4f9ce6c0f6186c87b01d09f4 — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-a.pdf; Frees et al., Loss Data Analytics (OpenActTexts), Ch. 5 Aggregate Loss Models, §5.1/5.3 collective risk model S_N = X_1 + ... + X_N, HTML fetched 2026-12-19, sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html; SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Siegrist (randomservices.org), Probability Measure, increasing property and Bonferroni's inequality: bounds on the probability of an intersection, sha256:381bc53d4a8e0bf0259a5ce1093eb2d759a56e205c38c362ddb3b1a03879c7e6 — https://www.randomservices.org/random/prob/Probability.html
- note: Added card checked against sources read this session. No findings.
