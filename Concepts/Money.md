---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:bc0a7e0bd3d88c4684a223820de83cce312de2ccab7146c002275f9338f8eb85
  sources:
    - "Bank of Canada, Selected monetary aggregates and their components, read by WebFetch — https://www.bankofcanada.ca/rates/banking-and-financial-statistics/selected-monetary-aggregates-and-their-components-formerly-e1/"
    - "Reserve Bank of Australia, Explainer: What is Money?, sha256:c6ee2efe8e6caf6df9f1a8683db1133276f3c6e609d5d037eac258c44efc3812 — https://www.rba.gov.au/education/resources/explainers/what-is-money.html"
    - "Federal Reserve Bank of St. Louis, What Does Money Velocity Tell Us about Low Inflation in the U.S.?, 2014, sha256:0fa03572584dfc9ad1aeca6f161262bc3b88537f339eb57e18a393378471e35e — https://www.stlouisfed.org/on-the-economy/2014/september/what-does-money-velocity-tell-us-about-low-inflation-in-the-us"
    - "Saylor Foundation, International Economics: Theory and Policy, s. 18.6 Money Demand, sha256:cf22e3214118410176565440392a695dbe323090c76e9a660acc1bf472992f21 — https://saylordotorg.github.io/text_international-economics-theory-and-policy/s21-06-money-demand.html"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Money.md
---

**Money** is anything widely accepted in payment for goods and services and in settlement of debts. It has four functions:

| Function | What it does |
| :--- | :--- |
| Medium of exchange | Removes the need for barter, in which each side must want what the other has |
| Unit of account | Gives one measure for all prices |
| Store of value | Lets people earn today and spend later |
| Standard of deferred payment | Lets loans and contracts state what is owed in future |

[[Price Inflation|Inflation]] weakens the last two. Modern money is **fiat** money: people accept it because the law and confidence in the issuer support it, and it can't be exchanged for gold.

Most money is bank deposits and not cash. A bank that makes a loan credits the borrower's account, which creates a deposit. Capital rules, the bank's own need for cash and the cost of funds limit how much it can lend.

## Measuring money

The Bank of Canada publishes several totals. **M1+** is currency held outside banks plus chequable deposits at banks, trust companies, credit unions and similar institutions. **M1++** adds their non-chequable deposits that can be withdrawn on notice. Broader totals add other deposits.

## Money, output and prices

The amount spent in a year equals the stock of money times the number of times it changes hands:

> $$MV = PY$$

- $M$ is the stock of money.
- $V$ is its **velocity**.
- $P$ is the price level.
- $Y$ is real output.

In growth rates, inflation is about the growth of money plus the growth of velocity less the growth of output.

> [!example]- What inflation goes with money growth of 6% a year? {Example}
> Real output grows by 2% a year and velocity falls by 1% a year.
>
> - Inflation is about $6 - 1 - 2 = 3\%$.
> - If velocity is unstable, money growth is a poor guide to inflation from one year to the next. This is a reason for a central bank to set an interest rate and not a money target.

## Money and interest rates

Money in cash or a chequing account earns little or no interest, so the interest rate is the cost of holding it. People hold more when incomes and prices are higher, since they have more to pay for, and less when interest rates are higher. The rate settles where the demand for money equals the supply:

> $$\frac{M}{P} = L(Y, i)$$

- $L$ is the demand for real money balances, which rises with output $Y$ and falls with the nominal interest rate $i$.

If the central bank adds money, people hold more than they want and buy bonds with it. Bond prices rise and interest rates fall.

> [!example]- What happens to the interest rate when the supply of money rises? {Example}
> Demand for real balances is $0.25Y - 40i$, in $\$$ billions with $i$ in percent. Output $Y$ is 1,000 and real balances supplied are 130.
>
> > [!answer]-
> > - At first $250 - 40i = 130$, so $i = 3.0\%$.
> > - If supply rises to 150, then $i = 100/40 = 2.5\%$.
> > - If output then grows to 1,080, demand becomes $270 - 40i$ and the rate returns to $3.0\%$.

The effect depends on the horizon:

1. **At once** more money lowers interest rates, as in the example.
2. **Over months** lower rates raise output and prices, which raises the demand for money and brings rates back up.
3. **Over years** faster money growth raises expected inflation, and lenders ask for a higher nominal rate ([[Real Rate of Interest]]).

A central bank that sets an interest rate works the relation the other way. It chooses the rate, and supplies whatever money is demanded at that rate ([[Monetary Policy]]).

> [!trap] Expecting more money always to mean lower interest rates
> A single increase lowers rates at first. Continued fast growth in money raises inflation, and lenders then ask for high nominal rates.
