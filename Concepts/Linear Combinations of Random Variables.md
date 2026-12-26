---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-19
  last_checked_by: agent:validate-v1
  content_hash: sha256:b5ab91761bd5f81b81fca5a30b230a1afde7e7cf1757abaa0785f1152238d101
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Thm 6.2 E(X+Y)=E(X)+E(Y), E(cX)=cE(X) (PDF p.239); Thms 6.7-6.8 V(cX)=c^2V(X), V(X+Y)=V(X)+V(Y) for independent (PDF p.267); Thm 6.9 V(Sn)=n sigma^2, V(An)=sigma^2/n (PDF p.268); Ex. 6.3.17 cov(X,Y)=E(XY)-E(X)E(Y), cov=0 if independent, converse not always true, V(X+Y)=V(X)+V(Y)+2cov (PDF p.289), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), Def. 7.1 convolution m3(j)=sum_k m1(k)m2(j-k) (PDF p.294); Thm 7.1 (PDF p.299); Ex. 7.5 sum of independent normals normal with mean mu1+mu2 and variance s1^2+s2^2 (PDF p.302); Thms 9.4 and 9.6 CLT for independent variables with a common distribution with mean mu and variance sigma^2 (PDF pp.351, 365), sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes, §5.3.1, eq. 5.21 Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2abCov(X,Y); rho=0 means uncorrelated; independent implies uncorrelated, converse fails; pairwise uncorrelated sums, sha256:c6906c1a5cb33c506d251c9a30ce62f374b63025385693efd66fa29103f14040 — https://www.probabilitycourse.com/chapter5/5_3_1_covariance_correlation.php"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.3 Variance: var(a+bX)=b^2 var(X); indicator E(X)=p, var(X)=p(1-p), sha256:f0c1c5b0b4846e96d07f956599d1a428069c9402f2481a9e9ab3d6ca123f02bf — https://www.randomservices.org/random/expect/Variance.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 4.5 Covariance and Correlation: cov=0 uncorrelated; independent implies uncorrelated; var(X+Y), var(X-Y)=var(X)+var(Y)-2cov(X,Y); pairwise uncorrelated sums, sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 5.6 The Normal Distribution: sum of independent normals is normal with mean mu1+mu2, variance s1^2+s2^2; closed under linear transformations, sha256:f4e2fe70308bf064dc44f62716075c9be463a2de262cb0aca8de1d6a0c6ffc84 — https://www.randomservices.org/random/special/Normal.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 2 outcome: amount an insurer pays given policy information incl. deductibles, coinsurance percentages, benefit limits, inflation (PDF p.3); Topic 3 Multivariate Random Variables outcomes (PDF p.4), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Linear Combinations of Random Variables.md
---

![[Media/Figures/Linear_Combinations_of_Random_Variables.svg|340]]

A **Linear Combination of Random Variables** is a weighted sum of [[Random Variable|random variables]] with constant weights, such as an aggregate loss or an average. For random variables $X$ and $Y$ and constants $a$, $b$ and $c$, the mean of $aX + bY + c$ is

> $$E[aX + bY + c] = a\,E[X] + b\,E[Y] + c$$

This holds whether or not $X$ and $Y$ are independent. The mean of a sum of any number of random variables is the sum of their means.

The same rule applies to a sum of functions of one random variable. Since $X(X + 1) = X^2 + X$, the second moment can be found from $E[X(X + 1)]$ as

> $$E[X^2] = E[X(X + 1)] - E[X]$$

> [!example]- What is the expected total cost? {Example}
> Each auto claim costs 10 and each home claim costs 5. The numbers of claims $X$ and $Y$ have means 0.4 and 0.7.
>
> > [!answer]-
> > - The total cost is $10X + 5Y$.
> > - Its mean is $10(0.4) + 5(0.7) = 7.5$.

## Variance of a linear combination

The variance of $aX + bY + c$ is

> $$
> \begin{aligned}
> & \text{Var}(aX + bY + c) \\
> &= a^2\,\text{Var}(X) \\
> &\quad + b^2\,\text{Var}(Y) \\
> &\quad + 2ab\,\text{Cov}(X, Y)
> \end{aligned}
> $$

- $\text{Cov}(X, Y)$ is the [[Covariance|covariance]] of $X$ and $Y$.
- The constant $c$ shifts the mean but adds nothing to the variance.

For one random variable multiplied by a constant $a$, the mean is $a\,E[X]$ and the variance is

> $$\text{Var}(aX) = a^2\,\text{Var}(X)$$

So dividing a random variable by a constant divides its mean by that constant and its variance by the constant's square.

The weights enter squared, so a negative weight still adds variance. Only the sign of the covariance term changes:

> $$\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y) - 2\,\text{Cov}(X, Y)$$

> [!example]- Losses $X$ and $Y$ have variances 9 and 16, and their covariance is 6. What is the variance of $X - Y$? {Example}
> - The weights are $a = 1$ and $b = -1$, so $2ab = -2$.
> - $\text{Var}(X - Y) = 9 + 16 - 2(6) = 13$.

## Independent random variables

When $X_1, \ldots, X_n$ are [[Independent Random Variables|independent]], every covariance is 0. Random variables with zero covariance are called uncorrelated. For independent or uncorrelated random variables, the variance of $a_1 X_1 + \cdots + a_n X_n$ is

> $$
> \begin{aligned}
> & \text{Var}\Big(\sum_{i=1}^{n} a_i X_i\Big) \\
> &= a_1^2\,\text{Var}(X_1) \\
> &\quad + \cdots + a_n^2\,\text{Var}(X_n)
> \end{aligned}
> $$

A linear combination of independent [[Normal Distribution|normal]] random variables is itself normal. The probabilities for such combinations are on [[Probabilities for Linear Combinations]].

> [!example]- Independent losses have $E[X] = 300$, $\text{Var}(X) = 2{,}500$, $E[Y] = 500$ and $\text{Var}(Y) = 10{,}000$. What are the mean and variance of $2X + 3Y$? {Example}
> - The mean is $2(300) + 3(500) = 2{,}100$.
> - The variance is
>
> $$2^2(2{,}500) + 3^2(10{,}000) = 100{,}000$$

## Sums and averages of i.i.d. random variables

For $n$ [[Independent and Identically Distributed|independent and identically distributed]] random variables with mean $\mu$ and variance $\sigma^2$, the sum has mean $n\mu$, and its variance is

> $$\text{Var}(X_1 + \cdots + X_n) = n\sigma^2$$

Their average $\bar{X}$ has mean $\mu$, and its variance is

> $$\text{Var}(\bar{X}) = \frac{\sigma^2}{n}$$

> [!example]- Claim sizes are i.i.d. with mean 400 and standard deviation 100. What are the mean and standard deviation of the average of 25 claims? {Example}
> - The average has mean 400.
> - Its variance is $\frac{100^2}{25} = 400$.
> - Its standard deviation is $\sqrt{400} = 20$, which is $\frac{100}{\sqrt{25}}$.

> [!trap] $n$ copies versus $n$ independent draws
> $nX$ is one random variable scaled by $n$, with variance $n^2 \sigma^2$. The sum of $n$ independent copies of $X$ has variance $n\sigma^2$.

## Counting with indicators

The indicator $I$ of an [[Event|event]] $E$ is 1 when $E$ occurs and 0 otherwise. Its mean is

> $$E[I] = P(E)$$

A count is a sum of indicators, so its mean is the sum of their probabilities, whether or not the events are independent.

> [!example]- Five cards are dealt from a standard deck. What is the expected number of aces? {Example}
> - Let $I_j$ be 1 if the $j$th card is an ace. Each card is an ace with probability $\frac{4}{52}$.
> - The number of aces is $I_1 + \cdots + I_5$.
> - Its mean is $5 \times \frac{4}{52} = 0.3846$.
