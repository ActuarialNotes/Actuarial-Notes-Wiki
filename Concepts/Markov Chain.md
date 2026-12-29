---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:ec1d4f583bf2849bc696e1de2e4c744cd516b4383f93f81c7b3325d40cb9c408
  sources:
    - "Ross, Introduction to Probability Models, Ch. 4 'Markov Chains' (course-hosted copy on the NTNU TMA4265 page; an earlier edition than the 2026 MAS-I outline lists), §4.1 Eq. (4.1), row sums and P p.185; Ex. 4.4 (recording the history in the state) pp.186-187; §4.2 Eq. (4.2), P(n) = P^n and Ex. 4.8 pp.189-190; §4.4 period, positive recurrence in finite chains p.204, Theorem 4.1 and Remarks (ii)-(iii) pp.205-206, Ex. 4.17 p.206, sha256:9f01ac6c0ef8a6a641de075fe6af109d7215bad8c33734807fd654d4a1ad53e1 — https://arvidn.folk.ntnu.no/TMA4265/Chap%204%20from%20Ross.pdf"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., GNU FDL), §11.1 pp.406-407 (PDF pp.414-415), two-step sum over paths and Theorem 11.1; §11.3 Theorems 11.7-11.8 pp.434-435 (PDF pp.442-443), limiting matrix and fixed vector, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Siegrist, Random (randomservices.org), 'Discrete-Time Markov Chains' (Markov property, homogeneity, P_m P_n = P_{m+n}), sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html"
    - "Siegrist, Random, 'Stationary and Limiting Distributions' (irreducible, positive recurrent, aperiodic chain: unique invariant distribution, limit independent of the initial state), sha256:d4719c5e1cb9ad3be4fbf84c8dd849390f7d1ad15ced112f6312be83e5545680 — https://www.randomservices.org/random/markov/Limiting.html"
    - "Daniel, 'Multi-state transition models with actuarial applications' (2004; CAS/SOA reprint), Example 1.17 and Theorem 1.18, PDF p.7 (a two-step probability as the sum over paths, equal to the entry of Q^2), sha256:0ca2c70a5c022a0032026ae139bd59e9fee3142d0455ed071e2d8698573200f8 — https://www.casact.org/sites/default/files/database/studynotes_daniel.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Markov Chain.md
---

A **Markov Chain** is a [[Stochastic Processes|stochastic process]] $\{X_n, n = 0, 1, 2, \ldots\}$ with a finite or countable set of states in which, given the present state, the next state is independent of the past states. If the chain is in state $i$ at time $n$, the probability that it is in state $j$ at time $n + 1$ is

> $$P(X_{n+1} = j \mid X_n = i, X_{n-1} = i_{n-1}, \ldots, X_0 = i_0) = P_{ij}$$

- $i_0, \ldots, i_{n-1}$ are the states the chain occupied at times $0, \ldots, n-1$.
- $P_{ij}$ is the transition probability from state $i$ to state $j$, and it does not depend on $n$.
- $P_{ij} \ge 0$, and $\sum_j P_{ij} = 1$ for every state $i$.

The transition probabilities form the [[Transition Probability Matrix|transition probability matrix]] $\mathbf{P}$, whose row $i$ is the distribution of the next state when the chain is in state $i$. Each row sums to 1 because from state $i$ the chain must move to some state.

Because only the present state matters, two paths of the chain that are in the same state at the same time have the same probabilities for every later step. A chain observed partway through therefore restarts from its current state. When the probabilities of the next step depend on more of the history than the current state, the process becomes a Markov chain once [[Transition Probability Matrix#Defining the states from the history|each state records that history]].

> [!example]- What is the transition probability matrix? {Example}
> Each day a commuter either drives (state 1) or takes the train (state 2). After a day of driving she drives the next day with probability 0.7, and after a day on the train she takes the train the next day with probability 0.6.
>
> > [!answer]-
> > - Row 1 is the distribution of tomorrow's state after a day of driving: $P_{11} = 0.7$, and its complement is $P_{12} = 1 - 0.7 = 0.3$.
> > - Row 2 is the distribution after a day on the train: $P_{22} = 0.6$ and $P_{21} = 1 - 0.6 = 0.4$.
> > - The transition probability matrix is therefore
> >
> > $$\mathbf{P} = \begin{bmatrix} 0.7 & 0.3 \\ 0.4 & 0.6 \end{bmatrix}$$

## Multi-step transition probabilities

The probability that a chain now in state $i$ is in state $j$ after $n$ steps is

> $$P_{ij}^{n} = (\mathbf{P}^n)_{ij}$$

- $(\mathbf{P}^n)_{ij}$ is the entry in row $i$ and column $j$ of the $n$th power of $\mathbf{P}$.

This follows from the [[Chapman-Kolmogorov Equations|Chapman-Kolmogorov equations]]. Row $i$ of $\mathbf{P}^n$ is the distribution of the state $n$ steps after the chain is in state $i$. Each entry $P_{ij}^{n}$ is the sum, over every path of intermediate states from $i$ to $j$, of the product of the transition probabilities along the path.

> [!example]- The commuter took the train today. What is the probability that she drives two days from now? {Example}
> - She can drive tomorrow and again the day after, with probability $P_{21}P_{11} = 0.4 \times 0.7 = 0.28$.
> - She can take the train tomorrow and drive the day after, with probability $P_{22}P_{21} = 0.6 \times 0.4 = 0.24$.
> - The probability is the sum over the two paths, $P_{21}^{2} = 0.28 + 0.24 = 0.52$.

## Long-run probabilities

For an [[Recurrent and Transient States#Communicating states and classes|irreducible]], [[Recurrent and Transient States#The period of a state|aperiodic]] chain with finitely many states, the long-run probability $\pi_j$ of state $j$ is the solution of

> $$\pi_j = \sum_i \pi_i P_{ij}$$

- $\sum_j \pi_j = 1$.

The probabilities $\pi_j$ form the [[Stationary Distribution|stationary distribution]] of the chain. Each $\pi_j$ is the long-run proportion of time the chain spends in state $j$, and it is also the limit of $P_{ij}^{n}$ as $n \to \infty$ for every starting state $i$.

> [!example]- In the long run, on what proportion of days does the commuter drive? {Example}
> - The balance equation for state 1 is $\pi_1 = 0.7\,\pi_1 + 0.4\,\pi_2$, so $0.3\,\pi_1 = 0.4\,\pi_2$.
> - With $\pi_1 + \pi_2 = 1$, $\pi_1 = \frac{0.4}{0.3 + 0.4} = \frac{4}{7}$.
> - She drives on $\frac{4}{7} = 0.571$ of days in the long run.

> [!trap] Using one path for a multi-step probability
> A multi-step transition probability sums over every path of intermediate states. For the commuter on the train today, the path through driving tomorrow gives only $0.28$, but the probability of driving in two days is $0.28 + 0.24 = 0.52$.
