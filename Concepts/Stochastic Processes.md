---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:56b33a6cdcda1707ea33a637ab20e84a459cf74ebac47526dc155b60f202290d
  sources:
    - "Daniel, Poisson Processes (and Mixture Distributions), CAS MAS-I study note, PDF pp.3-4, sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Siegrist, Random, markov/General, time space and state space, sha256:69b4f54fd8c976d8a7093b3bfb9e0b3e836aa60794d1ad262e55c9b4b27f043c — https://www.randomservices.org/random/markov/General.html"
    - "Siegrist, Random, markov/Discrete, Chapman-Kolmogorov equation, sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html"
    - "Ross, Introduction to Probability Models, Ch. 4 Markov Chains, eq. 4.1 and Example 4.4, PDF pp.1-2, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stochastic Processes.md
---

![[Media/Figures/Stochastic_Processes.svg|340]]

A **Stochastic Process** $\{X(t), t \in T\}$ is a collection of [[Random Variable|random variables]] indexed by a set $T$. The index $t$ is usually time, and $X(t)$ is the state of the process at time $t$.

A stochastic process is classified by its index set $T$ and by its state space, the set of values that $X(t)$ can take:

|  | Discrete state space | Continuous state space |
| --- | --- | --- |
| **Discrete time**, $t = 0, 1, 2, \ldots$ | A [[Markov Chain]] of a policyholder's rating class | A [[Time Series]] of monthly loss ratios |
| **Continuous time**, $t \ge 0$ | A [[Counting Process]] of claims | A [[Compound Poisson Process]] of aggregate losses |

> [!example]- What are the index set and state space of $\{N(t), t \ge 0\}$, and the distribution of the claims reported in the first six months? {Example}
> Claims are reported as a Poisson process at a rate of 4 per month, and $N(t)$ is the number of claims reported by time $t$.
>
> > [!answer]-
> > - The index set is $t \ge 0$, so the process is in continuous time.
> > - $N(t)$ takes the values $0, 1, 2, \ldots$, so the state space is discrete.
> > - In a [[Poisson Process|Poisson process]] with rate $\lambda$, the number of events in an interval of length $t$ is Poisson with mean $\lambda t$.
> > - The number of claims in the first six months, $N(6)$, is Poisson with mean $4 \times 6 = 24$.

## The Markov property

A discrete-time process $\{X_n, n = 0, 1, 2, \ldots\}$ has the Markov property when the distribution of the next state depends on the past only through the present state. For all states $i$ and $j$, the Markov property is

> $$P(X_{n+1} = j \mid X_n = i, X_{n-1}, \ldots, X_0) = P(X_{n+1} = j \mid X_n = i)$$

A process with the Markov property is a [[Markov Chain|Markov chain]], and $P_{ij} = P(X_{n+1} = j \mid X_n = i)$ is its transition probability. The probability of moving from state $i$ to state $j$ in two steps is the sum over the state $k$ occupied after one step:

> $$P_{ij}^{2} = \sum_{k} P_{ik}\,P_{kj}$$

> [!example]- What is the probability that the insured is in class 2 two years from now? {Example}
> Each year an insured is in class 1 (standard) or class 2 (preferred). The class follows a Markov chain with $P_{11} = 0.8$, $P_{12} = 0.2$, $P_{21} = 0.3$ and $P_{22} = 0.7$. The insured is in class 1 this year.
>
> > [!answer]-
> > - The insured is in class 1 or class 2 next year, so sum over those two paths.
> > - The path through class 1 has probability $P_{11}P_{12} = 0.8 \times 0.2 = 0.16$.
> > - The path through class 2 has probability $P_{12}P_{22} = 0.2 \times 0.7 = 0.14$.
> > - The probability is $P_{12}^{2} = 0.16 + 0.14 = 0.30$.

## Expanding the state space

When the distribution of the next state depends on more than the present state, the process is not a Markov chain with those states. It becomes one when the state is redefined to include the history that the next step depends on. If the next state depends on the last two states, the state $(X_{n-1}, X_n)$ gives a Markov chain.

> [!example]- What is the probability of a claim two years from now? {Example}
> Each year a driver has a claim or no claim. The probability of a claim is 0.1 if neither of the two previous years had a claim, and 0.3 otherwise. The driver had no claim in either of the last two years.
>
> > [!answer]-
> > - The probability of a claim depends on the last two years, so the state is the pair (last year, this year).
> > - The state now is (no claim, no claim), so a claim next year has probability 0.1.
> > - If there is a claim next year, the state becomes (no claim, claim), and a claim the year after has probability 0.3.
> > - If there is no claim next year, the state stays (no claim, no claim), and a claim the year after has probability 0.1.
> > - The probability is $0.1 \times 0.3 + 0.9 \times 0.1 = 0.03 + 0.09 = 0.12$.

> [!trap] Using only the last state when the probabilities depend on more history
> If the transition probabilities depend on the last two states, a chain built on the last state alone gives the wrong multi-step probabilities. In the driver example, treating every claim-free year as leading to a claim with probability 0.1 ignores that a claim-free year that follows a claim leads to a claim with probability 0.3.
