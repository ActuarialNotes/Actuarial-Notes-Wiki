---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ccc7641ca19ff85f4c115803e51dc6db9112b648cc0a203ba927774a4a7cff7a
  sources:
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 1-3, equations (1)-(3), sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Hagerty, Financial Futures lecture (Kellogg, Fall 2006), pp. 13-16 and 26-28, sha256:46ffdd06dc70ea6b1b2ebec8731e997acb6f3114b269aab650ec7bc288a41311 — https://www.kellogg.northwestern.edu/faculty/hagerty/ftp/D65/lecture/Fall2006/financial_futures_Fall2006.pdf"
    - "Lesniewski, Interest Rate and Credit Models, Lecture 1 (Baruch, 2019), pp. 10-12, forward rate agreements, sha256:bff59e90295800bd8998a31f4e40a3219ed4f0fbeb28124d5794893685eb2c9a — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture1_2019.pdf"
    - "SOA, Exam IFM Derivatives Sample Questions and Solutions, Question 29 on four ways to buy a stock, pp. 15 and 65, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf"
    - "OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Forward Contract.md
---

A **Forward Contract** is a private agreement to buy or sell an asset on a set future date, at a price fixed today. The buyer is **long** and the seller is **short**. The long party's payoff on the delivery date is

> $$S_T - K$$

- $S_T$ is the asset's spot price on the delivery date $T$.
- $K$ is the delivery price written in the contract.

The short party's payoff is $K - S_T$, so one side's gain is the other's loss. Nothing is paid at the start, so each party's profit equals its payoff.

> [!example]- What do the long and short parties gain at each price of gold? {Example}
> A forward on 100 ounces of gold has a delivery price of $K = 2{,}000$ an ounce. The spot price at delivery is $1{,}850$, $2{,}000$ or $2{,}150$.
>
> > [!answer]-
> > - The long party gains $100(S_T - 2{,}000)$ and the short party gains $100(2{,}000 - S_T)$.
> >
> > | $S_T$ | Long | Short |
> > | ---: | ---: | ---: |
> > | 1,850 | -15,000 | 15,000 |
> > | 2,000 | 0 | 0 |
> > | 2,150 | 15,000 | -15,000 |
> >
> > - A jeweller who has to buy the gold is exposed to a rise in its price, the same exposure as a short forward. Going long the forward cancels it.

## Forward price

The **forward price** $F_0$ is the delivery price that makes a new contract worth zero to both sides. For an asset that pays no income and costs nothing to store, it is

> $$F_0 = S_0\,e^{rT}$$

- $S_0$ is the spot price today.
- $r$ is the continuously compounded risk-free rate.

Buying the asset today with borrowed money also delivers it at $T$, for a cost of $S_0e^{rT}$ at $T$. Any other forward price is an arbitrage against that trade.

> [!example]- What riskless profit does this forward quote offer? {Example}
> A stock that pays no dividends trades at $80$, and $r = 5\%$. A six-month forward is quoted at $83.50$.
>
> > [!answer]-
> > - The no-arbitrage price is $80e^{0.05(0.5)} = 82.03$, so the quoted forward is too dear.
> > - Today, borrow $80$, buy the stock and sell the forward. The net cost is zero.
> > - In six months, deliver the stock for $83.50$ and repay $82.03$.
> > - The profit is $\$1.47$ a share, whatever the stock price is.

## Assets that pay income

Income goes to whoever holds the asset, not to the holder of the forward, so it lowers the forward price:

| Income on the asset | Forward price |
| --- | --- |
| None | $S_0e^{rT}$ |
| Known dividends with present value $D_0$ | $(S_0 - D_0)e^{rT}$ |
| Continuous yield $q$ | $S_0e^{(r - q)T}$ |

A storage cost works the other way and raises the forward price. With a six-month forward on the $\$80$ stock and a dividend of $\$1$ due in three months, $F_0 = 80e^{0.025} - 1e^{0.0125} = 81.01$.

## Ways to buy a stock

A forward is one of four ways to own a stock at time $T$. They differ in when the money is paid and when the stock arrives:

| Way to buy | Pay | Receive the stock | Amount paid, yield $q$ |
| --- | --- | --- | ---: |
| Outright purchase | Today | Today | $S_0$ |
| Fully leveraged purchase | At $T$ | Today | $S_0e^{rT}$ |
| Prepaid forward | Today | At $T$ | $S_0e^{-qT}$ |
| Forward | At $T$ | At $T$ | $S_0e^{(r-q)T}$ |

A prepaid forward costs less than the stock because its buyer misses the dividends. With $S_0 = 80$, $r = 5\%$, $q = 2\%$ and $T = 1$, the four amounts are $80.00$, $84.10$, $78.42$ and $82.44$.

## Value during the contract

The delivery price never changes, but the forward price for the same date moves with the market. The contract's value to the long party at time $t$ is

> $$f_t = (F_t - K)\,e^{-r(T-t)}$$

- $F_t$ is the forward price at time $t$ for delivery at $T$.

> [!example]- What is this forward worth to its buyer two months after it was signed? {Example}
> An investor went long a six-month forward at $K = 82.03$ on a stock that pays no dividends. Two months later the stock trades at $86$, and $r$ is still $5\%$.
>
> > [!answer]-
> > - Four months remain, so $F_t = 86e^{0.05(4/12)} = 87.45$.
> > - The value is $(87.45 - 82.03)e^{-0.05(4/12)} = 5.33$ a share.
> > - The investor would lose this amount if the seller defaulted now, so a forward that has gained carries [[Counterparty Risk|counterparty risk]].

## Forward rate agreement

A **forward rate agreement** (FRA) is a forward on an interest rate. The buyer pays a fixed rate and receives the floating rate on a notional amount for one future period. The buyer's gain at the end of the period is

> $$L\,\tau\,(R - R_K)$$

- $L$ is the notional amount.
- $\tau$ is the length of the period in years.
- $R$ is the floating rate set for the period.
- $R_K$ is the fixed rate, equal to the [[Forward Rate|forward rate]] when the FRA is signed.

> [!example]- What does this borrower pay in total with the FRA, if rates rise or fall? {Example}
> A firm will borrow $\$20$ million for three months, starting in six months, at the floating rate. It buys an FRA on the same amount and period at $R_K = 4.80\%$. The floating rate turns out to be $5.40\%$ or $4.20\%$.
>
> > [!answer]-
> > - At $5.40\%$, the interest is $20{,}000{,}000(0.054)(0.25) = \$270{,}000$ and the FRA pays the firm $\$30{,}000$.
> > - At $4.20\%$, the interest is $\$210{,}000$ and the firm pays $\$30{,}000$ on the FRA.
> > - The net cost is $\$240{,}000$ either way, which is $4.80\%$.

> [!trap] Forward price versus forward value
> $F_0$ is the price written into the contract, and $f_t$ is what the contract is worth. A new forward with a price of $\$82.03$ has a value of zero.
