---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:d6db397e5363270b0f0d1f42ea144199fadc6555da0cfa68dac867c9c8f1d17c
  sources:
    - "SOA, Course INV 101 Solutions, July 2026, question 3(a), pp. 7-9, sha256:962527308367d87a82148c3f240767642c6319edb31ebf845578eb875b2580c1 — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-inv101-solutions.pdf"
    - "Bai, Liu and Wong, Making Markowitz's Portfolio Optimization Theory Practically Useful, p.5 of the file, sha256:6d4f478759d601342a3c6e2d6a99b21e1544c3555f48bb1395f74861929cfb12 — https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Mean-Variance Optimization.md
---

**Mean-Variance Optimization** (MVO) is the choice of portfolio weights that gives the lowest variance of return for a given expected return, using estimates of each asset class's expected return, volatility and correlations. The [[Portfolio|portfolio]] it chooses for a target return is the solution to

> $$\min_{w}\; w^{\mathsf T}\Sigma w \quad \text{subject to}\quad w^{\mathsf T}\mu = R,\;\; \textstyle\sum_i w_i = 1$$

- $w$ is the vector of weights.
- $\mu$ is the vector of expected returns, and $R$ is the target.
- $\Sigma$ is the [[Covariance|covariance]] matrix of the returns.

Most investors add $w_i \ge 0$, which rules out short sales. Solving the problem for every target return, from that of the minimum-variance portfolio up, traces the **efficient frontier**, the portfolios with the highest expected return for each level of risk. A portfolio below the frontier could earn more for the same risk, or take less risk for the same return. MVO is the usual tool for setting a [[Asset Allocation#Strategic and tactical asset allocation|strategic asset allocation]].

> [!idea] The idea
> An asset class earns its weight by what it adds to the return and risk of the whole portfolio, so a volatile class can lower total risk if its [[Correlation|correlation]] with the rest is low.

## Corner portfolios

When no weight may be negative, the frontier is made of segments. A **corner portfolio** (or turning point) is a point where an asset class enters or leaves the mix. Between two adjacent corner portfolios the same classes are held, and every efficient portfolio is a mix of the two. For a target return $R$ between their expected returns, the weight on the first corner portfolio is

> $$x = \frac{R - E(R_2)}{E(R_1) - E(R_2)}$$

- $E(R_1)$ and $E(R_2)$ are the expected returns of the two adjacent corner portfolios.

The weights and the expected return of the mix are averages with weights $x$ and $1-x$. Its standard deviation is lower than that average unless the two portfolios are perfectly correlated.

> [!example]- What is the efficient mix for a $6\%$ expected return? {Example}
> Three classes have been optimized with no short sales. These are the three highest corner portfolios:
>
> | Corner | Expected return | Standard deviation | Bonds | Real estate | Equities |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | A | 4.30% | 5.74% | 85.2% | 14.8% | 0% |
> | B | 7.12% | 13.52% | 0% | 43.9% | 56.1% |
> | C | 8.00% | 18.00% | 0% | 0% | 100% |
>
> > [!answer]-
> > - The target lies between corners A and B.
> > - The weight on A is $(6.00 - 7.12)/(4.30 - 7.12) = 0.397$, so $0.603$ goes in B.
> > - Bonds are $0.397(85.2\%) = 33.8\%$.
> > - Real estate is $0.397(14.8\%) + 0.603(43.9\%) = 32.3\%$.
> > - Equities are $0.603(56.1\%) = 33.8\%$.
> > - The average of the two standard deviations is $10.4\%$. The mix has less risk than that, about $9.4\%$ from the full covariance matrix.

## The tangency portfolio

An investor who can also hold cash wants the frontier portfolio with the highest **Sharpe ratio**, the excess return per unit of risk. It is

> $$SR = \frac{E(R_p) - r_f}{\sigma_p}$$

- $E(R_p)$ and $\sigma_p$ are the portfolio's expected return and standard deviation.
- $r_f$ is the risk-free rate.

A line from $r_f$ through this portfolio touches the frontier at one point, so it is called the **tangency portfolio**. An investor who wants less risk mixes it with cash, and one who wants more borrows to hold more of it. When only the corner portfolios are known, the corner with the highest Sharpe ratio is the usual approximation.

> [!example]- Which corner portfolio above is nearest to the tangency portfolio if cash earns $3\%$? {Example}
> - Corner A has a Sharpe ratio of $(4.30 - 3)/5.74 = 0.23$.
> - Corner B has $(7.12 - 3)/13.52 = 0.30$.
> - Corner C has $(8.00 - 3)/18.00 = 0.28$.
> - Corner B is the nearest. The exact tangency portfolio lies between corners A and B, with a ratio of $0.32$.

The highest Sharpe ratio doesn't settle the choice. The portfolio must also meet the investor's own requirements, such as:

- An expected return, after fees, that covers spending and inflation.
- Volatility within the risk limit.
- Weights within the ranges of the [[Investment Policy Statement|investment policy]].

A fund that spends a fraction $s$ of its assets a year, and wants to keep up with inflation at rate $i$, needs a return after fees of $(1+s)(1+i) - 1$. Compare like with like: set this against a return after fees, or add the fees to the requirement and use the return before fees.

## Weaknesses

- **Sensitive to inputs.** A small change in an expected return can move the weights a long way. Michaud called optimizers ["estimation-error maximizers"](https://mpra.ub.uni-muenchen.de/74360/1/MPRA_paper_74360.pdf), because they overweight the classes whose returns are overestimated.
- **Concentrated mixes.** The result may put nothing in several classes.
- **Risk as variance only.** Skewness, fat tails and illiquidity are left out.
- **One period.** Rebalancing, cash flows and taxes along the way are ignored.
- **Assets only.** Liabilities are ignored unless the [[Asset Allocation#Liability-relative asset allocation|surplus return]] is optimized in place of the asset return.
- **Hidden overlaps.** Classes that share a risk factor may look more diversified than they are.

> [!example]- How far do the weights move when one expected return rises by one point? {Example}
> Bonds, real estate and equities have expected returns of $4\%$, $6\%$ and $8\%$, volatilities of $6\%$, $12\%$ and $18\%$, and a correlation of $0.5$ between real estate and equities and $0.2$ for the other pairs. Cash earns $3\%$.
>
> > [!answer]-
> > - The tangency portfolio holds $44\%$ bonds, $29\%$ real estate and $27\%$ equities.
> > - With an expected return of $9\%$ on equities, it holds $41\%$, $21\%$ and $38\%$.
> > - The estimate moved by one point, well inside its margin of error. The equity weight moved by $11$ points.

## Remedies

| Remedy | What it does |
| :--- | :--- |
| Reverse optimization | Finds the returns that would make the market's weights optimal, and uses those |
| Black-Litterman | Starts from the reverse-optimized returns and adjusts them for the investor's views, by how confident each view is |
| Resampling | Optimizes many simulated sets of inputs and averages the weights |
| Constraints | Sets a minimum and a maximum weight for each class |

The implied excess returns in reverse optimization are

> $$\Pi = \lambda\,\Sigma\,w_{mkt}$$

- $\Pi$ is the vector of expected returns above the risk-free rate.
- $\lambda$ is the market's risk aversion.
- $w_{mkt}$ is the vector of market-capitalization weights.

> [!example]- What excess returns does a market portfolio of $60\%$ bonds, $10\%$ real estate and $30\%$ equities imply when $\lambda = 3$? {Example}
> Use the volatilities and correlations of the last example.
>
> > [!answer]-
> > - Each class's covariance with the market portfolio is a row of $\Sigma$ times the weights: $0.00295$, $0.00554$ and $0.01210$.
> > - Multiplying by $3$ gives implied excess returns of $0.89\%$, $1.66\%$ and $3.63\%$.
> > - These replace the investor's own estimates, or serve as the starting point for its views.

> [!trap] Averaging the standard deviations of two corner portfolios
> Weights and expected returns are averages of the two corners. The standard deviation is not, and the average overstates it. Use the covariance matrix, or call the average an upper limit.
