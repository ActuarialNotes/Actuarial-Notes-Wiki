---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f1f8ea44941a6f19b515d9f0b007ed023f3594e6f54c45bbc0f16400c4ebff6
  sources:
    - "SOA Probability Exam (Exam P) syllabus, January 2027, Topic 2 outcomes e and f: amount an insurance company pays given deductibles, coinsurance percentages, benefit limits and inflation; moments of the loss and payment random variables (PDF p.3); 'Risk and Insurance' concepts expected (PDF pp.1, 7), sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Bahnemann, Distributions for Actuaries (CAS Monograph 2), §2.8 Inflation Effects: Y = tX, t = 1 + r, F_Y(y) = F_X(y/t) eq.2.66, lognormal (mu + log t, sigma) PDF p.80; E[tX; l] = tE[X; l/t] eq.2.67, a fixed limit damps the trend, the leverage disappears when the limit is trended PDF p.81; §5.5 excess of a fixed lower limit, eq.5.19 and Example 5.10, layer trend = trended / untrended - 1 PDF pp.165-166, sha256:d4d172f9646852ab018ae3f0df95e5fbdbfabda4db55d6d4596977ed2eaa3ef8 — https://www.casact.org/sites/default/files/2021-03/8_Bahnemann.pdf"
    - "Frees et al., Loss Data Analytics (open text), Ch.3, §3.3.1 gamma, Pareto and Weibull with scale parameter theta, scale distributions and inflation; §3.4.3 inflated loss (1 + r)X with d and u unchanged, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.6 inflation as a trend driver PDF p.122; Leveraged Effect of Limits on Severity Trend, Table 6.21, basic <= total <= excess for positive trend, deductibles leverage with the censoring below the deductible PDF pp.129-130, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.11: exponential curves fitted to the incremental paid severities at each maturity age PDF p.214; frequency-severity reflects inflation explicitly instead of assuming past development patterns account for it, highly sensitive to the inflation assumption PDF p.218, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Fisher, McTaggart, Petker & Pettingell, Individual Risk Rating (CAS Study Note, 2019), Exam 8 reading on excess and aggregate charges, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81 — https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf"
    - "SOA Exam FM Sample Solutions, Q402 solution (1 + i')(1 + r) = 1 + i (PDF p.105), sha256:156a906e6f00cff0091d214d132c6a6fcb3346331a3debbfa047daeefcc0fe5d — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM syllabus, December 2026, Topic 1 outcome a: inflation and real rate of interest, PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Frees et al., Loss Data Analytics (open text), §3.4.3 Coinsurance and Inflation: payment per loss on (1 + r)X with d and u unchanged, u the maximum covered loss, maximum payment α(u − d), E(Y^L) = α(1 + r){E[X ∧ u/(1 + r)] − E[X ∧ d/(1 + r)]}, read 2027-01-02, sha256:263021bf543b04b2881284b38b7dcbd0586b78daec371b88a1eefcd362dff732 — https://openacttexts.github.io/Loss-Data-Analytics/ChapSeverity.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Inflation.md
---

![[Media/Figures/Inflation.svg|340]]

**Inflation** is the growth in the size of losses over time. Under uniform inflation at a rate $r$, every loss is multiplied by $1 + r$, so a loss $X$ becomes

> $$X' = (1 + r)X$$

The mean of the loss rises by the factor $1 + r$ and its variance by $(1 + r)^2$. Over $n$ years at a compound rate $r$, every loss is multiplied by $(1 + r)^n$.

> [!idea] The idea
> Inflation scales the losses but not a policy's fixed dollar terms, so the insurer's payment does not rise at the rate $r$.

> [!example]- This year's losses are uniform on $(0, 1000)$. Every loss rises 10% next year. What are next year's mean and variance? {Example}
> - Each loss $x$ becomes $1.1x$, so next year's loss is uniform on $(0, 1100)$.
> - The mean rises from 500 to $1.1 \times 500 = 550$.
> - The variance rises by $1.1^2 = 1.21$, from 83,333 to 100,833.

## The distribution of an inflated loss

The inflated loss is at most $x$ exactly when the original loss is at most $x/(1 + r)$, so its CDF is

> $$F_{X'}(x) = F_X\!\left(\frac{x}{1 + r}\right)$$

Each cumulative probability stays the same, and the loss amount it belongs to is scaled up by $1 + r$. A family with a [[Scale and Shape Parameters|scale parameter]] $\theta$ stays in the family, with $\theta$ replaced by $(1 + r)\theta$:

- an [[Exponential Distribution|exponential]] with mean $\theta$ becomes an exponential with mean $(1 + r)\theta$,
- a [[Pareto Distribution|Pareto]] or a [[Gamma|gamma]] keeps its shape $\alpha$, and its $\theta$ becomes $(1 + r)\theta$,
- a lognormal keeps its $\sigma$, and its $\mu$ becomes $\mu + \ln(1 + r)$.

> [!example]- Losses are exponential with mean 1,000. Every loss rises 10%. What is the probability that a loss next year exceeds 2,000? {Example}
> - Next year's loss is exponential with mean 1,100.
> - The probability is $e^{-2000/1100}$, which is $0.1623$.

## Inflation with a fixed deductible

When the [[Deductible|deductible]] $d$ stays at the same dollar amount, inflating the loss is the same as lowering the deductible to $d/(1 + r)$ and scaling up. The expected payment per loss is

> $$E[(X' - d)_+] = (1 + r)\,E\!\left[\left(X - \tfrac{d}{1 + r}\right)_+\right]$$

The payment rises by more than $r$. Losses above the deductible grow by $rX$, but the payment $X - d$ is smaller than $X$, and losses just under the deductible are pushed over it. This is the leveraged effect of a fixed deductible.

The expected payment per payment rises by less than the payment per loss, because the losses newly pushed over the deductible are small. For an exponential loss it rises by exactly $r$, because the exponential is memoryless.

If the deductible is raised in step with the losses, to $(1 + r)d$, the payment rises by exactly $r$.

> [!example]- By what percentage does the expected payment per loss rise? {Example}
> Losses are exponential with mean 1,000, with a deductible of 500. Every loss rises 10% and the deductible stays at 500.
>
> > [!answer]-
> > - For an exponential loss with mean $\theta$, $E[(X - d)_+]$ is $\theta e^{-d/\theta}$.
> > - This year, $1000\,e^{-0.5} = 606.53$.
> > - Next year, $1100\,e^{-500/1100} = 698.21$.
> > - The expected payment per loss rises $698.21 / 606.53 - 1$, which is 15.1%.

> [!trap] Multiplying the payment by $1 + r$
> With the deductible fixed, $1.1 \times 606.53 = 667.18$ is too low. Inflate the loss first, then apply the deductible.

## Inflation with a fixed limit

When a [[Benefit Limit|benefit limit]] $u$ stays fixed, the [[Limited Expected Value|limited expected value]] follows the same rule, with the limit divided by $1 + r$:

> $$E[X' \wedge u] = (1 + r)\,E\!\left[X \wedge \tfrac{u}{1 + r}\right]$$

The payment rises by less than $r$, because every loss above the limit still pays $u$. The losses above the limit rise by more than $r$. A payment with a deductible $d$, a coinsurance percentage $\alpha$ and a largest payment of $u$ stops growing at the loss $d + u/\alpha$. Both limits are divided by $1 + r$:

> $$
> \begin{aligned}
> E[Y'] = \alpha(1 + r)\Big(&E\big[X \wedge \tfrac{d + u/\alpha}{1+r}\big] \\
> &- E\big[X \wedge \tfrac{d}{1+r}\big]\Big)
> \end{aligned}
> $$

> [!example]- By what percentage does the expected payment rise? {Example}
> Losses are exponential with mean 2,000, and a policy pays each loss up to 3,000. Every loss rises 10% and the limit stays at 3,000.
>
> > [!answer]-
> > - For an exponential loss with mean $\theta$, $E[X \wedge u]$ is $\theta(1 - e^{-u/\theta})$.
> > - This year, $2000(1 - e^{-1.5}) = 1553.74$.
> > - Next year, $2200(1 - e^{-3000/2200})$ is $1637.40$.
> > - The expected payment rises 5.4%, less than 10%. The expected loss above the limit rises from 446.26 to 562.60, which is 26.1%.

## On other exams

- **Exam 5 and Exam 8** treat inflation as a driver of [[Loss Trend|loss trend]]. Limits leverage it: the basic limits trend is at most the total limits trend, which is at most the excess losses trend. A fixed deductible leverages it like an excess layer, so the losses above the deductible rise faster than the ground-up trend.
- **Exam 8** finds the excess ratio of an inflated loss $mX$ at a limit $L$ by evaluating the original loss's excess ratio at $L/m$. The implied trend in a layer is the ratio of the trended to the untrended expected loss in the layer, less 1.
- **Exam 5 reserving** measures severity trend by fitting exponential curves to the incremental paid severities at each age. Development techniques assume that past development patterns already reflect inflation. The [[Frequency-Severity Method|frequency-severity method]] reflects inflation explicitly, so it addresses inflation directly but is highly sensitive to the inflation assumption.
- **Exam FM** uses the word for prices in general: the [[Real Rate of Interest|real rate of interest]] $i'$ satisfies $1 + i' = (1 + i)/(1 + r)$.
