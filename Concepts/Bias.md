---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:42c6d7a76966d11fabf53e080ddba35f70be0a379fb8d1fb61e37fb5ac613ed2
  sources:
    - "Siegrist, Random, §6.1 Estimators: bias(U) = E(U) − θ; mse(U) = var(U) + bias²(U); unbiased; asymptotically unbiased; mean-square consistent implies consistent; U² unbiased for θ² makes U negatively biased for θ, sha256:10914ffca9034209da0111918cfb534d60982bde0bba142a11d61d43114c6e2a — https://www.randomservices.org/random/point/Estimators.html"
    - "Siegrist, Random, §6.2 Method of Moments: matching sample and distribution moments; T² = (n−1)S²/n has bias −σ²/n; for normal samples mse(T²) = (2n−1)σ⁴/n² < mse(S²) = 2σ⁴/(n−1), sha256:43755b5bee6179fca8d7c1c964e7c6a9bb1a9de6f3916130100c69e666a3194e — https://www.randomservices.org/random/point/Moments.html"
    - "Siegrist, Random, §5.5 The Sample Variance: divisor n − 1, degrees of freedom, Σ(X_i − M)² = ΣX_i² − nM² with expected value (n − 1)σ², E(S²) = σ², E(S) ≤ σ, sha256:452e2841007fad173229a9bb069a4acdda8e0d0bc6c1632f7239ef585248b0c6 — https://www.randomservices.org/random/sample/Variance.html"
    - "Siegrist, Random, §6.3 Maximum Likelihood: likelihood and log-likelihood of a random sample; interior and boundary maxima; invariance; normal MLEs M and T²; Uniform[0, h]: MLE X_(n), mean nh/(n+1), bias −h/(n+1), variance nh²/((n+1)²(n+2)), mse 2h²/((n+1)(n+2)), (n+1)X_(n)/n unbiased, sha256:f8c94e3de84f7a025fd32395169938f37e7fd7958d5a8be9d56b54ed307d6ffd — https://www.randomservices.org/random/point/Likelihood.html"
    - "Penn State STAT 415, Lesson 2 §2.2.1 bias = E(u) − θ and Example 2.7 (normal sample, estimator of σ² with divisor n), sha256:bba8efe30ba4e66798f6d0ced600f8c9545648bf0c4f39ff98a9695f0ffe9b72 — https://online.stat.psu.edu/stat415/Lesson02.html"
    - "Penn State STAT 501, Lesson 10 §10.1 Outcome 2: an underspecified model yields biased regression coefficients and biased predictions, sha256:296f7dad27486d66f89a5471537a519103e0975c1e8e63837eca7392b9730ef2 — https://online.stat.psu.edu/stat501/Lesson10"
    - "Williams (Notre Dame), Specification Error: Omitted and Extraneous Variables: E(b1*) = β1 + β2·σ12/σ1²; no bias if the omitted variable is uncorrelated with X1 or β2 = 0, pp.1–2, sha256:ce84ec1a5c97a644fff151a33d7a13976a4f5c1014e444d51109d464fc75d716 — https://academicweb.nd.edu/~rwilliam/stats2/L41.pdf"
    - "Barocas, Hardt & Narayanan, Fairness and Machine Learning, Classification chapter: demographic parity (equal acceptance rates), separation (equal error rates), calibration by group P(Y=1 | R=r, A=a) = r, Propositions on which criteria conflict, sha256:5e79d7edb368116874869a54f02744e4c6d082b96a4507178ec6edd4d834f405 — https://fairmlbook.org/classification.html"
    - "Kleinberg, Mullainathan & Raghavan, Inherent Trade-Offs in the Fair Determination of Risk Scores: calibration within groups by score, balance for the positive and negative classes, Theorem 1.1, PDF pp.4–5, sha256:97ed02adbde438ee1e1e67496f4c62fd82e233c1fce6ce526d5c322177555cc6 — https://arxiv.org/pdf/1609.05807"
    - "Chouldechova, Fair prediction with disparate impact: FPR = p/(1−p) · (1−PPV)/PPV · (1−FNR), eq. (2.4), PDF pp.2–3, sha256:8a7974f8fe274c32a5027bafb0b0cb79a3a75b67132105e5185897295a3337dd — https://arxiv.org/pdf/1610.07524"
    - "NIST SP 1270, Towards a Standard for Identifying and Managing Bias in AI: under-represented groups in training data (printed p.15), systemic or historical bias in datasets, and the glossary entries for proxy and representation bias, sha256:334042ba11ed24d7446cc31967e6e1eb4921f50a17eec4eb14ef1bff078f1e09 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Bias.md
---

![[Media/Figures/Bias.svg|340]]

**Bias** is the systematic error of an [[Estimator|estimator]]. The bias of an estimator $\hat{\theta}$ of a parameter $\theta$ is

> $$\text{Bias}(\hat{\theta}) = E[\hat{\theta}] - \theta$$

- $E[\hat{\theta}]$ is the expected value of $\hat{\theta}$ over repeated samples.

An estimator whose bias is 0 for every value of $\theta$ is [[Unbiasedness|unbiased]]. The bias is one of the two parts of the [[Mean Square Error|mean square error]], and the variance of the estimator is the other.

> [!example]- An actuary estimates the mean claim size $\mu$ from three claims by dividing their total by 4. What is the bias of this estimator? {Example}
> - The estimator is $\hat{\theta} = (X_1 + X_2 + X_3)/4$.
> - Its expected value is $E[\hat{\theta}] = 3\mu/4$.
> - Its bias is $3\mu/4 - \mu = -\mu/4$, so it underestimates the mean claim size by a quarter.

## Bias of the variance estimator that divides by the sample size

The estimator of the variance $\sigma^2$ that divides the sum of squared deviations by $n$ is

> $$\hat{\sigma}^2 = \frac{1}{n}\sum_{i=1}^{n}(X_i - \bar{X})^2$$

The sum of squared deviations has expected value $(n-1)\sigma^2$, as shown under [[Unbiasedness#Unbiasedness of the sample variance|unbiasedness of the sample variance]]. The expected value of $\hat{\sigma}^2$ is therefore $(n-1)\sigma^2/n$, and its bias is

> $$\text{Bias}(\hat{\sigma}^2) = -\frac{\sigma^2}{n}$$

The estimator underestimates $\sigma^2$. For a normal sample it is the [[Maximum Likelihood Estimation|maximum likelihood estimator]] of $\sigma^2$.

> [!example]- A sample of 4 is drawn from a population with variance 12. What are the expected value and the bias of $\hat{\sigma}^2$? {Example}
> - The expected value is $E[\hat{\sigma}^2] = \frac{3}{4} \times 12 = 9$.
> - The bias is $9 - 12 = -3$, which is $-\sigma^2/n = -12/4$.

## Bias of the sample maximum of a uniform sample

For a sample of $n$ from the uniform distribution on $(0, \theta)$, the expected value of the [[Order Statistics#The maximum and the minimum|sample maximum]] $X_{(n)}$ is

> $$E[X_{(n)}] = \frac{n\theta}{n+1}$$

The bias of $X_{(n)}$ as an estimator of $\theta$ is therefore

> $$\text{Bias}(X_{(n)}) = -\frac{\theta}{n+1}$$

The sample maximum can never exceed $\theta$, so it underestimates $\theta$. Multiplying it by $(n+1)/n$ removes the bias, and $\frac{n+1}{n}X_{(n)}$ is unbiased for $\theta$.

> [!example]- What is the bias of the sample maximum, and what is the unbiased estimate of $\theta$? {Example}
> Losses are uniform on $(0, \theta)$. The largest of 4 losses is 800.
>
> > [!answer]-
> > - With $n = 4$, the bias of $X_{(4)}$ is $-\theta/5$.
> > - The unbiased estimator is $\frac{5}{4}X_{(4)}$.
> > - The unbiased estimate is $\frac{5}{4} \times 800 = 1{,}000$.

## Asymptotic unbiasedness

An estimator $\hat{\theta}_n$ computed from a sample of size $n$ is asymptotically unbiased if its bias goes to 0 as $n$ grows:

> $$\lim_{n \to \infty} \text{Bias}(\hat{\theta}_n) = 0$$

The variance estimator with divisor $n$ and the sample maximum of a uniform sample are both biased for every $n$ and asymptotically unbiased. An asymptotically unbiased estimator whose variance also goes to 0 is [[Consistency#Consistency from vanishing bias and variance|consistent]].

## Bias of a function of an unbiased estimator

If $\hat{\theta}$ is unbiased for $\theta$, a function $g(\hat{\theta})$ is in general biased for $g(\theta)$ unless $g$ is linear. For the square of $\hat{\theta}$, the expected value is

> $$E[\hat{\theta}^2] = \theta^2 + \text{Var}(\hat{\theta})$$

The square therefore overestimates $\theta^2$ by $\text{Var}(\hat{\theta})$. In the same way, the sample variance $S^2$ is unbiased for $\sigma^2$, but the sample standard deviation $S$ underestimates $\sigma$, because the square root is concave.

> [!example]- What is the bias of $\bar{X}^2$ as an estimator of $\mu^2$? {Example}
> A sample of 25 is drawn from a population with mean $\mu$ and variance 100.
>
> > [!answer]-
> > - The sample mean is unbiased for $\mu$, with variance $\text{Var}(\bar{X}) = 100/25 = 4$.
> > - The expected value of its square is $E[\bar{X}^2] = \mu^2 + 4$.
> > - The bias of $\bar{X}^2$ is 4.

## Bias from an omitted variable in regression

Suppose the response follows $Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \varepsilon$, but the regression is fitted on $x_1$ alone. The expected value of the estimated coefficient of $x_1$ is

> $$E[\hat{\beta}_1] = \beta_1 + \beta_2\,\delta$$

- $\delta$ is the slope of the regression of $x_2$ on $x_1$.

Omitting a variable that belongs in the model biases the coefficients of the variables that remain, unless the omitted variable is uncorrelated with them, in which case $\delta = 0$.

> [!example]- What is the bias of $\hat{\beta}_1$? {Example}
> The true model has $\beta_1 = 2$ and $\beta_2 = 3$. The variable $x_2$ is omitted, and the slope of $x_2$ on $x_1$ is 0.5.
>
> > [!answer]-
> > - The expected value of $\hat{\beta}_1$ is $2 + 3 \times 0.5 = 3.5$.
> > - The bias of $\hat{\beta}_1$ is $3.5 - 2 = 1.5$.

## Bias of a model's predictions for a group

A predictive model is biased against a group when its predictions for that group are systematically wrong. Applying the definition to the records of a group $g$, the bias of the model for that group is

> $$\text{Bias}_g = \bar{\hat{y}}_g - \bar{y}_g$$

- $\bar{\hat{y}}_g$ is the average prediction for the records in group $g$.
- $\bar{y}_g$ is the average actual outcome for the same records.

A positive bias overpredicts the group and a negative bias underpredicts it. Bias of this kind can come from data that under-represents the group, from past decisions recorded in the target, or from a variable that stands in for a protected characteristic as [[Proxy Discrimination|proxy discrimination]]. It is one of the ways a model produces [[Unfair Discrimination|unfair discrimination]], and checking for it is part of [[Data Ethics|data ethics]].

Three common fairness criteria compare groups:

| Criterion | Holds when, in every group |
| :--- | :--- |
| Calibration | The average prediction equals the average actual outcome, so $\text{Bias}_g = 0$ |
| Demographic parity | The average prediction, or the share flagged positive, is the same |
| Equal error rates | The [[Confusion Matrix#Sensitivity and specificity|true positive and false positive rates]] are the same |

When the groups' actual outcome rates differ, a calibrated model gives them different average predictions, so it cannot also meet demographic parity. A calibrated model also cannot have equal error rates across such groups unless it predicts every record correctly. Choosing a criterion is a judgment the business context has to support.

> [!example]- Is this claim model biased for either group? {Example}
> A claim model's predicted and actual claim rates on holdout data are:
>
> | Group | Average prediction | Actual claim rate |
> | :--- | ---: | ---: |
> | A | 0.10 | 0.10 |
> | B | 0.12 | 0.08 |
>
> > [!answer]-
> > - Group A's bias is $0.10 - 0.10 = 0$, so the model is calibrated for group A.
> > - Group B's bias is $0.12 - 0.08 = 0.04$, so the model overpredicts group B by 4 claims per 100 records.
> > - The model is not calibrated across the groups, and a variable correlated with membership of group B is the first place to look.

> [!trap] Treating the error of one estimate as bias
> The bias is an expected value over repeated samples. One estimate of 1.3 for a coefficient whose true value is 1.5 does not show a bias of $-0.2$. The difference is a sampling error, and the bias can only be found from the expected value of the estimator.
