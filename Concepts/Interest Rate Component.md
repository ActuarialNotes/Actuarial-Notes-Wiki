---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3d61f9c8e56d786d7d433afb0c0af45fe328ce2fef94f67f0c197bd10984bf11
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest Rate Component.md
---

An **Interest Rate Component** is one of the parts that add up to the [[Interest Rate|interest rate]] on a loan or bond. Each part pays the lender for one thing: waiting, [[Inflation|inflation]] or a kind of risk. With small rates, the quoted rate is close to the sum

> $$i \approx r^* + \pi + \text{DRP} + \text{LP} + \text{MRP}$$

- $r^*$ is the [[Real Rate of Interest|real risk-free rate]], the return for waiting when there is no inflation and no risk.
- $\pi$ is the inflation rate expected over the loan's term.
- $\text{DRP}$, $\text{LP}$ and $\text{MRP}$ are the premiums for default risk, liquidity and maturity risk below.

The first two make up the nominal risk-free rate, which is exactly $(1 + r^*)(1 + \pi) - 1$.

> [!example]- What rate would a lender quote on a ten-year corporate loan? {Example}
> The real risk-free rate is $1.5\%$ and expected inflation is $2.0\%$. The premiums are $1.2\%$ for default risk, $0.4\%$ for liquidity and $0.7\%$ for maturity risk.
>
> > [!answer]-
> > - The sum is $1.5 + 2.0 + 1.2 + 0.4 + 0.7 = 5.8\%$.
> > - A government bond of the same term that trades easily has no default or liquidity premium, so it would yield about $1.5 + 2.0 + 0.7 = 4.2\%$.
> > - The gap of $1.6\%$ is the loan's [[Credit Spread|spread]].

## Default risk premium

The **default risk premium** pays the lender for the chance that the borrower doesn't pay in full. It rises as the borrower's credit worsens, and falls when the loan is secured. If a lender cares only about the expected payoff, the one-year rate $i$ on a risky loan satisfies

> $$(1 + i)\big[1 - q\,(1 - \rho)\big] = 1 + r$$

- $q$ is the probability of default, and $\rho$ is the part of the amount owed that is recovered.
- $r$ is the rate on a loan that can't default.

> [!example]- What is the default risk premium on a one-year loan? {Example}
> The rate without default is $4\%$. The probability of default is $2\%$, and the lender would recover $40\%$ of what is owed.
>
> > [!answer]-
> > - The expected share paid is $1 - 0.02(1 - 0.40) = 0.988$.
> > - The rate is $1.04/0.988 - 1 = 5.26\%$, so the premium is $1.26\%$.
> > - The expected loss alone explains this much. A lender who dislikes risk asks for more.

## Liquidity premium

The **liquidity premium** pays the lender for holding an asset that is hard to sell quickly near its fair value. A private loan or a small bond issue carries more of it than a large government bond that trades every day. An investor who won't need to sell early, such as an insurer backing [[Annuity Contract|payout annuities]], can earn this premium at little cost.

## Maturity risk premium

The **maturity risk premium** pays the lender for the price risk of a long loan. The same change in rates moves the price of a long bond more than that of a short one, because its [[Duration|duration]] is longer. The premium grows with the term, which is one reason the [[Yield Curve|yield curve]] usually slopes up. [[Term Structure Theory|Theories of the term structure]] differ on how large it is.

## Components in different contexts

| Loan or security | Components that matter most |
| --- | --- |
| Short-term government bill | Real rate and expected inflation |
| Long-term government bond | The same, plus a maturity risk premium |
| Inflation-linked government bond | Real rate. Actual inflation is paid through the indexing |
| Corporate bond | Adds default risk and liquidity premiums that depend on the issuer |
| [[Mortgage Loan\|Mortgage]] | The property secures it, so the default premium is lower than on an unsecured loan. The borrower's right to prepay adds to the rate |
| Commercial loan | Default premium set by the borrower's finances and security. Hard to resell, so a liquidity premium too |
| Credit card | Unsecured, so the default premium is large. Borrowers with the same card usually pay the same rate |

## Rates in different countries

Two countries' rates for the same term can differ because expected inflation, default risk or the real rate differs. If only inflation differs, the rates satisfy

> $$\frac{1 + i_A}{1 + i_B} = \frac{1 + \pi_A}{1 + \pi_B}$$

> [!example]- What are the one-year rates in two countries with the same real rate? {Example}
> The real risk-free rate is $1.5\%$ in both. Expected inflation is $2\%$ in Canada and $3\%$ in the United States.
>
> > [!answer]-
> > - The Canadian rate is $1.015 \times 1.02 - 1 = 3.53\%$.
> > - The U.S. rate is $1.015 \times 1.03 - 1 = 4.545\%$.
> > - The higher U.S. rate isn't a better deal. The U.S. dollar would be expected to lose about $1\%$ against the Canadian dollar over the year.

Each country's central bank also sets its own short-term rate, so the two curves can move apart when one economy is weaker than the other.
