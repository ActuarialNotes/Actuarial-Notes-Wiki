---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:1407d2a9694e4b42ace0f2e745531c8e0a8a396767137ba7b68959b336746373
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §4.1 Example 4.15 Bernoulli trials, P(S_n=j)=C(n,j)p^j q^{n−j} (p.145, PDF p.153); §5.1 b(n,p,k)/b(n,p,k−1) (p.189, PDF p.197), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Bernoulli Trials > The Binomial Distribution: f_n(k)>f_n(k−1) iff p/k>(1−p)/(n−k+1), mode; E(Y_n)=np, var(Y_n)=np(1−p) as sums of indicators, read 2026-12-19, sha256:223ab179871c6da69d1e68811192935c2f12d9762a62de02336f446dd47b10b9 — https://www.randomservices.org/random/bernoulli/Binomial.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Random Samples > Order Statistics: N_x, the number of sample variables ≤ x, is binomial(n,F(x)); X_(k)≤x iff N_x≥k, read 2026-12-19, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Expected Value > Variance: variance of a sum of independent variables, var(a+bX)=b²var(X), read 2026-12-19, sha256:f0c1c5b0b4846e96d07f956599d1a428069c9402f2481a9e9ab3d6ca123f02bf — https://www.randomservices.org/random/expect/Variance.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.2 Law of Total Probability, read 2026-12-19, sha256:5467fd75b385e174d251e5bdb1730e59300c2446de7ef9ae632c38a1fb255fb1 — https://www.probabilitycourse.com/chapter1/1_4_2_total_probability.php"
    - "CAS, Tables for Exam MAS-I (version date 01/15/2018), p.1 (tables used when writing MAS-I questions); p.15 App. B.2.1.3 Binomial–q,m: p_k=C(m,k)q^k(1−q)^{m−k}, E=mq, Var=mq(1−q), read 2026-12-19, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "SOA, Exam FAM syllabus (2027 February), Topic 2 outcomes e-g (a,b,0) class and the normal approximation to aggregates (p.3); Loss Models Ch. 6 (p.8), read 2026-12-19, sha256:da98474b74b0a9e9153b8ce198f30195dfbe394b3e300e785e58f12663b447e4 — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-2-fam-syllabus.pdf"
    - "SOA, Exam ASTAM syllabus (October 2026), Topic 2 a) (a,b,0) or (a,b,1) frequency (p.2); Loss Models readings (p.6), read 2026-12-19, sha256:6d462aea25c09b15cc457176ecf2d5d6143df8fb88df9f366557de17ec1ec9ba — https://www.soa.org/globalassets/assets/files/edu/2026/astam/2026-fall-exam-astam-syllabus.pdf"
    - "SOA Exam FAM-L Sample Solutions (re-issued file), Q2.2 solution, PDF p.4: number of survivors among 100,000 independent lives is binomial, read 2026-12-19, sha256:68e8cc7c977cb44ab10909508a1c26d7e1cb02ccecee5761abaec1240f85d48f — https://www.soa.org/globalassets/assets/files/edu/2024/fall/solutions/2024-10-exam-fam-l-sample-solutions.pdf"
    - "CAS, Exam MAS-I Content Outline 2026, task 'Calculate order statistics of a sample' (PDF pp.1-5); Hogg et al. §4.4 assigned (PDF p.6), read 2026-12-19, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "CAS, Exam MAS-II Content Outlines 2026, Domain A task 1 Bayesian credibility, read 2026-12-19, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
    - "CAS Exam MAS-I Fall 2019 Q12 (binomial deaths with a normal approximation) and MAS-II Spring 2019 Q19 (beta prior conjugate to the binomial), as transcribed in questions/exam-mas-i/masi-2019f-012.md and questions/exam-mas-ii/masii-2019s-019.md (rank 4, consistency only)"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 learning objective (binomial) (PDF p.3); Topic 3 learning objective and outcome f, order statistics (PDF p.4), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "SOA, Probability Exam syllabus, January 2027, all 7 pp.: outcomes pp.2-4, suggested texts pp.5-7, read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "SOA, Exam P Sample Questions (300 pp., file of 16 November 2026), Q116 (p.51), Q362 (p.147), read 2026-12-28, sha256:91e8823b1b5b9ba903af0802641e2e58f3be315b24d41f218b39dc6f7e41bbe1 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-05-exam-p-sample-questions.pdf"
    - "Ross, A First Course in Probability, 10th ed. (Pearson, 2019), publisher front matter, Contents (PDF p.8): 5.4.1 The Normal Approximation to the Binomial Distribution; 5.5.1 Hazard Rate Functions; 7.7 Moment Generating Functions, read 2026-12-28, sha256:ad10c2e634a970e2a39042327927e09d4296924cb0189c1267450a0606a60fa6 — https://www.pearsonhighered.com/assets/preface/0/1/3/4/0134753119.pdf"
    - "Wackerly, Mendenhall & Scheaffer, Mathematical Statistics with Applications, 7th ed., table of contents (WebAssign): 7.5 The Normal Approximation to the Binomial Distribution, read 2026-12-28, sha256:2b338d52354b0d6d9be5228f04593c25b7739efeb740aae93c2ce480260f59ff — https://www.webassign.net/features/textbooks/wackerlystat7/details.html"
    - "Wikipedia, Binomial distribution, Normal approximation: a commonly used rule is that np and n(1-p) are both greater than or equal to 5, read 2026-12-28, sha256:54eb74cf2d93bf01c978d8a219837eaed437e10088d9e903930427f51f524b31 — https://en.wikipedia.org/wiki/Binomial_distribution"
    - "OpenStax, Introductory Statistics 2e, 7.3 Using the Central Limit Theorem: np and nq must both be greater than five; mean np, read 2026-12-28, sha256:b81f6e86d229a4280f180d20731d3b8983700d4cf35cc146eadbbf14344c9f6a — https://openstax.org/books/introductory-statistics-2e/pages/7-3-using-the-central-limit-theorem"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Binomial Distribution.md
---

![[Media/Figures/Binomial_Distribution.svg|340]]

A **Binomial Distribution** is the distribution of the number of successes in $n$ independent trials that each succeed with the same probability $p$. The probability of $k$ successes for a binomial random variable $X \sim \text{Bin}(n, p)$ is

> $$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$$

- $k = 0, 1, \ldots, n$.

A single trial, $n = 1$, is a **Bernoulli** random variable: 1 with probability $p$, and 0 with probability $1 - p$.

> [!idea] The idea
> Each arrangement of $k$ successes and $n - k$ failures has probability $p^k(1-p)^{n-k}$, and $\binom{n}{k}$ counts the [[Combination|arrangements]].

> [!example]- Five policyholders each file a claim with probability 0.2, independently. What is the probability that exactly 2 file claims? {Example}
> - The number who claim is $X \sim \text{Bin}(5, 0.2)$.
> - There are $\binom{5}{2} = 10$ arrangements of 2 claims among the 5.
> - Each arrangement has probability $0.2^2 \times 0.8^3 = 0.02048$.
> - The probability is $10 \times 0.02048 = 0.2048$.

![[Media/Binomial_distribution_pmf.svg|450]]

## Mean and variance of the binomial distribution

The mean of a binomial random variable is

> $$E[X] = np$$

and its variance is

> $$\text{Var}(X) = np(1-p)$$

A binomial count is a sum of $n$ independent Bernoulli indicators, each with mean $p$ and variance $p(1-p)$, so the means and the variances add. A sum of independent Bernoulli trials with different probabilities $p_i$ is not binomial, but its mean is still $\sum p_i$ and its variance $\sum p_i(1 - p_i)$. A variable that takes two values $a$ and $b$ with probabilities $p$ and $1 - p$ has variance $p(1-p)(a - b)^2$.

> [!example]- 100 independent lives each die within the year with probability 0.02. What are the mean and standard deviation of the number of deaths? {Example}
> - The number of deaths is $\text{Bin}(100, 0.02)$.
> - The mean is $100 \times 0.02 = 2$.
> - The variance is $100 \times 0.02 \times 0.98 = 1.96$.
> - The standard deviation is $\sqrt{1.96} = 1.4$.

## Ratio of neighbouring binomial probabilities

Dividing two neighbouring binomial probabilities cancels most of the powers, so

> $$\frac{P(X = k+1)}{P(X = k)} = \frac{n-k}{k+1}\cdot\frac{p}{1-p}$$

The probabilities rise while this ratio is above 1 and fall once it is below 1, which locates the [[Mode|mode]]. Given the ratio, solve for the odds $p/(1-p)$.

> [!example]- What is $p$? {Example}
> Six independent risks each have the same probability $p$ of a loss. Exactly two losses is three times as likely as exactly one.
>
> > [!answer]-
> > - With $n = 6$ and $k = 1$, the ratio is $\frac{5}{2} \cdot \frac{p}{1-p} = 3$.
> > - So the odds are $p/(1-p) = 1.2$.
> > - The probability is $p = 1.2/2.2$, which is $0.5455$.

## When one trial has a different probability

If $n$ trials share the probability $p$ and one more trial has probability $q$, the total $N$ is not binomial. Conditioning on the different trial, by [[The Law of Total Probability|the law of total probability]], gives

> $$P(N = k) = (1-q)\,P(X = k) + q\,P(X = k-1)$$

- $X \sim \text{Bin}(n, p)$ counts the successes among the trials that share $p$.

> [!example]- Five policyholders each claim with probability 0.2, and a sixth claims with probability 0.5, all independently. What is the probability that exactly 2 claim? {Example}
> - The five alike give $P(X = 2) = 0.2048$ and $P(X = 1) = 0.4096$.
> - Conditioning on the sixth policyholder:
>
> > $$
> > \begin{aligned}
> > P(N = 2) &= 0.5(0.2048) + 0.5(0.4096) \\
> > &= 0.3072
> > \end{aligned}
> > $$

> [!trap] Using the probability of the wrong outcome
> Read which outcome the count counts. If each tourist fails to show up with probability 0.1, the number who show up is binomial with $p = 0.9$, not 0.1.

## Counting the observations at or below a value

In an independent sample of $n$ observations with CDF $F$, the number at or below $x$ is $\text{Bin}(n, F(x))$, which gives the distribution of [[Order Statistics|order statistics]].

## Normal approximation to the binomial distribution

When $np$ and $n(1-p)$ are both at least 5, a binomial count is close to a [[Normal Distribution|normal]] random variable with mean $np$ and variance $np(1-p)$, because the count is a sum of independent Bernoulli random variables. [[Normal Approximation]] shows how to use this, with a correction for counts that take only whole numbers.

## On other exams

- **FAM** counts the survivors among $n$ independent lives with the same survival probability $p$ as $\text{Bin}(n, p)$.
- **FAM, MAS-I and ASTAM** place the binomial in the $(a, b, 0)$ class of [[Frequency Distribution|frequency distributions]], with parameters written $m$ and $q$.
- **FAM and MAS-I** use the normal approximation to a binomial count too.
- **MAS-II** uses the binomial probability as the likelihood of $k$ successes in $n$ trials, and pairs it with a [[Beta|beta]] prior.
