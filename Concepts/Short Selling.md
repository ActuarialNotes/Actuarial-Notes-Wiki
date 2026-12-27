---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:f88c426ef24d522827eee95e71092fe9427fe7d853273ca5910c7799c66f0656
  sources:
    - "OSC, GetSmarterAboutMoney, More complex ways to invest in stocks, sha256:3285188dc28b9547b323f77762c64a220a10b88c747602a6a980c14cf20b84ee — https://www.getsmarteraboutmoney.ca/invest/investment-products/stocks/short-selling/"
    - "U.S. SEC, Stock Purchases and Sales: Long and Short, sha256:abab4b95364af22871fc02f1eb90d142ea64e42a254cc1b8629deb1b88036733 — https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/stock-purchases-and-sales-long-and"
    - "Chase, What is a short squeeze?, sha256:e2d2f64527e43952dace9a81231b36a8241a64ce0558aeffe0f879e03d3af408 — https://www.chase.com/personal/investments/learning-and-insights/article/what-is-a-short-squeeze"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Short Selling.md
---

**Short Selling** is the sale of a borrowed asset in the hope of buying it back later at a lower price. The short seller borrows the asset from a lender through a broker, sells it, later buys the same asset in the market and returns it. The profit on each unit is

> $$\text{Profit} = S_0 - S_T - d - f$$

- $S_0$ is the price at which the asset is sold, and $S_T$ is the price at which it is bought back.
- $d$ is the income paid on the asset during the loan. The short seller owes it to the lender.
- $f$ is the borrowing fee and trading costs, less any interest earned on the money from the sale.

> [!example]- What is the profit from selling 200 shares short at $\$50$ and buying them back at $\$42$? {Example}
> The shares pay a dividend of $\$0.50$ during the loan, and the fees come to $\$60$ in total.
>
> - The gain on the price is $200 \times (50 - 42) = \$1{,}600$.
> - The dividend owed is $200 \times 0.50 = \$100$.
> - The profit is $1{,}600 - 100 - 60 = \$1{,}440$.
> - If the price had risen to $\$61$, the result would be $-2{,}200 - 100 - 60 = -\$2{,}360$.

## Long and short positions

An investor who owns an asset has a **long position** and gains when its price rises. One who has sold it short, or has agreed to deliver it, has a **short position** and gains when its price falls.

| | Long position | Short position |
| :--- | :--- | :--- |
| Cash at the start | Pays $S_0$ | Receives $S_0$, held by the broker as security |
| Gains when | The price rises | The price falls |
| Largest gain | No limit | $S_0$, if the price falls to zero |
| Largest loss | $S_0$ | No limit |
| Income on the asset | Receives it | Pays it to the lender |

The words mean the same for derivatives. The long party of a [[Forward Contract|forward]] agrees to buy, and the short party agrees to sell. The holder of an option is long the option and the writer is short it.

> [!example]- Does each of these investors gain or lose when the share price falls? {Example}
> 1. A holder of a put option on the share
> 2. A writer of a put option on the share
> 3. The short party of a forward contract on the share
>
> > [!answer]-
> > - The holder of the put is long the option and gains. The position is short the share in effect.
> > - The writer of the put loses.
> > - The short party gains, because it sells at the fixed forward price.

## Margin

The broker keeps the money from the sale and asks for more as security, called **margin**. If the price rises, the short seller must add money or close the position. The share price at which the call comes is

> $$S^{*} = \frac{A}{n\,(1 + m)}$$

- $A$ is the money in the account, from the sale and the first deposit.
- $n$ is the number of shares sold short.
- $m$ is the **maintenance margin**, the least equity allowed as a fraction of the value of the shares.

> [!example]- At what price does this short seller get a margin call? {Example}
> The investor sells 100 shares short at $\$40$ and deposits $50\%$ of their value. The maintenance margin is $30\%$.
>
> - The account holds $4{,}000 + 2{,}000 = \$6{,}000$.
> - The call comes at $6{,}000/(100 \times 1.3) = \$46.15$.
> - At that price the shares cost $\$4{,}615$ to buy back, and the equity of $\$1{,}385$ is $30\%$ of it.

## Uses and risks

- A trader shorts an asset that looks overpriced.
- A hedger shorts an asset to offset a loss on something else it owns.
- An arbitrageur shorts the dearer side of a mispricing and buys the cheaper one ([[No-Arbitrage Condition]]).

Besides the unlimited loss, the lender can ask for the asset back at any time. When a rising price forces many short sellers to buy at once, their orders push it higher still, which is a [**short squeeze**](https://www.chase.com/personal/investments/learning-and-insights/article/what-is-a-short-squeeze).

> [!trap] Leaving the dividend out
> A share usually falls by about the dividend when it is paid, which looks like a gain to the short seller. The dividend owed to the lender cancels it.
