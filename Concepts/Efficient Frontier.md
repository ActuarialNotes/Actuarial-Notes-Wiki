---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:433dc9e144535fd9008cba360f4f86caed344e4ed6fd7fc07b360cd6b1e971c9
  sources:
    - "Wang, 15.401 Lecture Notes, Chapter 7 (Portfolio Theory), https://www.its.caltech.edu/~rosentha/courses/BEM103/Readings/JWCh07.pdf"
    - "Nobel Prize, economic sciences 1990, press release, https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Efficient Frontier.md
---

An **Efficient Frontier** is the set of portfolios that have the highest expected return for each level of risk, where risk is the standard deviation of the return. On a graph with risk across and expected return up, it is the upper edge of the region of all possible [[Portfolio|portfolios]].

- A portfolio **on** the frontier can't earn more without more risk.
- A portfolio **below** the frontier is inefficient. Another one has more return for the same risk, or less risk for the same return.
- No portfolio of the risky assets lies **above** it.

> [!idea] The idea
> Assets that don't move together offset each other's swings, so the frontier curves to the left of the assets that make it up.

## Risk and return of a portfolio

The expected return of a portfolio is the weighted average of its assets' expected returns:

> $$E(R_p) = \sum_{i=1}^{n} w_i\,E(R_i)$$

- $w_i$ is the fraction of the portfolio's value in asset $i$. The weights add up to 1.
- $E(R_i)$ is the expected return of asset $i$.

The variance of its return is

> $$\sigma_p^2 = \sum_{i=1}^{n}\sum_{j=1}^{n} w_i w_j \sigma_i \sigma_j \rho_{ij}$$

- $\sigma_i$ is the standard deviation of asset $i$'s return.
- $\rho_{ij}$ is the [[Correlation|correlation]] between the returns of assets $i$ and $j$, with $\rho_{ii} = 1$.

With two assets this is $w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\sigma_1\sigma_2\rho_{12}$.

> [!example]- What are the expected return and risk of $60\%$ shares and $40\%$ bonds? {Example}
> Shares have an expected return of $9\%$ and a standard deviation of $18\%$. Bonds have $4\%$ and $7\%$. The correlation is $0.2$.
>
> > [!answer]-
> > - The expected return is $0.6(9\%) + 0.4(4\%) = 7.0\%$.
> > - The variance is $(0.6 \times 0.18)^2 + (0.4 \times 0.07)^2 + 2(0.6)(0.4)(0.18)(0.07)(0.2) = 0.01366$.
> > - The standard deviation is $11.7\%$.
> > - The weighted average of the two standard deviations is $13.6\%$. The difference is the benefit of [[Risk Diversification|diversification]].

> [!example]- What are the expected return and risk of this mix of three assets? {Example}
> The weights are $40\%$, $40\%$ and $20\%$. The expected returns are $9\%$, $4\%$ and $7\%$, and the standard deviations are $20\%$, $10\%$ and $15\%$. The correlations are $\rho_{12} = 0.3$, $\rho_{13} = 0.1$ and $\rho_{23} = 0.2$.
>
> > [!answer]-
> > - The expected return is $0.4(9\%) + 0.4(4\%) + 0.2(7\%) = 6.6\%$.
> > - The weights times the standard deviations are $0.08$, $0.04$ and $0.03$.
> > - The squares add up to $0.0089$.
> > - The cross terms are $2(0.08)(0.04)(0.3) = 0.00192$, $2(0.08)(0.03)(0.1) = 0.00048$ and $2(0.04)(0.03)(0.2) = 0.00048$.
> > - The variance is $0.01178$ and the standard deviation is $10.9\%$.

## The minimum-variance portfolio

The frontier starts at the portfolio with the least risk of all. With two assets, the weight on asset 1 there is

> $$w_1 = \frac{\sigma_2^2 - \rho_{12}\sigma_1\sigma_2}{\sigma_1^2 + \sigma_2^2 - 2\rho_{12}\sigma_1\sigma_2}$$

> [!example]- Which mix of the shares and bonds in the first example has the least risk? {Example}
> - The covariance is $0.2(0.18)(0.07) = 0.00252$.
> - The weight on shares is $(0.0049 - 0.00252)/(0.0324 + 0.0049 - 0.00504) = 7.4\%$.
> - The standard deviation is $6.87\%$, a little less than the $7\%$ of holding bonds alone.
> - The expected return is $4.37\%$, higher than the $4\%$ on bonds. Holding only bonds is inefficient.

## The capital market line

An investor who can also lend and borrow at a risk-free rate should hold one portfolio of risky assets, the [[Mean-Variance Optimization#The tangency portfolio|tangency portfolio]], mixed with lending or borrowing. If every investor agrees on the inputs, that portfolio is the whole market. The best mixes then lie on the **capital market line**, which is

> $$E(R_p) = r_f + \frac{E(R_M) - r_f}{\sigma_M}\,\sigma_p$$

- $r_f$ is the risk-free rate.
- $E(R_M)$ and $\sigma_M$ are the expected return and standard deviation of the market portfolio.

The slope is the market's Sharpe ratio. The line lies above the frontier of risky assets everywhere except at the market portfolio, where the two touch.

> [!example]- What are the best expected returns at risks of $10\%$ and $20\%$? {Example}
> The risk-free rate is $3\%$. The market portfolio has an expected return of $8\%$ and a standard deviation of $16\%$.
>
> > [!answer]-
> > - The slope is $(8 - 3)/16 = 0.3125$.
> > - At a risk of $10\%$ the expected return is $3\% + 0.3125(10\%) = 6.1\%$. The investor holds $10/16 = 62.5\%$ in the market and lends the rest.
> > - At a risk of $20\%$ it is $3\% + 0.3125(20\%) = 9.25\%$. The investor holds $20/16 = 125\%$ in the market and borrows $25\%$.

## Assumptions

- Investors judge a portfolio only by the mean and variance of its return over one period.
- They prefer more return, and less risk for the same return.
- The expected returns, standard deviations and correlations are known.
- There are no taxes or trading costs, and assets can be split into any amounts.
- For the capital market line, everyone can lend and borrow at the same risk-free rate.

In practice the inputs are estimates, and a small error can move the frontier a long way. A borrower also pays more than a lender receives, so the capital market line bends where borrowing starts. [[Mean-Variance Optimization#Weaknesses|Mean-variance optimization]] lists further limits.

> [!trap] Averaging the standard deviations
> Expected returns are averaged with the weights. Standard deviations are not, unless every correlation is $1$. In the first example the average overstates the risk by almost two points.
