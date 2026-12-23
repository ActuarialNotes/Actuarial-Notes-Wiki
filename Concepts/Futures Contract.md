---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bc98fd9d64f124e1e6bdb17aa5eaf211f17c93e2b2dad30ad046088616a34220
  sources:
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 6-9, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Ritchken, Forward and Futures Prices, chapter 2 (Case Western, 1999), pp. 6-7, sha256:81a4d1bc854292d14850b2802b0a4bb95f1f55b0247561413bc58166c32b6927 — https://faculty.weatherhead.case.edu/ritchken/textbook/chapter2ps.pdf"
    - "Lesniewski, Interest Rate and Credit Models, Lecture 1 (Baruch, 2019), pp. 13-15, Eurodollar futures, sha256:bff59e90295800bd8998a31f4e40a3219ed4f0fbeb28124d5794893685eb2c9a — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture1_2019.pdf"
    - "OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk"
    - "Bank for International Settlements, International finance through the lens of BIS statistics: derivatives markets, Quarterly Review (December 2025), exchange trading and clearing, sha256:d787247e69b011ea48ee28d3b2e2d4221108c9f66ed925df73754f2f6077d3c5 — https://www.bis.org/publ/qtrpdf/r_qt2512d.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Futures Contract.md
---

A **Futures Contract** is a standardized agreement, traded on an exchange, to buy or sell an asset on a future date at a price fixed when the trade is made. Gains and losses are settled in cash every day, so the total gain on $n$ long contracts from the trade to time $t$ is

> $$n\,m\,(F_t - F_0)$$

- $m$ is the contract size, the number of units of the asset in one contract.
- $F_0$ is the futures price at the trade.
- $F_t$ is the futures price at time $t$.

A short position gains the negative of this. No premium is paid, but each side posts margin, and [[Daily Settlement|daily settlement]] adds each day's gain or loss to that account.

> [!example]- How much does this trader gain or lose on each day, and in total? {Example}
> A trader buys 3 gold futures of 100 ounces each at $2{,}000$ an ounce. The settlement prices on the next three days are $2{,}012$, $1{,}995$ and $2{,}006$.
>
> > [!answer]-
> > - Each $\$1$ move is worth $3 \times 100 = \$300$.
> >
> > | Day | Settlement price | Change | Cash flow |
> > | ---: | ---: | ---: | ---: |
> > | 1 | 2,012 | 12 | 3,600 |
> > | 2 | 1,995 | -17 | -5,100 |
> > | 3 | 2,006 | 11 | 3,300 |
> >
> > - The total is $\$1{,}800$, which is $300(2{,}006 - 2{,}000)$.

## Futures and forwards

Both contracts fix a price today for a trade later. They differ in how they are traded and settled:

| | Futures | [[Forward Contract]] |
| --- | --- | --- |
| Where it trades | On an exchange | Privately, between two parties |
| Terms | Standard size and dates | Any size and date the parties agree |
| Gains and losses | Paid every day | Paid once, at delivery |
| Margin | Required from both sides | Only if the parties agree |
| Other side of the trade | The clearing house | The counterparty |
| Ending it early | Make the opposite trade | Needs the counterparty, or a second forward |
| Credit risk | Small | The counterparty may default |

A firm that needs 200 million won on 1 March can't match it with futures of 125 million won that settle on a fixed Wednesday. A forward from its bank fits the amount and the date, but leaves the firm exposed to the bank.

## Futures price and forward price

If interest rates are known in advance, the futures price equals the forward price for the same date. When rates are random, the daily cash flows make a difference:

- If the asset's price tends to rise when rates rise, a long futures earns its gains when they can be invested at high rates. The futures price is then higher than the forward price.
- If the asset's price tends to fall when rates rise, the futures price is lower.

At expiry the futures price equals the spot price.

## Futures delta

Early in its life a futures reacts more to the spot price than a forward does, because its gain is paid at once. For an asset with no income, $F_t = S_te^{r(T-t)}$. A rise of $\$1$ in the spot price therefore gives

> $$\Delta_{\text{futures}} = e^{r(T-t)}$$

The matching forward contract gains the same amount at $T$, which is worth $\$1$ now, so $\Delta_{\text{forward}} = 1$. A hedge that needs a delta of $H$ in the asset takes $H\,e^{-r(T-t)}$ units of futures.

## Hedging with futures

A party that will sell the asset goes short, and one that will buy it goes long. With a perfect match, the number of contracts is the amount to be hedged divided by the contract size. A wheat producer with $100{,}000$ bushels to sell shorts $100{,}000/5{,}000 = 20$ contracts.

The match is often imperfect. The dates, the asset or the amount can differ, which leaves [[Basis Risk|basis risk]]. The position then follows the [[Hedging#The minimum-variance hedge ratio|minimum-variance hedge ratio]].

## Hedging a borrowing cost

A futures on a three-month interest rate is quoted as

> $$100 \times (1 - R)$$

- $R$ is the annual forward rate for the three months, as a decimal.

The price falls when rates rise. On a notional of $\$1{,}000{,}000$, each basis point is worth $1{,}000{,}000 \times 0.0001 \times 0.25 = \$25$. A future borrower loses when rates rise, so it sells these futures.

> [!example]- How many futures does this borrower sell, and what does the loan cost after the hedge? {Example}
> An insurer will borrow $\$50$ million for three months at the floating rate, starting when the futures expire. The futures price is $95.20$. At expiry the three-month rate is $5.40\%$.
>
> > [!answer]-
> > - The locked-in rate is $100 - 95.20 = 4.80\%$.
> > - The insurer sells $50{,}000{,}000/1{,}000{,}000 = 50$ contracts.
> > - The rate has risen by 60 basis points, so the futures gain $50 \times 60 \times 25 = \$75{,}000$.
> > - The interest is $50{,}000{,}000(0.054)(0.25) = \$675{,}000$.
> > - The net cost is $\$600{,}000$, which is $4.80\%$ a year, ignoring interest on the daily gains.

> [!trap] Futures need cash before the hedge pays off
> Losses on a futures hedge are paid each day, while the gain on the asset may only arrive at the end. A sound hedge can still run its owner out of cash.
