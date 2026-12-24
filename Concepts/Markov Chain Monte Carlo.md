---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:511471213f24c99eed386f5b4dd07b3c02ccaf6507017c192ab93dc8e69b0755
  sources:
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 1, 2015), Appendices B and C, pp. 46-54, sha256:adcde6fc6b09e78fbbfeb56b823303fa6af9671b0bd404e4e0ce3ed10aa1b723 — https://www.casact.org/sites/default/files/2021-02/01-Meyers.PDF"
    - "Meyers, Stochastic Loss Reserving Using Bayesian MCMC Models (CAS Monograph 8, 2nd ed.), pp. 2-3, 7-21, 29-31, 34-40 and 77-78, sha256:3c01999f6c8a170dc412968658d4f7d673d637e74cb27d84b4173ea60532d2d1 — https://www.casact.org/sites/default/files/2021-02/08-Meyers.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), p. 102, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Markov Chain Monte Carlo.md
---

**Markov Chain Monte Carlo** (MCMC) is a method that draws a sample from a [[Posterior Distribution|posterior distribution]] too complex to derive in closed form. It runs a [[Markov Chain|Markov chain]] whose limiting distribution is the posterior, and treats the parameter vectors the chain visits as the sample.

## The Metropolis-Hastings step

The Metropolis-Hastings step is the basis of the most common MCMC algorithms. With data $x$ and the chain at parameter vector $y_{t-1}$, a candidate $y^*$ is drawn from a proposal distribution and accepted with probability $\min(1, R)$, where

> $$R = \frac{f(x \mid y^*)\, p(y^*)}{f(x \mid y_{t-1})\, p(y_{t-1})} \times \frac{J(y_{t-1} \mid y^*)}{J(y^* \mid y_{t-1})}$$

- $p(y)$ is the prior and $f(x \mid y)$ the likelihood.
- $J$ is the "proposal" or "jumping" distribution.

Each step runs as follows:

1. Draw a candidate $y^*$ from $J(\,\cdot \mid y_{t-1})$.
2. Draw $U$ from uniform$(0,1)$. If $U < R$, set $y_t = y^*$; otherwise $y_t = y_{t-1}$.

The first factor of $R$ is the ratio of the candidate's posterior density to the current one's. The normalising constant of Bayes' theorem cancels, which is why the posterior never has to be computed. With a symmetric proposal the second factor is 1. A candidate with $R \ge 1$ is always accepted, and a rejected candidate repeats the current value in the sample.

> [!example]- Which of these two candidates does the chain accept? {Example}
> Three claims have logarithms $7.2$, $7.8$ and $8.4$. They are modelled as [[Lognormal Distribution|lognormal]] with known $\sigma = 1$ and unknown $\mu$, and the prior on $\mu$ is normal with mean $8$ and standard deviation $1$. The proposal is normal and centred on the current value, so it is symmetric. The chain is at $\mu_{t-1} = 7.5$. The first step draws the candidate $\mu^* = 7.9$. The next step draws $\mu^* = 8.4$ with $U = 0.62$.
>
> > [!answer]-
> > - The proposal is symmetric, so $R$ is the posterior ratio alone.
> > - The lognormal's $1/(x\sigma\sqrt{2\pi})$ factor cancels, leaving the log posterior up to a constant:
> >
> > > $$\log \pi(\mu) = -\tfrac{1}{2}\sum_i (\ell_i - \mu)^2 - \tfrac{1}{2}(\mu - 8)^2$$
> >
> > - $\log \pi(7.5) = -\tfrac{1}{2}(0.09 + 0.09 + 0.81 + 0.25) = -0.62$.
> > - $\log \pi(7.9) = -\tfrac{1}{2}(0.49 + 0.01 + 0.25 + 0.01) = -0.38$.
> > - Step 1 has $R = e^{-0.38 + 0.62} = 1.271$.
> > - $R > 1$, so the candidate is accepted whatever $U$ is: $\mu_t = 7.9$.
> > - $\log \pi(8.4) = -\tfrac{1}{2}(1.44 + 0.36 + 0 + 0.16) = -0.98$.
> > - Step 2 has $R = e^{-0.98 + 0.38} = 0.549$.
> > - $U = 0.62 > 0.549$, so the candidate is rejected, and the chain stays at $7.9$.
> > - As a check, this prior is conjugate, so the exact posterior is normal with mean $(8 + 7.2 + 7.8 + 8.4)/4 = 7.85$ and standard deviation $0.5$. A chain run long enough visits values in proportion to that density.

## Convergence checks

Meyers' first edition describes its convergence checks in Appendix B and C:

1. **Phases.** The run has three phases: an *adaptive* phase that tunes the proposal distribution, a *burn-in* phase run until the chain reaches the posterior, and a *sampling* phase whose draws are kept.
2. **Trace plots.** Several independent chains are run and their traces plotted. The chains should bounce around the same region.
3. **Gelman-Rubin statistic.** The potential scale reduction factor compares between-chain variability $B$ with within-chain variability $W$. It approaches 1 as the chains converge.
4. **Thinning.** Keeping every $k$-th draw reduces autocorrelation when tuning alone cannot. An acceptance rate near 50% is near optimal for a one-parameter model, falling to about 25% as parameters are added.

The potential scale reduction factor is

> $$\text{PSRF} = \sqrt{\hat R} = \sqrt{\frac{\hat W + \hat B}{\hat W}}$$

- $\hat W$ and $\hat B$ are the estimated within-chain and between-chain variability.
- $\hat R$ is Gelman and Rubin's, not the acceptance ratio $R$.

Brooks et al. (2011) accept convergence at a PSRF of 1.1 or below for every parameter. Meyers used the "runjags" default of **1.05**. If the largest PSRF was above it, he doubled the sampling iterations and the thinning parameter and ran again.

> [!example]- Do these two runs meet Meyers' convergence target? {Example}
> Four chains are run for a reserving model. For the parameter with the worst mixing, $\hat W = 0.050$ and $\hat B = 0.008$. After the sampling iterations and the thinning parameter are doubled, $\hat W = 0.050$ and $\hat B = 0.002$.
>
> > [!answer]-
> > - The first run's PSRF is $\sqrt{(0.050 + 0.008)/0.050} = \sqrt{1.16} = 1.077$.
> > - That passes Brooks et al.'s $1.1$ but fails Meyers' $1.05$, so he would run the chains for longer before using the draws.
> > - The second run's PSRF is $\sqrt{(0.050 + 0.002)/0.050} = \sqrt{1.04} = 1.020$.
> > - $1.020 \le 1.05$, so the second run's sampling-phase draws can be used.

## MCMC in stochastic loss reserving

In [[Stochastic Reserving|stochastic loss reserving]], MCMC turns a [[Bayesian|Bayesian]] model of the triangle into thousands of equally likely parameter vectors, and from them a [[Predictive Distribution|predictive distribution]] of the outcome. [[Stochastic Loss Reserving Using Bayesian MCMC Models (Meyers - 2019)|Meyers (2019)]] defines a Bayesian model as a model whose parameters have a prior distribution specified by the user. "Bayesian estimation" predicts the distribution of a statistic of interest from the posterior.

Meyers draws 10,000 parameter vectors from the posterior. He simulates one outcome from the model for each vector, so the sample of outcomes carries both [[Parameter Risk|parameter]] and [[Process Risk|process]] risk. The "Estimate" is the mean of the simulated outcomes. An outcome's percentile is the share of simulated totals at or below it, and these percentiles feed the [[PP Plot|p-p plot]]. The same draws give model diagnostics. Standardized residuals from 100 random draws go into box plots, and the leave-one-out expected log predictive density, $\widehat{elpd}_{loo}$, is estimated from the matrix of log-likelihoods of each observation under each draw. MCMC is needed for models such as the [[Cross Classified Model|cross classified model]], with 29 parameters, whose posterior has no closed form.

The second edition runs its models in **Stan**, called from R scripts. The first edition (Meyers, 2015) used **JAGS** through the R package "runjags".

Meyers treats priors as a feature of the model, not a statement of belief. He makes them wider than he believes, but never improper or heavy-tailed in regions he considers impossible. He also avoids hard boundaries where he can. A parameter that sits near one (his variance increments $a_i$ near zero) can make Stan issue warnings, so he samples a different quantity and transforms it into the parameter.

## From posterior samples to a reserve distribution

Meyers's simulated outcomes are ultimate claims. Unpaid claims are ultimate claims less the amount already paid, which is known, so each simulated ultimate gives one simulated [[Reserve|reserve]]. For the $j$th posterior draw,

> $$R^{(j)} = \sum_{w} C_{w,\text{ult}}^{(j)} - P$$

- $C_{w,\text{ult}}^{(j)}$ is accident year $w$'s ultimate claims, simulated from the model with the $j$th draw's parameters.
- $P$ is the total paid to date.

The mean of the $R^{(j)}$ is the reserve estimate and their standard deviation is its uncertainty. A percentile is read by sorting them.

> [!example]- What are the mean, standard deviation and 80th percentile of the reserve? {Example}
> Five posterior draws give simulated total ultimates of 118, 125, 121, 140 and 131, in millions. Claims paid to date are 90. A real run would use thousands of draws.
>
> > [!answer]-
> > - Subtracting 90 from each gives reserves of 28, 35, 31, 50 and 41.
> > - Their mean is $185/5 = 37$.
> > - Their standard deviation, dividing by 5, is $\sqrt{306/5} = 7.8$. It equals that of the ultimates, because $P$ is a constant.
> > - Four of the five are at or below 41, so 41 is the 80th percentile.

## MCMC, Mack and the ODP bootstrap

The [[Mack Chain Ladder Model|Mack]] method and the [[ODP Bootstrap Model|ODP bootstrap]] both start from the [[Chain Ladder Method|chain ladder]]. A Bayesian model fitted by MCMC can take any form the actuary writes down.

| | Mack | ODP bootstrap | Bayesian MCMC |
| :--- | :--- | :--- | :--- |
| Models | Cumulative claims | Incremental claims | Whatever the model specifies |
| Uncertainty from | A formula for the standard deviation | Refitting to resampled triangles | Simulating from each posterior draw |
| Percentiles | Need an assumed distribution, such as a lognormal | Read from the simulations | Read from the simulations |
| Main restriction | Independent accident years | Each column's incremental claims must sum to a positive amount, which in practice calls for paid claims | Priors must be chosen and convergence checked |

On one insurer's paid triangle in Meyers (2019), where total ultimate claims turned out to be 40,000, the three gave:

| Model | Estimate | Standard deviation |
| :--- | ---: | ---: |
| Mack | 39,177 | 1,442 |
| ODP bootstrap | 39,193 | 1,389 |
| Cross classified model by MCMC | 40,121 | 2,487 |

One triangle can't rank the models. Meyers tests each on 200 triangles by checking whether the outcomes' percentiles are uniform. The cross classified model performed much like Mack and the ODP bootstrap: on paid claims all three tended to estimate too high, and on incurred claims Mack and the cross classified model understated the variability.

The gains came from changing the model. A parameter for a change in the claim settlement rate gave an excellent fit on paid claims ([[Changing Settlement Rate Model]]). Correlation between successive accident years usually widened the distribution on incurred claims, and it improved the fit in three of the four lines tested ([[Correlated Accident Year Model]]).

> [!trap] Using draws from before convergence
> Draws from the burn-in phase, or from chains whose PSRF is still above the target, can't be relied on as a sample from the posterior. Discard the burn-in and check every parameter's PSRF before using the sampling-phase draws.
