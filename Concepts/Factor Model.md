---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:3e84787353216670af218118800cd3fd9096f6cc6bac6216ea5ec76a830ed35c
  sources:
    - "Kogan and Wang, 15.415x Lecture 7: Arbitrage Pricing Theory, https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf"
    - "French, Description of Fama/French Factors, https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Factor Model.md
---

A **Factor Model** is a model that explains a security's return by a few common factors and a part that belongs to the company alone. The **factor equation** for the return of security $i$ is

> $$R_i = E(R_i) + \beta_{i1}F_1 + \beta_{i2}F_2 + \cdots + \beta_{ik}F_k + \varepsilon_i$$

- $F_j$ is the surprise in factor $j$, its actual value less its expected value, so its mean is 0.
- $\beta_{ij}$ is the **factor beta**, the sensitivity of the return to factor $j$.
- $\varepsilon_i$ is the **firm-specific** part, also with a mean of 0.

A model with $k = 1$ is a **single-factor model**, and one with more is a **multi-factor model**. The factor is often the market's return.

> [!example]- What does each term of $R = 8\% + 1.2\,F_{GDP} - 0.7\,F_{INT} + \varepsilon$ mean, and what does the share return in this year? {Example}
> The surprise in economic growth is $+1\%$, the surprise in interest rates is $+2\%$, and the company loses a lawsuit that costs it $3\%$.
>
> > [!answer]-
> > - The expected return is $8\%$.
> > - The factors are growth and interest rates, with betas of $1.2$ and $-0.7$.
> > - The firm-specific part this year is $-3\%$.
> > - The return is $8\% + 1.2(1\%) - 0.7(2\%) - 3\% = 4.8\%$.

## Assumptions

- The factor surprises explain everything that securities have in common, so the firm-specific parts of two companies are uncorrelated.
- A firm-specific part is uncorrelated with every factor.
- There are enough securities for a portfolio to diversify the firm-specific parts away.
- Prices leave no arbitrage.

The last two give the **arbitrage pricing theory**: only the factor betas earn a premium. It doesn't need investors to choose by mean and variance, or a market portfolio, as the [[Capital Asset Pricing Model]] does. It also doesn't say which factors to use.

## Systematic and firm-specific risk

With one factor, the variance of a security's return is

> $$\operatorname{Var}(R_i) = \beta_i^2\,\sigma_F^2 + \sigma_{\varepsilon_i}^2$$

- $\sigma_F^2$ is the variance of the factor.
- $\sigma_{\varepsilon_i}^2$ is the variance of the firm-specific part.

In an equal holding of $n$ securities the average firm-specific variance is divided by $n$, while the factor risk stays.

> [!example]- How much of the risk is left when one share becomes an equal holding of 50 such shares? {Example}
> Each share has a beta of $1$ to a factor with a standard deviation of $15\%$, and a firm-specific standard deviation of $30\%$.
>
> > [!answer]-
> > - One share has a variance of $0.0225 + 0.09 = 0.1125$ and a standard deviation of $33.5\%$.
> > - The 50 shares have a variance of $0.0225 + 0.09/50 = 0.0243$ and a standard deviation of $15.6\%$.
> > - Almost all the risk that is left comes from the factor.

## Required return

When only factor risk is paid for, the required return on a security, portfolio or project is

> $$E(R_i) = r_f + \sum_{j=1}^{k}\beta_{ij}\lambda_j$$

- $r_f$ is the risk-free rate.
- $\lambda_j$ is the **risk premium** of factor $j$, the extra return for a factor beta of 1.

With the market as the only factor this is the same line as the capital asset pricing model.

> [!example]- What return does this share need under a single-factor and a three-factor model? {Example}
> The risk-free rate is $3\%$. In the single-factor model the market premium is $5\%$ and the share's beta is $1.2$. In the three-factor model:
>
> | Factor | Beta | Premium |
> | :--- | ---: | ---: |
> | Market | 1.1 | 5% |
> | Size | 0.4 | 2% |
> | Value | -0.3 | 3% |
>
> > [!answer]-
> > - The single-factor model gives $3\% + 1.2(5\%) = 9.0\%$.
> > - The three-factor model gives $3\% + 1.1(5\%) + 0.4(2\%) - 0.3(3\%) = 8.4\%$.
> > - The share behaves like a growth share, and its negative beta to value lowers the return it needs.

For a portfolio, each factor beta is the weighted average of the securities' betas to that factor.

## Choosing the factors

| Kind | Factors |
| :--- | :--- |
| Economic | Surprises in growth, inflation, interest rates or credit spreads |
| Fundamental | Returns on portfolios built from company traits, such as size and value |
| Statistical | Patterns pulled from past returns, for example by [[Principal Components Analysis\|principal component analysis]] |

The Fama-French three-factor model uses the market's return above Treasury bills, small companies less big ones (SMB) and companies with a high book-to-market ratio less those with a low one (HML).

> [!trap] Mixing up the surprise and the premium
> The factor equation uses the surprise $F_j$ and gives the actual return. The required return uses the premium $\lambda_j$ and gives an expected return. Growth of 3% that was fully expected is a surprise of zero.
