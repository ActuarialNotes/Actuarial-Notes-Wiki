---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f9aa14c7bd2334c6adf3183937d09afe61ef5f3d5f606bd59387055808e0a167
  sources:
    - "CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 16, printed pp. 157-162 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), Sessions 5-6 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e)"
    - "Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 15, section 15.1 (estimation error) — https://bookdown.org/compfinezbook/introFinRbook/Statistical-Analysis-of-Portfolios.html (sha256 ea07e6ce943ab984382c6a261c36236dca15366745d5f00a0c71a2c6d9c5c5bb)"
    - "Roncalli, Introduction to Risk Parity and Budgeting (solutions), PDF pp. 67-69 (equal risk contributions) — https://arxiv.org/pdf/1403.1889 (sha256 c8a82458ee90060f5976261becbb777ecede7b3ee5bb0201b50c28cb2f764884)"
    - "King & Spalding, Raising Private Equity Capital from U.S. Insurance Companies, parts II-III (investment limits, risk-based capital) — https://www.kslaw.com/news-and-insights/raising-private-equity-capital-from-us-insurance-companies-recent-developments-relevant-rules-and-practical-guidance (sha256 27697b5af9a7ef00316af206f66a7178511f626d25c2570d98f50d879b33d6b9)"
    - "Milliman, Alternative assets for life insurers (December 2022), p. 2 and pp. 10-11 — https://id.milliman.com/-/media/milliman/pdfs/2022-articles/12-15-22_alternative-assets-for-life-insurers.ashx (sha256 855b6fc4919c02d70eb9465ce893952b700b63d04dbe35251f3f8e5d10b14e1f)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Portfolio Construction.md
---

**Portfolio Construction** is the process of choosing the assets in a portfolio and their weights to meet an investor's objectives within its constraints. It usually follows these steps:

1. State the objective, the risk the investor can bear and the constraints.
2. Choose the [[Asset Class|asset classes]] and set their weights. This is the [[Asset Allocation|asset allocation]].
3. Decide how much of each class to manage [[Passive Management|passively]] and how much [[Active Management|actively]].
4. Select managers or securities within each class.
5. Set the ranges and the rule for [[Portfolio Rebalancing|rebalancing]].

## Risk contributions

Weights in dollars can hide where a portfolio's risk comes from. The share of the portfolio's variance due to asset $i$ is

> $$\text{RC}_i = \frac{w_i \sum_j w_j\,\sigma_{ij}}{\sigma_P^2}$$

- $w_i$ is the weight of asset $i$.
- $\sigma_{ij}$ is the covariance of the returns on assets $i$ and $j$.
- $\sigma_P^2$ is the variance of the portfolio's return.

The shares add to 1.

> [!example]- How much of the risk of a 60/40 portfolio comes from its equities? {Example}
> The equities have an expected return of 7% and a standard deviation of 16%. The bonds have 4% and 6%. The correlation is 0.2, and the figures are illustrative.
>
> > [!answer]-
> > - The expected return is $0.6(7\%) + 0.4(4\%) = 5.8\%$.
> > - The equity term of the variance is $(0.6 \times 0.16)^2 = 0.009216$.
> > - The bond term is $(0.4 \times 0.06)^2 = 0.000576$.
> > - The covariance term is $0.2(0.096)(0.024) = 0.000461$, and it enters twice.
> > - The variance is $0.010714$, a standard deviation of $10.4\%$.
> > - The equity share is $(0.009216 + 0.000461)/0.010714 = 90\%$. The bonds are 40% of the money and 10% of the risk.

## Methods of setting the weights

| Method | How the weights are set | Limitation |
| :--- | :--- | :--- |
| Equal weights | $1/N$ in each asset | Ignores the market size of each asset |
| [[Asset Allocation\|Mean-variance optimization]] | The highest expected return for a given variance | Relies on estimated inputs, which carry error |
| Risk budgeting | A target amount of risk for each source | Doesn't use expected returns directly |
| Risk parity | Equal risk contributions | Can trail when equities do well, unless it borrows |
| Liability-driven | The assets, bonds above all, are chosen to fit the liability cash flows | Depends on projections of those cash flows |

> [!example]- What are the risk parity weights for the two assets above? {Example}
> - With two assets, equal risk contributions need $w_E(16\%) = w_B(6\%)$.
> - The equity weight is $(1/16)/(1/16 + 1/6) = 27.3\%$, and the bond weight is $72.7\%$.
> - The expected return is $0.273(7\%) + 0.727(4\%) = 4.8\%$, with a standard deviation of $6.8\%$.
> - Risk and expected return are both lower than for the 60/40 mix.

## Active and passive management

An investor should use active management in a class only if it believes that skilled managers exist, that it can identify them, and that they can beat the benchmark after fees. Otherwise passive management is the default where it is available. The managers' benchmarks together should match the target for the class. If they don't, the portfolio takes a [[Investment Benchmark#Building a custom benchmark|style bias]] that no one chose.

## Fitting the portfolio to the company

Insurers tend to base their asset mix on projections of the cash their liabilities need. Investment limits and [[Risk-Based Capital|capital requirements]] narrow the choice further. In the United States, a private equity fund carries a much higher capital charge than a highly rated bond. An asset that is risky alone can still lower the risk of the whole portfolio through [[Risk Diversification|diversification]].

> [!example]- What does moving 10% of assets from long bonds to private equity do to this insurer's duration gap? {Example}
> - The assets and the liabilities have the same value. The [[Duration|duration]] of the assets is 10 and that of the liabilities is 12, a gap of 2.
> - The bonds sold have a duration of 15. The insurer counts private equity and listed equities as having a duration of zero.
> - The duration of the assets falls by $0.10 \times 15 = 1.5$ to $8.5$, and the gap widens to $3.5$.
> - If the money came from listed equities instead, the gap would stay at 2.
