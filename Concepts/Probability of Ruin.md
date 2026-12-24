---
aliases:
  - Ruin Probability
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:b01aa8ba9acf70514f24bae74db87fe86325dce0c1f33168b1a6fef68c74215a
  sources:
    - "arXiv 2112.07405, p. 14, section 4.1 (exponential claims), sha256:421e9618e458ed0460621d83f119c49b331a299e11e0bc9c0934532496b86402 — https://arxiv.org/pdf/2112.07405"
    - "CAS, Overview of Enterprise Risk Management (2003), p. 19, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), paragraph 6.90, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability of Ruin.md
---
A **Probability of Ruin** is the probability that an insurer's losses use up its capital, either within a set period or at any time in the future. Capital can be set by choosing the highest probability of ruin the insurer will accept.

Over one year, with opening capital $u$ and premiums after expenses $P$, the probability of ruin is

> $$\Pr(\text{ruin}) = \Pr(S > u + P)$$

- $S$ is the total claims of the year.

> [!example]- What is this insurer's one-year probability of ruin? {Example}
> Opening capital is $\$30$ million, premiums after expenses are $\$95$ million, and total claims are normal with a mean of $\$90$ million and a standard deviation of $\$15$ million.
>
> - The insurer is ruined if claims exceed $30 + 95 = \$125$ million.
> - $\Pr(S > 125) = 1 - \Phi\!\left(\dfrac{125 - 90}{15}\right) = 1 - \Phi(2.33) = 1.0\%$.

## Capital for a chosen probability

Turned around, the capital that holds the probability of ruin to $\varepsilon$ is

> $$u = F_S^{-1}(1 - \varepsilon) - P$$

- $F_S^{-1}(1 - \varepsilon)$ is the $100(1 - \varepsilon)$th percentile of total claims.

Finding capital from the probability is a Value at Risk calculation ([[Risk Measure]]).

> [!example]- How much capital cuts the insurer's probability of ruin to 0.5%? {Example}
> - The 99.5th percentile of claims is $90 + 2.576(15) = \$128.6$ million.
> - The capital needed is $128.6 - 95 = \$33.6$ million.
> - The insurer must add $\$3.6$ million to its $\$30$ million.

## Ruin at any time

In the classical model, claims arrive as a [[Poisson Process|Poisson process]] and premiums come in at a steady rate. The surplus at time $t$ is

> $$U(t) = u + ct - S(t)$$

- $c$ is the premium per unit of time, which includes a loading above expected claims.
- $S(t)$ is the total claims up to time $t$.

Ruin happens the first time $U(t)$ falls below zero. When claims are exponential, the probability that this ever happens is

> $$\psi(u) = \frac{1}{1 + \theta}\,\exp\!\left(-\frac{\theta\,u}{(1 + \theta)\,m}\right)$$

- $\theta$ is the premium loading, so $c$ is $1 + \theta$ times expected claims.
- $m$ is the mean claim.

> [!example]- How does capital change the chance that this insurer is ever ruined? {Example}
> Claims are exponential with a mean of $\$1$ million and the premium loading is 25%.
>
> - With no capital, $\psi(0) = 1/1.25 = 80\%$.
> - With $\$10$ million, $\psi(10) = 0.8\,e^{-0.25(10)/1.25} = 0.8\,e^{-2} = 10.8\%$.
> - For 1%, solve $0.8\,e^{-0.2u} = 0.01$, which gives $u = 5\ln 80 = \$21.9$ million.

## Ruin by simulation

Most insurers are too complicated for a formula. A [[Stochastic Model|stochastic model]] projects many paths and counts those on which capital falls below zero. In an example in the International Actuarial Association's 2004 solvency report, 50,000 scenarios are run and required capital is the starting surplus that leaves 5% of them ruined.

## What it leaves out

The probability of ruin says nothing about how large the shortfall is. Two insurers can each have a 1% chance of ruin while one would fail to pay $\$5$ million and the other $\$500$ million. Tail Value at Risk and the expected policyholder deficit take account of the size as well.

> [!trap] Mixing the time horizons
> A 1% chance of ruin in one year is a much weaker standard than a 1% chance of ever being ruined. State the period beside every ruin probability.
