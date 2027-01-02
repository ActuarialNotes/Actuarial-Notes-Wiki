---
target: Concepts/Probability Density Function (PDF).md
created: 2026-09-27
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- status_set: verified
- confidence: high
- checks_run: P(a <= X <= b) = integral of f against G&S Def 2.1 and MIT 5b p.2; f >= 0 and total integral 1 against Pishro-Nik §4.1.1; P(X = x) = 0 from G&S Def 2.1 with a = b; example recomputed before reading the answer: integral of 3x^2 over (0.5, 1) = 1 - 0.125 = 0.875 (agrees). Figure embed exists (generated, not reviewed); LaTeX well formed.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Definition 2.1 density: P(a <= X <= b) = integral of f from a to b for all a, b (PDF p.67), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; MIT OCW 18.05 (Orloff & Bloom, Spring 2022), Reading 5b: Continuous Random Variables, definition of a continuous random variable (PDF p.2), pdf values greater than 1 (PDF p.4), sha256:3b4e14112eca532d9d03de273fdc40d27e6cf241681aabf012a49837640c2e5b — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class05-prep-b.pdf; , §4.1.1 Probability Density Function (f_X >= 0; integral over the line = 1), sha256:77567b0ea0bf96cec488fc7ecd8efb3256cfe1bd35dc9d9e8178f6eaeaf80803 — https://www.probabilitycourse.com/chapter4/4_1_1_pdf.php; SOA Probability Exam syllabus, November 2026, Topic 2 learning outcomes a, e, f and Topic 3 learning outcomes a-e, g (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-27T19:59Z/bfa2
- date: 2026-09-27
- status_set: verified
- confidence: high
- checks_run: P(a <= X <= b) = integral of f against G&S Def 2.1 and MIT 5b p.2; f >= 0 and total integral 1 against Pishro-Nik §4.1.1; P(X = x) = 0 from G&S Def 2.1 with a = b; example recomputed before reading the answer: integral of 3x^2 over (0.5, 1) = 1 - 0.125 = 0.875 (agrees). Figure embed exists (generated, not reviewed); LaTeX well formed.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), Definition 2.1 density: P(a <= X <= b) = integral of f from a to b for all a, b (PDF p.67), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; MIT OCW 18.05 (Orloff & Bloom, Spring 2022), Reading 5b: Continuous Random Variables, definition of a continuous random variable (PDF p.2), pdf values greater than 1 (PDF p.4), sha256:3b4e14112eca532d9d03de273fdc40d27e6cf241681aabf012a49837640c2e5b — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class05-prep-b.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, HTML fetched 2026-09-27), §4.1.1 Probability Density Function (f_X >= 0; integral over the line = 1), sha256:77567b0ea0bf96cec488fc7ecd8efb3256cfe1bd35dc9d9e8178f6eaeaf80803 — https://www.probabilitycourse.com/chapter4/4_1_1_pdf.php; SOA Probability Exam syllabus, November 2026, Topic 2 learning outcomes a, e, f and Topic 3 learning outcomes a-e, g (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-11-06T18:05Z/9825
- date: 2026-11-06
- status_set: verified
- confidence: high
- checks_run: Definition, nonnegativity, total area 1, f=F' (MIT 5b, PN 4.1.1); probability per unit (PN 4.1.1). Running example recomputed: int x(3-x) on (0,3)=4.5, c=2/9; P(X<=1)=7/27=0.259; f at .5,1,1.5,2,2.5 = .278,.444,.5,.444,.278; mode 1.5 = density maximum (Siegrist 2.4); symmetric about 1.5 so mean 1.5 (Siegrist 4.1, recomputed 1.5); f*h=0.05. Units: f_Y(y)=10 f_X(10y) = Siegrist 3.7 location-scale density with b=1/10; peak 5. F(x)=x^2/3-2x^3/27, F(1)=7/27, F(3)=1. Try-its: 0.875; piecewise c=2/3, P(T>1.5)=1/3; f=x e^-x, mode 1, e^-1=0.368, gamma alpha=2 theta=1 per LM A.3.2.1 density (all agree). Links and embed resolve.
- sources_checked: MIT OCW 18.05 (Orloff & Bloom, Spring 2022), Reading 5b, Definition of a continuous random variable by a pdf (PDF p.2), sha256:3b4e14112eca532d9d03de273fdc40d27e6cf241681aabf012a49837640c2e5b — https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class05-prep-b.pdf; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, fetched 2026-11-06), §4.1.1 PDF: f=F' where differentiable; probability per unit length; P(x<X<=x+d)~f(x)d; F=int f; int f=1, sha256:02e4d8947edff66799161896805adc05409f35f8774c1c912f5c5102b47cb3fd — https://www.probabilitycourse.com/chapter4/4_1_1_pdf.php; Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com, fetched 2026-11-06), §4.1.0: continuous CDF has no jumps; P(X=x)=0; < and <= agree, sha256:c2345faca7920d0c2971d4cc039c129b803ecb6d3f121ea89683da5cab5ece5b — https://www.probabilitycourse.com/chapter4/4_1_0_continuous_random_vars_distributions.php; Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL version), §2.2 p.60 (PDF p.68): f(x) is not the probability of x; f(3/4)=3/2 > 1 cannot be a probability, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, fetched 2026-11-06), 2.4 Continuous distributions: mode = value maximizing the density, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, fetched 2026-11-06), 3.7 Transformations: density of a + bX is f((y-a)/b)/|b|, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org, fetched 2026-11-06), 4.1 Expected value: definitions (discrete, continuous, mixed), may not exist, change of variables, increasing property P(X<=Y)=1, symmetry -> E(X)=a, independence E(XY)=E(X)E(Y), E(X|A) via conditional density, sha256:3228c869ff2a03804690236fc072d1cf7bd9b040855c67156791b50e7d3cfba9 — https://www.randomservices.org/random/expect/Properties.html; SOA Exam C tables (Loss Models 3rd ed. Appendix A excerpts), A.2.3.1 Pareto (E[X^k] for -1<k<alpha, no M(t)) PDF p.8; A.3.2.1 Gamma (M(t)=(1-theta t)^-alpha, t<1/theta; E[X^k]) PDF p.9; A.3.3.1 Exponential (M(t), E[X^k]=theta^k k!, E[X^x]=theta(1-e^{-x/theta})) and A.5.1.1 Lognormal (E[X^k]=exp(k mu + k^2 sigma^2/2), no M(t)) PDF p.11, sha256:cefc3286baa0150b6520455e76104589f1187622212efe05a600926d0bf14e0f — https://www.soa.org/globalassets/assets/files/edu/edu-2009-fall-exam-c-table.pdf; SOA, Exam P syllabus, November 2026, Topic 2 Univariate Random Variables, LOs a)-f) (PDF p.3), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Full re-pass after the Exam P teaching-style rewrite: every claim and number on the rewritten page checked; checker is not the writer. Numbers recomputed in python before comparing with the page.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-19T03:00Z/b371
- date: 2026-12-19
- status_set: verified
- confidence: high
- checks_run: full re-check after the rewrite into the short concept shape; every definition and formula against the sources listed; every number in the examples and traps recomputed independently in Python before comparing; wiki-links resolve; 0.875, c=2/9, 7/27, 7/12 and f = x e^{-x} recomputed
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §2.2 densities, Def. 2.2, Thm 2.1 dF/dx = f, density not a probability, PDF pp.68-69 (printed 60-61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist (randomservices.org), 3.2 Continuous Distributions, PDF definition f >= 0, integral 1, P(A) = integral over A; single points probability 0, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html; Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, f(x) = F'(x) where f is continuous, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-28T18:36Z/ccd3
- date: 2026-12-28
- status_set: verified
- confidence: high
- checks_run: Diff re-pass: the added motivation card. A single value has probability 0 and probabilities come from ranges (Siegrist 3.2). Whole page read; the card agrees with the definition below it.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §2.2 densities, Def. 2.2, Thm 2.1 dF/dx = f, density not a probability, PDF pp.68-69 (printed 60-61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist (randomservices.org), 3.2 Continuous Distributions, PDF definition f >= 0, integral 1, P(A) = integral over A; single points probability 0, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html; Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, f(x) = F'(x) where f is continuous, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
- note: Added card checked against sources read this session. No findings.

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:22Z/830d
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: Diff re-pass: f(x) ≥ 0 now has its own box beside the total area of 1. Siegrist 3.2 defines a density as a function into [0, ∞) whose integral is 1, so the two requirements are complete. Whole page read.
- sources_checked: Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §2.2 densities, Def. 2.2, Thm 2.1 dF/dx = f, density not a probability, PDF pp.68-69 (printed 60-61), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf; Siegrist (randomservices.org), 3.2 Continuous Distributions, PDF definition f >= 0, integral 1, P(A) = integral over A; single points probability 0, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html; Siegrist (randomservices.org), 3.6 Distribution and Quantile Functions, f(x) = F'(x) where f is continuous, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 — https://www.randomservices.org/random/dist/CDF.html; SOA Probability Exam syllabus, November 2026, Topic 2 Univariate Random Variables, learning outcomes a)-f), PDF p.3, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf; Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.2 Continuous Distributions: f: S → [0, ∞) with ∫ f = 1 is a probability density function, read 2027-01-02, sha256:a6b8f96ad2620d57282798c6fc697c4a604cbd64cdd2407b61e97864aeccc4df — https://www.randomservices.org/random/dist/Continuous.html
