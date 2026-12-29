---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:cbbe133064e453fcfc36cefca80e7f5f9776cc74185ada28e64d463e8e330931
  sources:
    - "Stanford STATS 200 (Autumn 2016), Lecture 14, Theorem 14.1 and its regularity conditions (common support, interior θ0, differentiable log-likelihood, unique score root); I(θ) = Var[z] = −E[z′]; Example 14.2 Poisson I(λ) = 1/λ, pp.14-1–14-2, sha256:bca5236cb18dfe151c931cf0087de47939ab0795ef1a232ed782929f7fa34d7d — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture14.pdf"
    - "Stanford STATS 200 (Autumn 2016), Lecture 15: I(θ) as expected curvature (p.15-3); Theorem 15.4 Var[T] ≥ 1/(nI(θ)); variance of the sample score nI(θ); an unbiased estimator is efficient if its variance equals the bound, and the MLE is asymptotically efficient (p.15-4), sha256:7e9d32d62f5b6fe7374924822c86b27c81b36ee2b25ea596ca774f7678287247 — https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/Lecture15.pdf"
    - "Siegrist, Random, §6.5 Best Unbiased Estimators: Cramér–Rao lower bound for a random sample in both derivative forms; does not apply to Uniform[0, a], whose support depends on a, sha256:0d9765c5c7b5b8a54b29fc45c3a435d20e2a9200e027609658345087dedcd531 — https://www.randomservices.org/random/point/Unbiased.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: likelihood and log-likelihood of a random sample; interior and boundary maxima; invariance; normal MLEs M and T²; Uniform[0, h]: MLE X_(n), mean nh/(n+1), bias −h/(n+1), variance nh²/((n+1)²(n+2)), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Penn State STAT 415, Lesson 7 §7.1 Properties of MLEs: consistent, equivariant and asymptotically normal, 'subject to some regularity conditions'; Example 7.1 normal MLEs, sha256:d4a4aa751b770b67b0acc48d6e26af1b745d456c3eed2660e10b38dbabaebcec — https://online.stat.psu.edu/stat415/Lesson07.html"
    - "Frees et al., Loss Data Analytics, Appendix C §17.2.2 Asymptotic Properties of MLE: consistent, asymptotically normal and efficient 'under certain regularity conditions'; variance estimated from the observed Fisher information, sha256:3d597f08f5d5e9a3ec4283da37ed9b7f1a637796e1761aac8f977fe2f34a6211 — https://openacttexts.github.io/Loss-Data-Analytics/CAppC.html"
    - "Goldburd, Khare & Tevet, Generalized Linear Models for Insurance Rating: §2.3.1 standard error of a coefficient in GLM output; §6.1.1 'A GLM is fit by finding the set of parameters for which the likelihood is the highest', sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Rodríguez, Generalized Linear Model Theory (Appendix B): iterative weighted least squares leads to the maximum likelihood estimates; large-sample variance from the information matrix, B.2, sha256:92bc67a6a2fc52a0ffa2babfd7a13e175b2babb52dd28f778d5e307cc65aa286 — https://grodri.github.io/glms/notes/a2.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain B tasks 1–9 (PDF p.4); readings Hogg §§4.5–4.7, 6.1–6.5, 7.1–7.6, 9.4 and Tse §§12.1, 12.3 (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fisher Information.md
---

![[Media/Figures/Fisher_Information.svg|340]]

The **Fisher Information** $I(\theta)$ is a measure of how precisely one observation determines a parameter $\theta$, given by the expected curvature of its log-density. For one observation $X$ with density $f(x \mid \theta)$, the Fisher information is

> $$I(\theta) = -E\left[\frac{\partial^2}{\partial \theta^2} \ln f(X \mid \theta)\right]$$

Under regularity conditions, which include that the support of $f$ does not depend on $\theta$, it is also the variance of the score, the expected square of the first derivative:

> $$I(\theta) = E\left[\left(\frac{\partial}{\partial \theta} \ln f(X \mid \theta)\right)^2\right]$$

A large $I(\theta)$ means a sharply peaked log-likelihood and a precisely estimated parameter. A small $I(\theta)$ means a flat log-likelihood. The score is 0 at the maximum likelihood estimate, but the information has no special feature there, such as a zero or a minimum, so a plot of $I(\theta)$ cannot locate the estimate.

> [!example]- Claim counts follow a [[Poisson Distribution|Poisson distribution]] with mean $\lambda$. What is the Fisher information of $\lambda$ for one observation? {Example}
> - The log-density is $\ln f(x \mid \lambda) = -\lambda + x\ln\lambda - \ln x!$.
> - The first derivative is $-1 + x/\lambda$, and the second derivative is $-x/\lambda^2$.
> - Taking the negative expected value gives $I(\lambda) = E[X]/\lambda^2 = \lambda/\lambda^2$.
> - The Fisher information is $I(\lambda) = 1/\lambda$.

## Information in a sample

Information adds over independent observations. The Fisher information of a [[Random Sample|random sample]] of size $n$ is

> $$I_n(\theta) = n\,I(\theta)$$

> [!example]- Claim sizes are exponential with mean $\theta$. What is the Fisher information of $\theta$ in a sample of 50 claims, evaluated at $\theta = 1{,}000$? {Example}
> - The log-density is $\ln f(x \mid \theta) = -\ln\theta - x/\theta$.
> - The second derivative is $1/\theta^2 - 2x/\theta^3$.
> - Its negative expected value, with $E[X] = \theta$, is $I(\theta) = -1/\theta^2 + 2/\theta^2 = 1/\theta^2$.
> - For 50 claims at $\theta = 1{,}000$, the information is $50/1{,}000^2 = 0.00005$.

## Variance of the maximum likelihood estimator

Under regularity conditions, which include that the support of $f(x \mid \theta)$ does not depend on $\theta$, the [[Maximum Likelihood Estimation|maximum likelihood estimator]] $\hat{\theta}$ for a large sample is approximately normal with mean $\theta$ and variance

> $$\text{Var}(\hat{\theta}) \approx \frac{1}{n\,I(\theta)}$$

This is the [[Cramér-Rao Lower Bound|Cramér-Rao lower bound]]. In practice $\theta$ is replaced by $\hat{\theta}$, or $nI(\theta)$ by the observed information $-l''(\hat{\theta})$, the negative second derivative of the log-likelihood at the estimate. These are the standard errors printed in [[Parameter Estimate Tables|parameter estimate tables]].

> [!example]- A sample of 200 exponential claim sizes gives the maximum likelihood estimate $\hat{\theta} = 1{,}500$. What is an approximate 95% [[Confidence Interval|confidence interval]] for $\theta$? {Example}
> - For the exponential, $I(\theta) = 1/\theta^2$, so $\text{Var}(\hat{\theta}) \approx \theta^2/200$.
> - Replacing $\theta$ by 1,500, the standard error is $1{,}500/\sqrt{200} = 106.07$.
> - The interval is $1{,}500 \pm 1.96(106.07)$, which is $(1{,}292,\ 1{,}708)$.
