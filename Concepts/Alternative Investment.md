---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0bb0296707de7200f62250a31e1a61d3f5bc2cc7d85306a2c16e366af8d7aae4
  sources:
    - "CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), printed pp. 3-8, 23-25, 48-49, 72-73, 88-89; ch. 15.7; ch. 16.1 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 73-78 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e)"
    - "Milliman, Alternative asset classes: Why and what to model, and considerations for risk management (February 2022), pp. 1-2 — https://ie.milliman.com/-/media/milliman/pdfs/2022-articles/2-16-22_alternative_asset_classes.ashx (sha256 4f1e05d10757d1119a6db5ad04b19867a8f81125efd6acced6613154afd2cfd1)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Alternative Investment.md
---

An **Alternative Investment** is an investment outside the traditional classes of listed stocks and investment-grade bonds. Its returns come from unusual underlying cash flows, from trading strategies that use leverage, short sales or [[Derivative Instrument|derivatives]], or from a structured payoff. The main types are:

| Type | What it holds |
| :--- | :--- |
| [[Private Equity\|Private equity]] | Unlisted companies, from start-ups (venture capital) to restructured businesses (buyouts) |
| [[Real Estate\|Real estate]] | Commercial and residential property, and loans on it |
| [[Hedge Fund\|Hedge funds]] | Long and short positions in many markets, chosen by the manager |
| Other real assets | Infrastructure, timber, farmland and commodities |
| [[Private Debt\|Private]] and distressed debt | Loans that don't trade publicly, and the debt of troubled companies |
| [[Structured Finance\|Structured products]] | Payoffs built from other assets, such as collateralized loan obligations |

Real estate is often counted as both traditional and alternative, especially when it is held through listed funds. A hedge fund is better described as a strategy than an asset class, because the assets it trades may be ordinary stocks and bonds.

## Role in a portfolio

Institutions hold alternatives beside [[Public Equity|public equity]] and bonds for two main reasons. One is [[Risk Diversification|diversification]], since the cash flows behind them differ from those of listed companies. The other is a higher expected return, partly as payment for illiquidity and partly from skilled managers in less efficient markets.

## Partnerships and fees

Many alternatives are held through a **limited partnership**. The manager is the general partner. The investors are limited partners, who commit a fixed amount that the manager calls as it finds investments. The interests don't trade publicly and are hard to transfer.

Fees are high. A hedge fund's traditional "2 and 20" is a management fee of 2% of assets and 20% of profits, and large investors often pay less. A **high-water mark** charges the 20% on a given profit only once.

> [!example]- What incentive fee does this hedge fund charge in each year? {Example}
> The fund's fee is 20% of new profits, with a high-water mark. The value of an investor's holding before the incentive fee moves from $\$100$ to $\$120$ in year 1. It falls to $\$104.40$ in year 2 and rises to $\$125$ in year 3.
>
> > [!answer]-
> > - In year 1 the fee is $0.20(120 - 100) = 4$, which leaves $\$116$ as the high-water mark.
> > - In year 2 the value falls 10%, from $\$116$ to $\$104.40$, and no fee is charged.
> > - In year 3 only the gain above $\$116$ is new. The fee is $0.20(125 - 116) = \$1.80$.

## Reported risk and true risk

Private assets are valued by appraisal, with a delay. The reported returns are smoother than the changes in value, so their [[Volatility|volatility]] looks too low. The [[Private Equity#Illiquidity and stale valuations|private equity]] and [[Real Estate#Appraisal smoothing|real estate]] pages show the effect on a series of returns. With a share $w$ in alternatives, the portfolio's variance is

> $$\sigma_P^2 = (1-w)^2\sigma_T^2 + w^2\sigma_A^2 + 2w(1-w)\rho\,\sigma_T\sigma_A$$

- $\sigma_T$ and $\sigma_A$ are the standard deviations of the traditional and alternative returns.
- $\rho$ is the [[Correlation|correlation]] between them.

> [!example]- Does moving 20% of this portfolio into private assets reduce its risk? {Example}
> The traditional portfolio has a standard deviation of 10%. The private assets report a standard deviation of 8%. Removing the smoothing gives 18%. The correlation is 0.3 either way.
>
> > [!answer]-
> > - On the reported figures, $\sigma_P^2 = 0.08^2 + 0.016^2 + 2(0.3)(0.08)(0.016) = 0.007424$, so $\sigma_P = 8.6\%$.
> > - On the adjusted figures, $\sigma_P^2 = 0.08^2 + 0.036^2 + 2(0.3)(0.08)(0.036) = 0.009424$, so $\sigma_P = 9.7\%$.
> > - Risk falls from 10% either way, but by far less than the reported figures suggest.

## Use by insurers and pension plans

Insurers and pension plans tend to base their asset mix on projections of the cash their liabilities need. Those with long and predictable payments are more willing to hold illiquid assets, because they can expect to keep them to maturity. Performance is harder to judge than for listed assets, because [[Investment Benchmark#Alternative investments and peer groups|few investable benchmarks exist]].
