---
verification:
  status: stale
  confidence: null
  last_checked: 2026-10-04
  last_checked_by: agent:validate-v1
  content_hash: sha256:f89c028cd325bf99dcf188da14af3a3dd66ebe4ed257c414e36a891953a47575
  sources:
    - "CAS Exam MAS-I Sample Questions (as of 11/21/2017), Q1 and official solution: inversion method, exponential draws -ln(0.2) - ln(0.8) = 1.833; item note 'when simulating exponential random variables using either U or (1-U) as values is valid (example 11.3)'; text reference Ross 11.2.1, PDF pp.1-2, sha256:6f146ad2b2d0fd72746c551376572045246c317ae0ca8e189e3ffeffa79670de - https://www.casact.org/sites/default/files/2021-04/MASI_Sample_Questions.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06): Ross Sections 11.1, 11.2.1, 11.2.2 assigned (Domain A), PDF p.6, sha256:245892366dea073ff44e89b3ac2ae1401517b127d36d51c8a1198b3185faa2ed - https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "Siegrist, Random, 'Transformations of Variables', section 'Simulations': X = F^{-1}(U) has distribution function F for any type of distribution, via F^{-1}(p) <= x iff p <= F(x); exponential X = -(1/r)ln(1-U) or -(1/r)ln U since 1-U is also uniform; Pareto by the random quantile method, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 - https://www.randomservices.org/random/dist/Transformations.html"
    - "Siegrist, Random, 'Distribution and Quantile Functions': quantile function F^{-1}(p) = min{x : F(x) >= p}; F^{-1}(p) is a quantile of order p; mixed distributions, sha256:50c869a04cf2c1fdbb4816de5a7a594436951d2e00cadfa069d12a10d6bd7173 - https://www.randomservices.org/random/dist/CDF.html"
    - "Siegrist, Random, 'The Weibull Distribution': closed-form quantile function F^{-1}(p) = b[-ln(1-p)]^{1/k}, simulated by the random quantile method, sha256:d673ebeb4242d5daa56d213fd6245374f7ead872173ad01ad58e5e74ee4bc57f - https://www.randomservices.org/random/special/Weibull.html"
    - "Sigman, 'Inverse Transform Method', Columbia IEOR 4404 notes (2010): Proposition 1.1 for any cdf (continuous or not); exponential X = -(1/lambda)ln(1-U), replaceable by ln U; discrete inverse transform X = k if sum_{i<k} p(i) < U <= sum_{i<=k} p(i) (the boundary convention opposite to the page's displayed rule); Poisson process by cumulating -(1/alpha)ln U_i interarrival times, PDF pp.1-3, sha256:51a440a9dd4a5cdf573d996ab79883449e7a0a36155f9f25e0dd1b9ef8b362aa - http://www.columbia.edu/~ks20/4404-Sigman/4404-Notes-ITM.pdf"
    - "Devroye, Non-Uniform Random Variate Generation (Springer 1986; author's free edition), Ch. II Sec. 2.1 Theorem 2.1 inversion principle, table of explicit inverses incl. exponential and Pareto, '1-U is distributed as U'; Sec. 2.2 inversion by numerical solution of F(X) = U, PDF pp.1-5, sha256:66244ccc9faf5c1e6ed7dd8a9f9208e02d482c0fbec4862d60735ccda7019f8a - http://luc.devroye.org/chapter_two.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Inversion Method.md
---

The **Inversion Method** is a method of simulating a value of a random variable $X$ with a continuous [[Cumulative Distribution Function (CDF)|cumulative distribution function]] $F$ from a random number $U$ that is [[Uniform Continuous Distribution|uniform]] on $(0, 1)$. The simulated value is the solution of $F(X) = U$, which is

> $$X = F^{-1}(U)$$

- $F^{-1}$ is the inverse function of $F$.

The simulated value has the cumulative distribution function $F$, because $F$ is increasing and $U$ is uniform:

> $$
> \begin{aligned}
> P(X \le x) &= P(F^{-1}(U) \le x) \\
> &= P(U \le F(x)) \\
> &= F(x)
> \end{aligned}
> $$

> [!example]- A random variable has density $f(x) = 3x^2$ for $0 < x < 1$. What value does the inversion method simulate from the random number $u = 0.5$? {Example}
> - The cumulative distribution function is $F(x) = x^3$ for $0 < x < 1$.
> - Setting $F(x) = 0.5$ gives $x^3 = 0.5$.
> - The simulated value is $x = 0.5^{1/3} = 0.7937$.

## The exponential distribution

An [[Exponential Distribution|exponential]] random variable with mean $\theta$ has $F(x) = 1 - e^{-x/\theta}$. Solving $F(X) = U$, the simulated value is

> $$X = -\theta \ln(1 - U)$$

With the rate $\lambda = 1/\theta$, the simulated value is $X = -\ln(1 - U)/\lambda$. Because $1 - U$ is also uniform on $(0, 1)$, $X = -\theta \ln U$ is an exponential random variable with mean $\theta$ as well. The two give different values from the same random number, so a question states which one it uses.

> [!example]- Losses are exponential with mean 1,000. What loss does the inversion method simulate from the random number $u = 0.70$? {Example}
> - The simulated loss is $x = -1{,}000 \ln(1 - 0.70)$.
> - It is $-1{,}000 \ln 0.30 = 1{,}203.97$.

## The Weibull distribution

A [[Weibull Distribution|Weibull]] random variable with parameters $\theta$ and $\tau$ has $F(x) = 1 - e^{-(x/\theta)^\tau}$. Solving $F(X) = U$, the simulated value is

> $$X = \theta\left(-\ln(1 - U)\right)^{1/\tau}$$

> [!example]- Losses have a Weibull distribution with $\theta = 1{,}000$ and $\tau = 0.5$. What loss does the inversion method simulate from the random number $u = 0.30$? {Example}
> - The simulated loss is $x = 1{,}000\left(-\ln 0.70\right)^{2}$.
> - It is $1{,}000(0.35667)^2 = 127.22$.

## Sums of exponential random variables

The time of the $n$th event of a [[Poisson Process|Poisson process]] with rate $\lambda$ is the sum of $n$ independent exponential [[Interarrival Time|interarrival times]], each with mean $1/\lambda$. Simulating each interarrival time from its own random number $U_i$, the simulated time of the $n$th event is

> $$S_n = -\frac{1}{\lambda}\sum_{i=1}^{n} \ln(1 - U_i)$$

- $U_1, \ldots, U_n$ are independent random numbers, each uniform on $(0, 1)$.

The time $S_n$ has a [[Gamma|gamma distribution]] with shape $n$ and mean $n/\lambda$, so the same sum simulates a gamma random variable whose shape is a whole number.

> [!example]- Using the random numbers $u_1 = 0.40$ and $u_2 = 0.80$ for the first two interarrival times, what is the simulated time of the second claim? {Example}
> Claims arrive as a Poisson process at a rate of 2 per month.
>
> > [!answer]-
> > - The first interarrival time is $-\ln(0.60)/2 = 0.2554$ months.
> > - The second interarrival time is $-\ln(0.20)/2 = 0.8047$ months.
> > - The simulated time of the second claim is $S_2 = 0.2554 + 0.8047 = 1.0601$ months.

> [!trap] Using $U$ where the question uses $1 - U$
> Both $-\theta \ln(1 - U)$ and $-\theta \ln U$ simulate the same distribution, but not the same value. For losses with mean 1,000 and $u = 0.70$, the first gives 1,203.97 and the second gives 356.67. Use the form the question gives.
