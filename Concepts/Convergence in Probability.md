---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:06eaa2900cecdf1f1f5e4a6d278425557af050e9843102f18af21b858ab31eab
  sources:
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain B tasks 1, 7, 8 and 9 (PDF p.4); Hogg Domain B §§5.1, 6.1–6.5, 7.1 and Tse §§11.1, 12.1, 12.3 on the reading list (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, ch.1 §6 Convergence: P[d(X_n, X) > ε] → 0 for each ε > 0, sha256:749de69aba8c7b54e5944ddbe4b342fec8695b32ff46e34409f7b6040241e34f — https://www.randomservices.org/random/prob/Convergence.html"
    - "Siegrist, Random, ch.5 §3 The Law of Large Numbers: P(|M_n − µ| > ε) ≤ σ²/(nε²) by Chebyshev's inequality; weak law, sha256:8662dfc55683fa40c79a5d453a450730e2ba151716a20eb61a2db307c33f5e85 — https://www.randomservices.org/random/sample/LLN.html"
    - "Siegrist, Random, §6.1 Estimators: bias; mse = var + bias²; eff(U, V) = var(V)/var(U) for unbiased U, V; consistency = convergence in probability; mean-square consistent implies consistent (Markov); sample mean and empirical distribution function at a fixed y unbiased and consistent, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: uniform on [0, h]: moments estimator 2M with var h²/(3n); MLE X_(n) with var nh²/((n+1)²(n+2)), consistent; (n+1)X_(n)/n unbiased with var h²/(n(n+2)); Pareto shape with known scale, second derivative −n/a², sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Wikipedia, 'Continuous mapping theorem' (fetched 2026-12-29), Statement: g may be discontinuous on a set of probability 0 under the limit, so continuity at a constant limit is enough; holds for convergence in probability, sha256:096f005bb006cdb90af325f36342eb7c056c3ade9f466ce12224610993e26284 — https://en.wikipedia.org/wiki/Continuous_mapping_theorem"
    - "Wikipedia, 'Convergence of random variables', oldid 1373605938: definition of convergence in probability to a random variable; continuous mapping, sha256:d70c7b6e69dabdf36631694dfab493d1e6c685233b2e8d54ae47442cb7d3f6a7 — https://en.wikipedia.org/w/index.php?title=Convergence_of_random_variables&oldid=1373605938"
    - "Wikipedia, 'Proofs of convergence of random variables', oldid 1377469039: two sequences converging in probability converge jointly, sha256:834e70060ccd2ee2112e7bfc3e9d1720f173f11c02c8f01710f46a758ea4234c — https://en.wikipedia.org/w/index.php?title=Proofs_of_convergence_of_random_variables&oldid=1377469039"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Convergence in Probability.md
---

**Convergence in Probability** is the mode of convergence in which the probability that a random variable $X_n$ differs from its limit by more than a fixed amount goes to 0 as $n$ grows. The sequence $X_1, X_2, \ldots$ converges in probability to the constant $a$, written $X_n \xrightarrow{p} a$, if for every $\varepsilon > 0$

> $$\lim_{n \to \infty} P\bigl(|X_n - a| \ge \varepsilon\bigr) = 0$$

The limit may also be a random variable $X$, with $|X_n - X|$ in place of $|X_n - a|$. An [[Estimator|estimator]] $\hat{\theta}$ computed from a [[Random Sample|random sample]] of size $n$ is [[Consistency|consistent]] for $\theta$ when it converges in probability to $\theta$ as $n$ grows.

> [!example]- What is the probability that $X_{(n)}$ misses $\theta$ by 50 or more, for $n = 50$ and $n = 100$, and is $X_{(n)}$ consistent? {Example}
> Losses are uniform on $(0, \theta)$ with $\theta = 1{,}000$, and the largest of $n$ losses, $X_{(n)}$, estimates $\theta$.
>
> > [!answer]-
> > - $X_{(n)}$ is never above $\theta$, so it misses by 50 or more exactly when every loss is at most 950.
> > - The [[Random Sample#The largest and smallest observations|cdf of the largest observation]] gives $P(X_{(n)} \le 950) = (950/1{,}000)^n = 0.95^n$.
> > - The probability is $0.95^{50} = 0.0769$ for $n = 50$ and $0.95^{100} = 0.0059$ for $n = 100$.
> > - For any $\varepsilon > 0$, $(1 - \varepsilon/\theta)^n \to 0$, so $X_{(n)} \xrightarrow{p} \theta$ and the largest loss is a consistent estimator of $\theta$.

## The weak law of large numbers

For a random sample from a distribution with mean $\mu$ and finite variance $\sigma^2$, Chebyshev's inequality bounds the probability that the [[Sample Mean|sample mean]] $\bar{X}$ misses $\mu$:

> $$P\bigl(|\bar{X} - \mu| \ge \varepsilon\bigr) \le \frac{\sigma^2}{n\varepsilon^2}$$

The bound goes to 0 as $n$ grows, so $\bar{X} \xrightarrow{p} \mu$. This is the weak [[Law of Large Numbers|law of large numbers]]. Applied to $g(X_1), \ldots, g(X_n)$, it shows that the average of $g(X_i)$ converges in probability to $E[g(X)]$.

> [!example]- What bound does Chebyshev's inequality give on the probability that the mean of 100 claims misses $\mu$ by 2 or more? {Example}
> Claims have mean $\mu$ and standard deviation 10.
>
> > [!answer]-
> > - The variance of one claim is $\sigma^2 = 100$.
> > - The bound is $100/(100 \times 2^2) = 0.25$.

## Functions of sequences that converge in probability

If $X_n \xrightarrow{p} a$ and $g$ is a function continuous at $a$, then

> $$g(X_n) \xrightarrow{p} g(a)$$

If also $Y_n \xrightarrow{p} b$, then $X_n + Y_n \xrightarrow{p} a + b$ and $X_n Y_n \xrightarrow{p} ab$. A function of a consistent estimator that is continuous at $\theta$ is therefore consistent for $g(\theta)$. Multiplying a consistent estimator by constants $c_n$ keeps it consistent when $c_n \to 1$, so $\frac{n+1}{n}X_{(n)}$ is consistent for $\theta$ in the example above, while $2X_{(n)}$ and $nX_{(n)}$ are not.

> [!example]- Is $-\ln \hat{p}_0$, where $\hat{p}_0$ is the proportion of policies with no claim, a consistent estimator of $\lambda$, and what is the estimate? {Example}
> Claim counts are Poisson with mean $\lambda$. Of 1,000 policies, 819 had no claim.
>
> > [!answer]-
> > - $\hat{p}_0$ is the sample mean of indicators whose mean is $P(N = 0) = e^{-\lambda}$, so $\hat{p}_0 \xrightarrow{p} e^{-\lambda}$ by the weak law of large numbers.
> > - The function $g(p) = -\ln p$ is continuous at $e^{-\lambda}$, so $-\ln \hat{p}_0 \xrightarrow{p} -\ln e^{-\lambda} = \lambda$.
> > - The estimator is consistent, and the estimate is $-\ln 0.819 = 0.1997$.
