---
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:f178f95e80c2dc98a12c0c58ef5676e35636483b087ca930e5835e90d310b744
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Random Samples, Order Statistics, CDFs of max and min; f_k(x) = n!/((k-1)!(n-k)!) F^(k-1) (1-F)^(n-k) f with the counting argument; uniform on (a, a+h): E(X_(k)) = a + hk/(n+1), HTML fetched 2026-12-19, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), The Exponential Distribution, minimum of independent exponentials is exponential with rate sum r_i; memoryless property, HTML fetched 2026-12-19, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "Wikipedia, Order statistic, §2.2.3 exponential order statistics X_(i) = (1/lambda) sum_{j=1}^i Z_j/(n-j+1) with i.i.d. standard exponential Z_j (Renyi), HTML fetched 2026-12-19, sha256:eb765a8aba00bf61b1909efc69ee9d2b71b09e589183d28a62fe10808a5c47d0 — https://en.wikipedia.org/wiki/Order_statistic"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Finite Sampling Models, Order Statistics, P(X_(i) = x) = C(x-1,i-1) C(m-x,n-i)/C(m,n) for draws without replacement, HTML fetched 2026-12-19, sha256:8b4b38e1ca6a79fcc598b1bebf75fc7b9694f0592411d2ef539a6c727f139c77 — https://www.randomservices.org/random/urn/OrderStatistics.html"
    - "SOA Probability Exam (Exam P) syllabus, November 2026, Topic 3 Multivariate Random Variables (23-30%), objective and outcomes a-i, PDF p.4, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Applied Mathematics, University of Colorado Boulder, Order Statistics notes, joint cdf [F(y)]^n - [F(y)-F(x)]^n and joint pdf of the minimum and maximum pp.5-6; joint pdf of all order statistics; joint pdf of X_(i) and X_(j), sha256:5804982c2bdc5672424d18ece03c2a20d29d84c854efe17ed1f58c0abc5c679c — https://www.colorado.edu/amath/sites/default/files/attached-files/order_stats.pdf"
    - "Kozdron, University of Regina Statistics 351 Lecture 17, joint distribution of X_(1) and X_(n): P(X_(1) > x, X_(n) <= y) = product of P(x < X_k <= y) from independence alone, pp.1-2, sha256:9b4bcd8511f28d064bf6096a7174308d182f1cffc9cd3cfb1da256c42af7ec5c — https://uregina.ca/~kozdron/Teaching/Regina/351Fall15/Handouts/351lect17.pdf"
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 3 f): joint distribution of order statistics for a set of independent random variables, p.4, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 6.6 Order Statistics: f_{j,k}(x, y) for j < k and x < y; joint density n! f(x_1)⋯f(x_n) for x_1 < ⋯ < x_n, of a random sample, read 2027-01-02, sha256:19ff485c600d4294e888c1b3d05ff7eb9196449f958d3325fd72b416aca56d63 — https://www.randomservices.org/random/sample/OrderStatistics.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 3.7 Transformations, Minimum and Maximum: independent variables, H(x) = F_1(x)⋯F_n(x), G(x) = 1 − Π[1 − F_i(x)], read 2027-01-02, sha256:827bba81a7f85933f2ba982a09155f5277f5ec19838e2ffe70ac0563a56aca69 — https://www.randomservices.org/random/dist/Transformations.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), 14.2: the minimum of independent exponentials with rates r_i is exponential with rate Σ r_i, read 2027-01-02, sha256:db0eebaa01377dfc5e07ca838f9ae6c3b06b9653e6d10032de301cb07c4aad63 — https://www.randomservices.org/random/poisson/Exponential.html"
    - "Wikipedia, Order statistic, Order statistics sampled from an exponential distribution: X_(i) = (1/λ) Σ_{j≤i} Z_j/(n − j + 1), Z_j i.i.d. standard exponential (Rényi), read 2027-01-02, sha256:1513bfe2c38b78a2aad316eff1e63ed606f03404a0d8f7a982a2e5d4a28f764c — https://en.wikipedia.org/wiki/Order_statistic"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Order Statistics.md
---

![[Media/Figures/Order_Statistics.svg|340]]

**Order Statistics** are the values of a random sample sorted from smallest to largest. The $k$th order statistic $X_{(k)}$ of a sample $X_1, \ldots, X_n$ is its $k$th smallest value, so

> $$X_{(1)} \le X_{(2)} \le \cdots \le X_{(n)}$$

- $X_{(1)}$ is the minimum and $X_{(n)}$ is the maximum.

> [!idea] The idea
> The maximum is at most $x$ exactly when every observation is at most $x$, and the minimum is above $x$ exactly when every observation is above $x$.

## The maximum and the minimum

For [[Independent Random Variables|independent]] $X_1, \ldots, X_n$ with CDFs $F_1, \ldots, F_n$, the CDF of the maximum is

> $$
> \begin{aligned}
> & P(X_{(n)} \le x) = F_1(x)\,F_2(x) \cdots F_n(x) \\
> & \text{for independent } X_i
> \end{aligned}
> $$

The minimum is above $x$ with probability

> $$
> \begin{aligned}
> & P(X_{(1)} > x) = [1 - F_1(x)] \cdots [1 - F_n(x)] \\
> & \text{for independent } X_i
> \end{aligned}
> $$

For an i.i.d. sample with CDF $F$, these are $[F(x)]^n$ and $[1 - F(x)]^n$. A system that fails when its first component fails has the minimum lifetime, and one that fails when its last component fails has the maximum.

> [!example]- Two fair dice are rolled. What is the probability that the larger number is 4? {Example}
> - The larger number is at most 4 when both dice are, so $P(X_{(2)} \le 4)$ is $\left(\frac{4}{6}\right)^2 = \frac{16}{36}$.
> - In the same way, $P(X_{(2)} \le 3)$ is $\left(\frac{3}{6}\right)^2 = \frac{9}{36}$.
> - The probability that the larger number is exactly 4 is the difference, $\frac{16}{36} - \frac{9}{36} = \frac{7}{36}$.

> [!trap] Multiplying CDFs for the minimum
> The minimum multiplies the probabilities $1 - F_i(x)$ of being above $x$, not the CDFs. $P(X_{(1)} \le x)$ is one minus that product.

## The $k$th order statistic

For an i.i.d. sample of $n$ from a continuous distribution, the density of the $k$th order statistic is

> $$
> \begin{aligned}
> & f_{X_{(k)}}(x) \\
> & = \frac{n!}{(k-1)!\,(n-k)!} \\
> & \quad \times [F(x)]^{k-1}\,[1 - F(x)]^{n-k} \\
> & \quad \times f(x)
> \end{aligned}
> $$

- $f(x)$ and $F(x)$ are the density and CDF of each observation.

The density counts $k - 1$ observations below $x$, one at $x$ and $n - k$ above it. For $k = 1$ it is the density of the minimum, $n f(x) [1 - F(x)]^{n-1}$. For a sample of $n$ from the uniform distribution on $(0, \theta)$, the mean of $X_{(k)}$ is $\frac{k\theta}{n+1}$.

> [!example]- A sample of 4 is drawn from the uniform distribution on $(0, 10)$. What is the expected value of the second smallest? {Example}
> - Here $n = 4$, $k = 2$, $F(x) = \frac{x}{10}$ and $f(x) = \frac{1}{10}$.
> - The coefficient is $\frac{4!}{1!\,2!} = 12$, so the density of $X_{(2)}$ is
>
> $$f_{X_{(2)}}(x) = \frac{12}{10} \cdot \frac{x}{10} \left(1 - \frac{x}{10}\right)^2$$
>
> - Integrating $x f_{X_{(2)}}(x)$ from 0 to 10 gives 4, which is $\frac{2 \times 10}{4 + 1}$.

## The joint distribution of the minimum and maximum

The order statistics of a sample are not independent, even when the observations are, because the minimum can never be above the maximum. For an i.i.d. sample with CDF $F$ and $x < y$, the minimum is above $x$ and the maximum is at most $y$ exactly when every observation is above $x$ and at most $y$:

> $$P(X_{(1)} > x,\ X_{(n)} \le y) = [F(y) - F(x)]^n$$

Taking this away from $P(X_{(n)} \le y) = [F(y)]^n$ leaves the joint CDF:

> $$
> \begin{aligned}
> & P(X_{(1)} \le x,\ X_{(n)} \le y) \\
> & = [F(y)]^n - [F(y) - F(x)]^n
> \end{aligned}
> $$

When the observations are independent but have different CDFs, the product of the $F_i(y) - F_i(x)$ takes the place of $[F(y) - F(x)]^n$, and the product of the $F_i(y)$ takes the place of $[F(y)]^n$.

> [!example]- What is the probability that the smallest loss is at most 2 and the largest is at most 8? {Example}
> Three losses are independent and uniform on $(0, 10)$.
>
> > [!answer]-
> > - The CDF is $F(x) = \frac{x}{10}$, so $F(8) = 0.8$ and $F(2) = 0.2$.
> > - All three losses are at most 8 with probability $0.8^3 = 0.512$.
> > - All three are above 2 and at most 8 with probability $(0.8 - 0.2)^3 = 0.216$.
> > - The difference is $0.512 - 0.216 = 0.296$.

## The joint density of order statistics

For an i.i.d. sample from a continuous distribution with density $f$, the joint density of all $n$ order statistics is

> $$
> \begin{aligned}
> & f(x_1, \ldots, x_n) = n!\,f(x_1) \cdots f(x_n) \\
> & \text{for an i.i.d. sample, } x_1 < \cdots < x_n
> \end{aligned}
> $$

Everywhere else the density is 0. The factor $n!$ counts the orders in which the observations could have given the same sorted values.

For two of the order statistics, $X_{(j)}$ and $X_{(k)}$ with $j < k$, the joint density at $x < y$ is

> $$
> \begin{aligned}
> & f_{X_{(j)},\,X_{(k)}}(x, y) \\
> & = \frac{n!}{(j-1)!\,(k-j-1)!\,(n-k)!} \\
> & \quad \times [F(x)]^{j-1} \\
> & \quad \times [F(y) - F(x)]^{k-j-1} \\
> & \quad \times [1 - F(y)]^{n-k} \\
> & \quad \times f(x)\,f(y) \\
> & \text{for an i.i.d. sample, } j < k,\ x < y
> \end{aligned}
> $$

For the minimum and the maximum, $j = 1$ and $k = n$, it is $n(n-1)[F(y) - F(x)]^{n-2} f(x)\,f(y)$.

> [!example]- What are the joint density of the smallest and largest loss, and the expected difference between them? {Example}
> Three losses are independent and uniform on $(0, 1)$.
>
> > [!answer]-
> > - Here $n = 3$, $F(x) = x$ and $f(x) = 1$, so the joint density is $3(2)(y - x) = 6(y - x)$ for $0 < x < y < 1$.
> > - The mean of $X_{(k)}$ is $\frac{k}{n+1}$, so $E[X_{(1)}] = \frac{1}{4}$ and $E[X_{(3)}] = \frac{3}{4}$.
> > - The expected difference is $\frac{3}{4} - \frac{1}{4} = \frac{1}{2}$. Integrating $(y - x)\,6(y - x)$ over $0 < x < y < 1$ gives the same value.

## The minimum of exponential random variables

If $X_1, \ldots, X_n$ are independent [[Exponential Distribution|exponential]] random variables with rates $\lambda_1, \ldots, \lambda_n$, their minimum is exponential with rate $\lambda_1 + \cdots + \lambda_n$:

> $$
> \begin{aligned}
> & P(X_{(1)} > x) = e^{-(\lambda_1 + \cdots + \lambda_n)x} \\
> & \text{for independent } X_i, \text{ with } \lambda_i = \frac{1}{\theta_i}
> \end{aligned}
> $$

- $\theta_i$ is the mean of $X_i$.

The exponential distribution is memoryless, so after the first failure the survivors start afresh. For $n$ i.i.d. lifetimes with mean $\theta$, the gaps between failures are independent, with means $\frac{\theta}{n}$, $\frac{\theta}{n-1}$ and so on, so

> $$
> \begin{aligned}
> & E[X_{(k)}] = \theta\left(\frac{1}{n} + \cdots + \frac{1}{n-k+1}\right) \\
> & \text{for i.i.d. exponential } X_i \text{ with mean } \theta
> \end{aligned}
> $$

> [!example]- What is the mean lifetime of the system? {Example}
> A system fails as soon as either of two independent components fails. The lifetimes are exponential with means 10 and 15.
>
> > [!answer]-
> > - The system's lifetime is the minimum of the two lifetimes.
> > - The rates are $\frac{1}{10}$ and $\frac{1}{15}$, which add to $\frac{1}{6}$.
> > - The minimum is exponential with rate $\frac{1}{6}$, so the mean lifetime is 6.

> [!example]- Three components have i.i.d. exponential lifetimes with mean 10. What is the expected time until all three have failed? {Example}
> - All three have failed at the maximum, $X_{(3)}$.
> - Three components survive for the first gap, then two, then one.
> - The expected time is
>
> $$E[X_{(3)}] = 10\left(\frac{1}{3} + \frac{1}{2} + 1\right) = 18.33$$

## Draws without replacement

When $n$ distinct numbers are drawn without replacement from $1, 2, \ldots, N$, the $k$th smallest equals $x$ when $x$ is drawn, $k - 1$ draws are below it and $n - k$ are above it:

> $$P(X_{(k)} = x) = \frac{\binom{x-1}{k-1}\binom{N-x}{n-k}}{\binom{N}{n}}$$

> [!example]- Three numbers are drawn without replacement from 1 to 10. What is the probability that the middle one is 5? {Example}
> - One of the 4 numbers below 5 is drawn, and one of the 5 numbers above it.
> - There are $\binom{10}{3} = 120$ equally likely draws, so
>
> $$P(X_{(2)} = 5) = \frac{4 \times 5}{120} = \frac{1}{6}$$
