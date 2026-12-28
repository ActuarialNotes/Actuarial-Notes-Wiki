---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:e838d904cbbf296b92d11e087bed2e59cfacc1747183b6db3a7c195f5d8004e9
  sources:
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §5.1 geometric P(T=j)=q^{j−1}p (p.185, PDF p.193); P(T>k)=q^k and memoryless P(T>r+s|T>r)=q^s (p.186, PDF p.194), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Bernoulli Trials > The Geometric Distribution: N trial number of first success, M=N−1 failures; P(N>n)=(1−p)^n; memoryless property; E(N)=1/p, var(N)=(1−p)/p²; E(M)=(1−p)/p, var(M)=(1−p)/p², read 2026-12-19, sha256:505e140bf2af5fc070e9d1e4d1e7c49b9ff7b338d87a733deae797ae3ad82178 — https://www.randomservices.org/random/bernoulli/Geometric.html"
    - "CAS, Tables for Exam MAS-I (version date 01/15/2018), p.1; p.15 App. B.2.1.2 Geometric–β: p_k=β^k/(1+β)^{k+1}, E=β, Var=β(1+β), read 2026-12-19, sha256:cb5674138a67f7a498b8cc90357144fd121cbcbbc7487f214557b105611a69b4 — https://www.casact.org/sites/default/files/2021-03/masi_tables.pdf"
    - "SOA, Exam FAM syllabus (2027 February), Topic 2 outcomes e-g (a,b,0) class (p.3); Loss Models Ch. 6 (p.8), read 2026-12-19, sha256:da98474b74b0a9e9153b8ce198f30195dfbe394b3e300e785e58f12663b447e4 — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-2-fam-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Poisson process > The Poisson Distribution: P(N_t=0)=e^{-rt}; independent counts on disjoint intervals, read 2026-12-19, sha256:cf3d0aacfdb40291bb729d32f6f7692b39e4c4a13a1e09f86ef8826bef61f688 — https://www.randomservices.org/random/poisson/Poisson.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.4.0 chain rule for conditional probability, read 2026-12-19, sha256:710a9dc4a4649d3297aa9f12e83f4f17ac918720454ea919d507f7354e6c4150 — https://www.probabilitycourse.com/chapter1/1_4_0_conditional_probability.php"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 2 learning objective: geometric (PDF p.3), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "SOA, Probability Exam syllabus, January 2027, all 7 pp.: outcomes pp.2-4, suggested texts pp.5-7, read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Geometric Distribution.md
---

![[Media/Figures/Geometric_Distribution.svg|340]]

A **Geometric Distribution** is the distribution of the number of independent trials up to and including the first success, when each trial succeeds with the same probability $p$. For a geometric random variable $X$, the probability that the first success comes on trial $k$ is

> $$P(X = k) = (1-p)^{k-1}p$$

- $k = 1, 2, 3, \ldots$

> [!idea] The idea
> The first success comes on trial $k$ only if the $k - 1$ trials before it all fail.

> [!example]- What is the probability that the first claim is on the 3rd policy? {Example}
> Each policy in a file independently has a 20% chance of a claim. An analyst reviews policies one at a time.
>
> > [!answer]-
> > - The first two policies have no claim, each with probability 0.8.
> > - The third has a claim, with probability 0.2.
> > - The probability is $0.8^2 \times 0.2 = 0.128$.

![[Media/Geometric_pmf.svg|500]]

## Mean and variance of the geometric distribution

The mean of a geometric random variable is

> $$E[X] = \frac{1}{p}$$

and its variance is

> $$\text{Var}(X) = \frac{1-p}{p^2}$$

> [!example]- How many policies does the analyst expect to review up to and including the first claim, and with what variance? {Example}
> Each policy has a 20% chance of a claim.
>
> > [!answer]-
> > - The mean is $1/0.2 = 5$ policies.
> > - The variance is $0.8/0.2^2 = 20$.

## Probability that the first success comes after trial $n$

More than $n$ trials are needed exactly when the first $n$ trials all fail, so

> $$P(X > n) = (1-p)^n$$

It follows that $P(X \le n) = 1 - (1-p)^n$, and $P(X \ge n) = (1-p)^{n-1}$.

> [!example]- Each policy has a 20% chance of a claim. What is the probability that none of the first 3 policies has a claim? {Example}
> - No claim in the first 3 is the event $X > 3$.
> - $P(X > 3) = 0.8^3 = 0.512$.

## Memorylessness

The geometric distribution is memoryless. Given that the first $m$ trials failed, the remaining wait has the same geometric distribution:

> $$P(X > m + n \mid X > m) = P(X > n)$$

Because the trials are independent, conditioning on earlier trials leaves the later ones unchanged. If a die's first roll is known not to be a 5, the wait for a 5 starts again on roll 2 with the same $p = 1/6$.

> [!example]- What is the probability that the first claim comes after the 10th policy? {Example}
> Eight policies have been reviewed with no claim. Each has a 20% chance of a claim.
>
> > [!answer]-
> > - By memorylessness, $P(X > 10 \mid X > 8) = P(X > 2)$.
> > - $P(X > 2) = 0.8^2 = 0.64$.

> [!trap] Counting the wait from the start
> After 8 failures, the remaining wait is geometric from the next trial. Answering $0.8^{10} = 0.107$ ignores the condition.

## Counting failures before the first success

Some questions count the failures before the first success, $N = X - 1$, which starts at 0. Its probability function is

> $$P(N = k) = (1-p)^k p$$

- $k = 0, 1, 2, \ldots$

Its mean is $(1-p)/p$, one less than the mean of $X$, and its variance is the same, $(1-p)/p^2$.

> [!example]- A claim count has $P(N = k) = \frac{1}{3}\left(\frac{2}{3}\right)^k$ for $k = 0, 1, 2, \ldots$. What are $E[N]$, $\text{Var}(N)$ and $P(N \ge 3)$? {Example}
> - The support starts at 0, so this is the failures form with $p = 1/3$.
> - The mean is $(2/3)/(1/3) = 2$.
> - The variance is $(2/3)/(1/9) = 6$.
> - $N \ge 3$ means the first 3 trials fail, so $P(N \ge 3) = (2/3)^3 = 0.2963$.

## The first event in a sequence of periods

When each period, such as a year, independently has the same probability $q$ of an event, the period of the first event is geometric with $p = q$. A life with a constant probability $q$ of dying each year, given survival to the start of it, dies in year $k$ with probability $(1-q)^{k-1}q$. The probability of being alive at the start of year $k$ is the product of the one-year [[Survival Model|survival]] probabilities before it.

> [!example]- What is the probability that the first accident is in year 4? {Example}
> A driver's accidents each year are Poisson with mean 0.2, independently from year to year.
>
> > [!answer]-
> > - A year has an accident with probability $1 - e^{-0.2}$.
> > - The first 3 years have none, with probability $e^{-0.2 \times 3} = e^{-0.6}$.
> > - The probability is $e^{-0.6}(1 - e^{-0.2})$, which is $0.0995$.

## On other exams

Loss Models (FAM, MAS-I) writes the count of failures before the first success with $\beta = (1-p)/p$:

> $$P(N = k) = \frac{\beta^k}{(1+\beta)^{k+1}}$$

- $\beta$ is the mean, and the variance is $\beta(1 + \beta)$.
