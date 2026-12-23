---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:97adcbabc2684c962b19e5db516ee7f6d9923db0f65add231a58a36266758e63
  sources:
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating (CAS Monograph 5, 2nd ed.), sec. 2.1.2 and 5.1.1-5.1.2, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), pp. 110-114 and 141-142, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Frequency-Severity Models.md
---

A **Frequency-Severity Model** is a [[Pure Premium|pure premium]] model built from two component models, one for claim [[Frequency|frequency]] (claims per exposure) and one for claim [[Severity|severity]] (loss per claim), whose predictions are multiplied rather than modelling the pure premium in a single step. The predicted pure premium of risk $i$ is

> $$\widehat{PP}_i = \hat{f}_i \times \hat{s}_i$$

- $\hat f_i$ is the predicted frequency of risk $i$, and $\hat s_i$ is its predicted severity.

The one-step alternative is a [[Tweedie Distribution|Tweedie]] pure premium model.

## Frequency and severity GLMs

The usual [[Generalized Linear Model|GLM]] setup is a Poisson (or overdispersed Poisson or negative binomial) frequency model with a log link and a $\ln(\text{exposure})$ [[Offset Variable|offset]], and a [[Gamma]] severity model with a log link, weighted by claim count. A log link makes each model multiplicative, the structure most insurance rating plans use, where an identity link would make the effects additive. With log links on both, relativities multiply and coefficients add, so the pure premium relativity for level $k$ of a variable is

> $$R^{PP}_k = R^{f}_k \times R^{s}_k$$

> $$R^{PP}_k = e^{\hat\beta^{f}_k + \hat\beta^{s}_k}$$

- $R^{f}_k$ and $R^{s}_k$ are the level's frequency and severity relativities.
- $\hat\beta^{f}_k$ and $\hat\beta^{s}_k$ are the level's fitted coefficients in the frequency and severity models.

> [!example]- What are the youthful-driver pure premium relativity and pure premium? {Example}
> A log-link frequency GLM has intercept $\ln 0.05$ and a youthful-driver coefficient of $0.40$. The companion severity GLM has intercept $\ln 8{,}000$ and a youthful coefficient of $-0.10$.
>
> > [!answer]-
> > - The frequency relativity is $e^{0.40} = 1.492$, so youthful drivers have $49\%$ more claims.
> > - The severity relativity is $e^{-0.10} = 0.905$, so their claims are $10\%$ smaller.
> > - The pure premium relativity is $e^{0.40 - 0.10} = e^{0.30} = 1.350$.
> > - The base pure premium is $0.05 \times 8{,}000 = \$400$.
> > - The youthful pure premium is $400 \times 1.350 = \$539.94$, which is also $0.074591 \times \$7{,}238.70$.
> > - A Tweedie model would report only the $+35\%$ effect, and fit it as if frequency and severity rose together.

## Frequency and severity in a rate indication

The same split projects the experience of a whole book to the period when new rates will be in effect. Each component has its own [[Loss Trend|trend]]:

> $$PP_{\text{proj}} = f\,(1+t_f)^n \times s\,(1+t_s)^n$$

- $f$ and $s$ are the experience period's frequency and severity, developed to ultimate.
- $t_f$ and $t_s$ are the annual frequency and severity trends.
- $n$ is the trend period in years.

The two trends multiply into one pure premium trend:

> $$t_{PP} = (1+t_f)(1+t_s) - 1$$

The indicated average premium then covers the projected pure premium and expenses:

> $$P = \frac{PP_{\text{proj}} + E_F}{1 - V - Q}$$

- $PP_{\text{proj}}$ here includes loss adjustment expenses.
- $E_F$ is the fixed expense per exposure.
- $V$ and $Q$ are the variable expense and target profit provisions, as shares of premium.

The trend period runs between two average loss dates. For policies written evenly while the rates are in effect, one year from a given date:

| Experience or policies | Average loss date |
| :--- | :--- |
| Trend from, accident year | Middle of the accident year |
| Trend from, policy year of annual policies | End of the policy year's first 12 months |
| Trend to, annual policies | 12 months after the rates take effect |
| Trend to, six-month policies | 9 months after the rates take effect |

> [!example]- What premium does accident year 2023 indicate for annual policies written in 2026? {Example}
> Accident year 2023 has an ultimate frequency of $0.05$ and an ultimate severity of $\$8{,}000$, including loss adjustment expenses. Frequency is trending at $-1\%$ a year and severity at $+5\%$. New rates apply for one year from January 1, 2026. Fixed expense is $\$40$ per exposure, and $V + Q = 30\%$.
>
> > [!answer]-
> > - The trend period runs from July 1, 2023 to December 31, 2026, which is 3.5 years.
> > - Projected frequency is $0.05 \times 0.99^{3.5} = 0.04827$.
> > - Projected severity is $8{,}000 \times 1.05^{3.5} = \$9{,}490$.
> > - The projected pure premium is $0.04827 \times 9{,}490 = \$458.08$.
> > - The combined trend, $0.99 \times 1.05 - 1 = 3.95\%$, gives the same: $400 \times 1.0395^{3.5} = \$458.08$.
> > - The indicated premium is $(458.08 + 40)/0.70 = \$711.55$.

A change in [[Deductible|deductible]] moves the two components in opposite directions. The smallest claims disappear, which lowers frequency, and those that remain are larger on average. Pure premium alone hides that shift, so a trend fitted across the change mixes it with the real trend. If the claim data allow it, restate the older periods to the new deductible before fitting, as is done for a change in benefit levels.

> [!example]- How does raising the deductible from $\$500$ to $\$1{,}000$ change frequency, severity and pure premium? {Example}
> Over 10,000 exposures, 500 claims cost $\$4{,}000{,}000$ after a $\$500$ deductible. Of these, 100 were for losses under $\$1{,}000$, and they cost $\$20{,}000$ in total.
>
> > [!answer]-
> > - The 100 small claims disappear, saving $\$20{,}000$.
> > - Each of the other 400 costs $\$500$ less, saving $\$200{,}000$.
> > - Frequency falls from $0.05$ to $0.04$, or $20\%$.
> > - Severity rises from $\$8{,}000$ to $3{,}780{,}000/400 = \$9{,}450$, or $18.1\%$.
> > - Pure premium falls from $\$400$ to $\$378$, or $5.5\%$.

## Reasons to model frequency and severity separately

Goldburd et al. give four reasons:

1. Insight: the models show whether an effect is driven by frequency or by severity. A variable that raises frequency while lowering severity equally would look like no effect at all in pure premium.
2. Stability: each component is less noisy than pure premium, so a frequency-only effect is not drowned by severity noise, which would cause underfitting.
3. No spurious fit: a pure premium model forced to fit a frequency effect also fits the severity noise, which is overfitting.
4. The Tweedie model implicitly assumes that frequency and severity move in the same direction. A higher deductible breaks that assumption, because it lowers frequency and raises average severity.

Separate models need claim counts and amounts, and they double the modelling work. That matters when many segments or perils must each be modelled.

## Other component splits

A pure premium can also be split by coverage or peril (fire, wind and hail, all other), by claim type (workers compensation injury types), or into capped losses with a separate excess load. To combine by-peril models, score them on data with the expected mix of business, add the peril predictions, and fit one multiplicative model to the sum using the union of their predictors. A sum of multiplicative models is not itself multiplicative, so the refit's factors depend on the mix.

> [!example]- What all-peril multiplicative plan do these two peril models give? {Example}
> A homeowners fire model gives a base loss cost of $\$100$ and a frame-construction relativity of $1.50$, with no territory effect. A wind model gives a base of $\$60$ and a coastal relativity of $2.00$, with no construction effect. The exposure mix is:
>
> | Cell | Share |
> | :--- | ---: |
> | Brick, inland | 40% |
> | Frame, inland | 30% |
> | Brick, coastal | 20% |
> | Frame, coastal | 10% |
>
> > [!answer]-
> > - Adding the peril loss costs in each cell gives $160$ brick inland, $210$ frame inland, $220$ brick coastal and $270$ frame coastal.
> > - Reading the factors off the base cell gives frame $210/160 = 1.3125$ and coastal $220/160 = 1.375$.
> > - The frame coastal cell then comes out at $160 \times 1.3125 \times 1.375 = 288.75$, which is $6.9\%$ above $270$. The whole error lands in one cell.
> > - An exposure-weighted log-link model fitted to the four summed cells gives a base of $161.85$, frame $1.282$ and coastal $1.337$.
> > - Its fitted cells are $161.85$, $207.54$, $216.31$ and $277.38$, errors of $+1.2\%$, $-1.2\%$, $-1.7\%$ and $+2.7\%$.
> > - The book total is exact at $\$198$ per exposure. The refit spreads the error across the cells in proportion to the mix, which is why the data used for it should reflect the expected mix of business.

The combined predictions are then tested on a [[Holdout Sample|holdout sample]] like any other candidate model, by their [[Lift|lift]] and by a [[Double Lift Chart|double lift chart]] against the current plan.
