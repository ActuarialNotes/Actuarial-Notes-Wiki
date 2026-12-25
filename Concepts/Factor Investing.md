---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7429420a82faec58619872d14ff29d18c95c0448482be8933310028640556bef
  sources:
    - "Kenneth R. French Data Library, description of the Fama/French factors, sha256:c47f2501fa3a5a762fc6a73b5e84eb378933eed02dcc969b6c53f2ee2af7785d — https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html"
    - "MSCI, Foundations of Factor Investing (2013), sections 2 to 4, with the table of explanations, sha256:46c744a5e0817cbe33c9ec33778e1ce641387fc3dd481f85b36afdf11e20a5a5 — https://www.msci.com/documents/1296102/1336482/Foundations_of_Factor_Investing.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Factor Investing.md
---

**Factor Investing** is choosing securities by the characteristics that have been linked to higher returns, such as a low price relative to book value, instead of by company or industry. Each characteristic is a **factor**, and the portfolio is built to have a chosen exposure to it.

A factor model describes the excess return on a portfolio. The Fama-French model with three factors is

> $$R_P - r_f = \alpha + \beta_M(R_M - r_f) + \beta_S\,SMB + \beta_H\,HML + e$$

- $r_f$ is the risk-free rate and $R_M$ the return on the market.
- $SMB$ is the return on small companies less the return on large ones.
- $HML$ is the return on companies with a high book-to-market ratio less the return on those with a low one.
- $\beta_M$, $\beta_S$ and $\beta_H$ are the portfolio's exposures.
- $\alpha$ is the average return the factors don't explain, and $e$ is the rest.

> [!example]- What excess return do these exposures lead an investor to expect? {Example}
> A fund has $\beta_M = 1.0$, $\beta_S = 0.3$ and $\beta_H = 0.4$. The investor expects premiums of 5.0% on the market, 1.5% on size and 3.0% on value.
>
> > [!answer]-
> > - The expected excess return is $1.0(5.0\%) + 0.3(1.5\%) + 0.4(3.0\%) = 6.65\%$.
> > - A market index fund would be expected to earn 5.0%.
> > - The other 1.65% is payment for the size and value exposures. It isn't evidence of the manager's skill.

## Common factors

| Factor | Stocks held | Why it might pay |
| :--- | :--- | :--- |
| Value | Cheap against book value or earnings | Greater business risk, or investors who overreact to bad news |
| Size | Small companies | Lower liquidity and greater risk |
| Momentum | Winners of the past year | Investors who react slowly to news |
| Quality | Profitable companies with little debt | Investors who underprice steady profits |
| Low volatility | Stocks with small price swings | Investors who can't borrow and so overpay for risky stocks |

## Building the exposure

- A **tilted index** starts from market weights and raises the weight of stocks that score well.
- A **ranked portfolio** holds only the top part of the list, such as the best fifth.
- A **long-short portfolio** buys the top of the list and sells the bottom short. It has the purest exposure and the highest costs.

All three follow published rules, so factor investing is active in its choice of factors and passive in how it is carried out. It is often sold as "smart beta".

## Managing exposures

The exposure of a combination of funds is the weighted average of their exposures:

> $$\beta_P = \sum_j w_j\,\beta_j$$

- $w_j$ is the weight of fund $j$ and $\beta_j$ its exposure to the factor.

> [!example]- How much of a value fund gives a plan the value exposure it wants? {Example}
> - The plan holds a market index fund with $\beta_H = 0$ and can buy a value fund with $\beta_H = 0.60$.
> - It wants a total exposure of 0.18.
> - The weight in the value fund is $0.18/0.60 = 30\%$.

A manager should also look for exposures nobody chose. A value fund can hold mostly banks, and a low-volatility fund can behave like a long bond when interest rates move.

## Risks

- A factor can lose for many years. An investor who sells after a bad run gives up the premium.
- Many published factors were found by searching the same data, and some will not last.
- When many investors hold the same stocks, a rush to sell hurts them all.
- Momentum needs heavy trading, so its costs can use up its premium.

> [!trap] Calling a factor premium alpha
> A value fund that beats the market in a good period for value may only be earning the value premium. Its alpha is what remains after the factor exposures are allowed for.
