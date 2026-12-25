---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:010c2059dc91b464751341e96cd220970879eb0b26e7ac4e6933ba136e688253
  sources:
    - "Nobel Prize, economic sciences 1990, press release, https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
    - "Wang, 15.401 Lecture Notes, Chapter 7 (Portfolio Theory), https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Asset Pricing Model.md
---

A **Capital Asset Pricing Model** (CAPM) is a model in which the only risk that earns a higher expected return is an asset's sensitivity to the market as a whole. Under it, the expected return of asset $i$ is

> $$E(R_i) = r_f + \beta_i\,\bigl(E(R_M) - r_f\bigr)$$

- $r_f$ is the risk-free rate.
- $E(R_M)$ is the expected return of the market portfolio, which holds every risky asset in proportion to its market value.
- $E(R_M) - r_f$ is the **market risk premium**.
- $\beta_i$ is the asset's **beta**, its sensitivity to the market.

> [!idea] The idea
> Investors can diversify away the risk that belongs to one company, so the market doesn't pay them for bearing it.

## Beta

Beta compares how an asset moves with the market to how the market moves by itself. It is

> $$\beta_i = \frac{\operatorname{Cov}(R_i, R_M)}{\operatorname{Var}(R_M)} = \rho_{iM}\,\frac{\sigma_i}{\sigma_M}$$

- $\rho_{iM}$ is the [[Correlation|correlation]] between the asset's return and the market's.
- $\sigma_i$ and $\sigma_M$ are their standard deviations.

The market has a beta of 1 and a risk-free asset has a beta of 0. In practice beta is the slope of a regression of the asset's past returns on the market's.

> [!example]- What is the beta of a share with a volatility of $24\%$ and a correlation of $0.5$ with a market whose volatility is $16\%$? {Example}
> - The beta is $0.5 \times 24/16 = 0.75$.
> - The share is riskier than the market on its own, but it adds less risk than the market to a diversified portfolio.

## The security market line

The formula above drawn as a graph of expected return against beta is the **security market line**. In equilibrium every asset, portfolio and project lies on it. The return it gives is the **required return**, the least an investor should accept for that beta.

> [!example]- Is a share with a beta of $1.3$ and a forecast return of $9\%$ worth buying? {Example}
> The risk-free rate is $3\%$ and the market risk premium is $5\%$.
>
> - The required return is $3\% + 1.3(5\%) = 9.5\%$.
> - The forecast is $0.5$ points below it. The share lies under the line and is overpriced, so it isn't worth buying at this price.

The beta of a portfolio is the weighted average of the betas of its assets, which is

> $$\beta_p = \sum_i w_i \beta_i$$

- $w_i$ is the fraction of the portfolio's value in asset $i$.

> [!example]- What return should an investor require on this portfolio? {Example}
> It holds $50\%$ in shares with a beta of $1.3$, $30\%$ in shares with a beta of $0.6$ and $20\%$ in risk-free bills.
>
> - The beta is $0.5(1.3) + 0.3(0.6) + 0.2(0) = 0.83$.
> - With a risk-free rate of $3\%$ and a premium of $5\%$, the required return is $3\% + 0.83(5\%) = 7.15\%$.

A project needs the return for **its own** beta, not the company's. A company with an average beta that uses one rate for everything accepts too many risky projects and turns down safe ones. The beta of a project is usually taken from listed companies in the same business, adjusted for their debt ([[Modigliani-Miller Theorem]]).

> [!example]- Should a company with a cost of capital of $8\%$ accept a project that returns $8.5\%$? {Example}
> The project has a beta of $1.4$. The risk-free rate is $3\%$ and the market risk premium is $5\%$. The project is financed with shares alone.
>
> - The project needs $3\% + 1.4(5\%) = 10\%$.
> - It returns $8.5\%$, so it should be turned down, although it beats the company's own cost of capital.

## Assumptions

- Investors choose portfolios by mean and variance over the same single period, as in [[Mean-Variance Optimization|mean-variance optimization]].
- They agree on every asset's expected return, variance and covariances.
- They can lend and borrow any amount at the risk-free rate.
- There are no taxes or trading costs, and information is free.
- All assets can be traded and split, and no investor is large enough to move prices.

Under these assumptions everyone holds the same risky portfolio. Since all the assets must be held by someone, it is the market portfolio.

## Limitations

- The true market portfolio includes property, private businesses and skills. A share index is only a stand-in.
- Betas are estimated from the past and change over time.
- Small companies, companies that are cheap relative to book value and recent winners have earned returns that beta doesn't explain. A [[Factor Model|factor model]] adds more sources of risk.

> [!trap] Using total risk in place of beta
> A volatile share doesn't need a high return if its swings have little to do with the market. The capital market line uses the standard deviation and applies only to efficient portfolios. The security market line uses beta and applies to every asset.
