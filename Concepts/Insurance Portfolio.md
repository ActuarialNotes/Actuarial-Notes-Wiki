---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:53891b658d04e1cf4202d3a8ab026cc0a5c457a1b88171077290d57c115d7f75
  sources:
    - "Frees & Johnson (eds.), Loss Data Analytics, Version 1.1 (Aug 2020, open textbook), Ch.5, Chapter Preview and §5.1 (portfolio of n insurance contracts, S = X1 + ... + Xn with Xi the loss on contract i; an entire book of an insurer's business), sha256:09489050a45e6eb2ee0d96804458eb22c936a61716227e08ad0398b9cba870d4 — https://openacttexts.github.io/Loss-Data-Analytics/ChapAggLossModels.html"
    - "Frees et al., Loss Data Analytics (open text, arXiv:1808.06718v1, 2018), §1.2.3, PDF pp.20-21 ('the portfolio, or collection, of risks that an insurer has acquired'; insurers buy reinsurance on that portfolio), sha256:1df1831e7d67a072712a2945645b788f5974748143da267bb471b9a7bc3baf33 — https://arxiv.org/pdf/1808.06718v1"
    - "Siegrist, Random (randomservices.org, HTML fetched 2026-12-29), ch.3 §5 Covariance and Correlation, 'The Variance of a Sum' (sum of variances plus twice the pairwise covariances; uncorrelated case), sha256:23ef4758146296b9865ca3f82f0e849934a667dcc8643afaa28147ad146feef7 — https://www.randomservices.org/random/expect/Covariance.html"
    - "American Academy of Actuaries, Extreme Events and Property Lines Committee, Uses of Catastrophe Model Output (July 2018), pp.11, 20, 26 (PDF pp.15, 24, 30: book of business and portfolio; premiums commensurate with risk, risk selection, concentration; correlation between policies low for many claims but catastrophes cause many at once; exposure transferred to reinsurers), sha256:66a8390a3fa24c93d203b0dec3227811a8dcd15c3cf9c8a49459bf9265260bd6 — https://www.actuary.org/sites/default/files/files/publications/Catastrophe_Modeling_Monograph_07.25.2018.pdf"
    - "Marshall, Collings, Hodson & O'Dowd, A Framework for Assessing Risk Margins (2008), PDF p.11 (systemic risk is common across claim groups), pp.17-18 (event risk; legislative, political and claim inflation risk), p.24 (the larger the portfolio, the lower the volatility from random effects), sha256:534ad0edf3b2294d2d1421b1d17df1fc0837f1fe3a4e430db347a6abbcc8c774 — https://www.casact.org/sites/default/files/2021-03/7_Marshall_et_al.pdf"
    - "Daniel, \"Poisson processes (and mixture distributions)\", CAS Study Note (June 2008) — MAS-I syllabus reading, §1.3.3 p.12 (an insurer models each insured's claims as Poisson with λ varying randomly among insureds), sha256:e345451e9daae82b400aed77f2da0c96c361ed4fbdfd22456b8f711ca0d50888 — https://www.casact.org/sites/default/files/2021-03/MAS-I_Daniel_1.pdf"
    - "Mahler & Dean, 'Credibility', ch.8 of Foundations of Casualty Actuarial Science (SOA study note C-21-01), §5.3 PDF pp.100-101 (an insured's claims update its expected frequency), PDF p.111 (the principle underlying experience rating plans), sha256:bccdb7968ae276e041bf7f6eb5aea3aea473f1dc7739bc64352419c8a6a0f3c5 — https://www.soa.org/globalassets/assets/files/edu/C-21-01.pdf"
    - "CAS Exam 9 Content Outline v.1 (1 December 2026, for the April/May 2027 sitting), Domain A statement ('manage the total exposure from catastrophic events within an insurance portfolio'), PDF p.1, sha256:fc2a01ef0bf32676dfc97292f710a9b45c8aa0658cfb168740972113f25438fb — https://www.casact.org/sites/default/files/2026-03/Exam_9_CO_2026_Fall.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Portfolio.md
---

An **Insurance Portfolio**, or book of business, is the set of [[Insurance Policy|policies]] an [[Insurer|insurer]] holds, whose combined losses the insurer bears. If the portfolio has $n$ policies and $X_j$ is the loss on policy $j$ over a period, the total loss of the portfolio is

> $$S = X_1 + X_2 + \cdots + X_n$$

The [[Covariance#Variance of a sum|variance of the sum]] is

> $$\text{Var}(S) = \sum_{j=1}^{n} \text{Var}(X_j) + 2\sum_{j < k} \text{Cov}(X_j, X_k)$$

- $\text{Cov}(X_j, X_k)$ is the [[Covariance|covariance]] of the losses on policies $j$ and $k$.

When the policies are independent, every covariance is 0. Adding an independent policy then adds only its own mean to $E[S]$ and its own variance to $\text{Var}(S)$, and the [[Coefficient of Variation#Coefficient of variation of a pool of independent risks|coefficient of variation of a pool of independent risks]] falls as the number of policies grows. An insurance portfolio is a set of liabilities, and is distinct from an investment [[Portfolio|portfolio]] of assets.

> [!example]- What are the mean, the standard deviation and the coefficient of variation of the total loss? {Example}
> A portfolio has 1,000 independent policies, each with an annual loss of mean 1,000 and standard deviation 10,000.
>
> > [!answer]-
> > - The mean of the total loss is $1{,}000 \times 1{,}000 = 1{,}000{,}000$.
> > - The variance is $1{,}000 \times 10{,}000^2 = 10^{11}$, so the standard deviation is $316{,}228$.
> > - The coefficient of variation is $316{,}228/1{,}000{,}000 = 0.316$.

## Correlated policies

Policies exposed to a common event, such as a hurricane or a change in the legal environment, have correlated losses. For $n$ policies, each with mean $\mu$ and standard deviation $\sigma$, and with correlation $\rho$ between any two, the variance of the total loss is

> $$\text{Var}(S) = n\sigma^2 + n(n-1)\rho\,\sigma^2$$

and its coefficient of variation is

> $$\text{CV}(S) = \frac{\sigma}{\mu}\sqrt{\frac{1 + (n-1)\rho}{n}}$$

As $n$ grows, $\text{CV}(S)$ approaches $(\sigma/\mu)\sqrt{\rho}$ rather than 0. Adding correlated policies reduces the relative risk of the portfolio only down to this level. An insurer limits such concentrations through underwriting, pricing and [[Reinsurance|reinsurance]] ([[Catastrophe Exposure Management|catastrophe exposure management]]).

> [!example]- What is the coefficient of variation of the total loss for 1,000 homes and for 10,000 homes, and how does it compare with independent homes? {Example}
> Each home in a coastal portfolio has an annual loss with mean $\mu$ and standard deviation $10\mu$, and any two homes' losses have correlation 0.01.
>
> > [!answer]-
> > - With $n = 1{,}000$, $\text{CV}(S) = 10\sqrt{10.99/1{,}000} = 1.048$.
> > - With $n = 10{,}000$, $\text{CV}(S) = 10\sqrt{100.99/10{,}000} = 1.005$.
> > - Both are close to the limit $10\sqrt{0.01} = 1.0$.
> > - Independent homes give $10\sqrt{1/1{,}000} = 0.316$ and $10\sqrt{1/10{,}000} = 0.100$.

## Differences between policies

The policies in a portfolio also differ in their expected numbers of claims. A [[Mixed Poisson Process|mixed Poisson process]] models this by treating a policy's claim rate as a draw from a [[Mixing Distribution|mixing distribution]] across the portfolio. A policy's own claims then carry information about its rate, which is the basis of [[Experience Rating|experience rating]].
