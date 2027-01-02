---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:a8a77f6fecfead52f61d8201b7685aab2a6bcb4dab363c1e03b2347afd0b2162
  sources:
    - "Tse, Nonlife Actuarial Models, the author's own lecture slides for Chapter 8, §§8.3-8.4, Theorem 8.1, Table 8.2, pp.31-51, sha256:8407bac9845c8175ce2e2dc0f807c31791a98c7649eaf61e31cddad04cfc38c0 — http://www.mysmu.edu/faculty/yktse/NAM/NAM_S8.pdf"
    - "Frees et al., Loss Data Analytics (open text), §§9.3.1, 9.5.1-9.5.3, Example 9.5.1, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html"
    - "Frees et al., Loss Data Analytics (open text), §§16.3.1-16.3.2, Table 16.1, sha256:66a757e0d3dfdac6e4196cd9458ad437bb4ea690dca28797e4c1fe403c5f9e92 — https://openacttexts.github.io/Loss-Data-Analytics/CAppB.html"
    - "Frees et al., Loss Data Analytics (open text), §4.4.4, sha256:c5fe1ff26cec4dee6f8bcc285b75c840202c947246f7b5d5598f9b837ccad021 — https://openacttexts.github.io/Loss-Data-Analytics/ChapModelSelection.html"
    - "Gelman et al., Bayesian Data Analysis, 3rd ed. (author-hosted edition), §2.5, eqs. 2.11-2.12, pp.41-42 (PDF pp.51-52), sha256:246f7d34daad4971d40fa247f1045bf3fce4f912dcea9b4267b161ee7a70b306 — https://sites.stat.columbia.edu/gelman/book/BDA3.pdf"
    - "CAS Exam MAS-II Content Outline (v06 2026_1_13), pp.2-4: Domain A tasks; Tse Chapters 6.1-6.3, 7.1-7.4, 8.1-8.2, 9.1-9.2, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Exact Credibility.md
---

**Exact Credibility** is the case in which the [[Bühlmann Credibility|Bühlmann]] credibility premium equals the [[Bayesian Credibility|Bayesian premium]] $E[\mu(\Theta) \mid \mathbf{X}]$ exactly, not approximately. It happens precisely when the Bayesian premium is itself linear in the observations $X_1, \ldots, X_n$:

> $$E[\mu(\Theta) \mid \mathbf{X}] = Z\bar{X} + (1 - Z)\,\mu$$

> $$Z = \frac{n}{n + v/a}$$

- $\mu = E[\mu(\Theta)]$ is the collective mean.
- $v$ is the [[Expected Value of Process Variance|expected value of the process variance]] and $a$ the [[Variance of Hypothetical Means|variance of the hypothetical means]], so $v/a$ is the Bühlmann $k$.

> [!example]- A claim probability has a Beta$(3, 7)$ prior. A risk has 2 claims in 5 years. What are the Bayesian premium and the Bühlmann estimate? {Example}
> - The posterior is Beta$(3 + 2, 7 + 3)$, so the Bayesian premium is $5/15 = 0.3333$.
> - For the beta prior $k = a + b = 10$, so $Z = 5/(5 + 10) = 1/3$.
> - The Bühlmann estimate is $\tfrac{1}{3}(0.4) + \tfrac{2}{3}(0.3) = 0.3333$, the same value.

> [!idea] The idea
> Bühlmann credibility is the best linear estimate, so it equals the Bayesian premium whenever the Bayesian premium is linear.

The Bühlmann estimate minimises $E\big[(\mu(\Theta) - \alpha_0 - \sum_j \alpha_j X_j)^2\big]$ over *linear* functions of the data. The Bayesian premium minimises the same expected squared error over *all* functions. If the Bayesian premium happens to be linear, it is in the smaller class and must be the Bühlmann optimum. Otherwise Bühlmann is the best linear approximation to it.

## Linear exponential family with a conjugate prior

Exact credibility is guaranteed when the model distribution is in the linear exponential family,

> $$f(x \mid \theta) = \frac{p(x)\,e^{r(\theta)x}}{q(\theta)}$$

and the prior is its natural [[Conjugate Prior|conjugate prior]] (subject to a mild condition on the prior's tails). The family covers the Poisson, binomial, negative binomial, normal with known variance, exponential, and gamma with known shape. The posterior is then in the prior's family, its mean is linear in $\bar{X}$, and a prior parameter plays the role of $k$:

1. Poisson$(\Lambda)$ with $\Lambda \sim$ gamma($\alpha$, scale $\beta$): $k = 1/\beta$.
2. Bernoulli$(Q)$ with $Q \sim$ beta$(a, b)$: $k = a + b$.
3. Normal$(\Theta, \sigma^2)$ with $\Theta \sim$ normal$(\mu, \tau^2)$: $k = \sigma^2/\tau^2$.
4. Exponential with mean $\Theta$, $\Theta \sim$ inverse gamma$(\alpha, \beta)$: $k = \alpha - 1$.

On the exam, recognise a conjugate pair and read $k$ from the prior, skipping the [[Posterior Distribution|posterior]] algebra.

> [!example]- What are the Bayesian premium and the Bühlmann estimate? {Example}
> A risk's claim sizes are exponential with mean $\Theta$, and $\Theta$ is inverse gamma with $\alpha = 3$ and $\beta = 2{,}000$. The risk has $4$ claims totalling $\$6{,}000$.
>
> > [!answer]-
> > - The posterior is inverse gamma with parameters $3 + 4 = 7$ and $2{,}000 + 6{,}000 = 8{,}000$, so the Bayesian premium is $8{,}000/6 = 1{,}333.33$.
> > - Each claim is one observation, so $n = 4$. Here $\mu(\Theta) = \Theta$ and $v(\Theta) = \Theta^2$.
> > - For the inverse gamma, $E[\Theta] = 1{,}000$ and $E[\Theta^2] = \beta^2/[(\alpha - 1)(\alpha - 2)] = 2{,}000{,}000$.
> > - So $v = E[\Theta^2] = 2{,}000{,}000$ and $a = E[\Theta^2] - E[\Theta]^2 = 1{,}000{,}000$, and $Z = 4/(4 + 2) = 2/3$.
> > - The Bühlmann estimate is $\tfrac{2}{3}(1{,}500) + \tfrac{1}{3}(1{,}000) = 1{,}333.33$, and $k = \alpha - 1 = 2$ could have been read straight off the prior.

The normal–normal case reappears in mixed models: with known [[Variance Components|variance components]], the [[Best Linear Unbiased Predictor|BLUP]] of a normal random effect is its posterior mean, which is credibility-weighted for exactly this reason.

## When the Bayesian premium is not linear

With a discrete prior, or a uniform prior on a Poisson mean, the Bayesian premium is not linear in the data, and the two estimates differ. Bühlmann is then the best straight-line fit to the Bayesian premium.

> [!example]- What are the Bühlmann estimates? {Example}
> Drivers are 75% good (Poisson mean $0.2$) and 25% bad (Poisson mean $0.6$). The Bayesian premiums after one year with 0, 1 and 2 claims are $0.2731$, $0.3605$ and $0.4672$.
>
> > [!answer]-
> > - $\mu = 0.75(0.2) + 0.25(0.6) = 0.30$, and $v = E[\Lambda] = 0.30$ because the counts are Poisson.
> > - $a = 0.75(0.04) + 0.25(0.36) - 0.30^2 = 0.03$, so $Z = 1/(1 + 0.30/0.03) = 1/11$.
> > - The Bühlmann estimate is $\tfrac{1}{11}N + \tfrac{10}{11}(0.30)$, giving $0.2727$, $0.3636$ and $0.4545$ for $N = 0, 1, 2$.
> > - Bühlmann rises by the same $0.0909$ per claim, while the Bayesian premium rises by about $0.087$ and then by about $0.107$.

> [!trap] Assuming the two always agree
> Bühlmann equals Bayes only when the Bayesian premium is linear. With a discrete prior, such as two risk classes, compute the two estimates separately.
