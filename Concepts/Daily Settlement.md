---
aliases:
  - Daily Settle
  - Daily Margin Variation
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5e90db31eedbc61ecaf74ec5697631f98a6d2be6f2dee65a349c17861d889264
  sources:
    - "CFTC Glossary, margin, margin call, mark-to-market, settlement price, variation margin, convergence, sha256:daa8c39342f344eb32c02f1ee298c70ceb65f20d0483bab28a87880c3f9ccc9f — https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm"
    - "CME Group, Mark-to-Market, daily settlement prices and daily profit and loss, sha256:b2b2de60e3beb85cc068bd7f3a5e8182787be443edaf00be5ece18a123c7ecc4 — https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market.html"
    - "CME Group, Margin: Know What Is Needed, initial margin, maintenance margin and margin calls, sha256:98d17d69365bbeeabdc22552e808bf1367efd9cc4060c0d75aae1e4e9293c3ae — https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed.html"
    - "17 CFR 39.13, paragraphs (g)(2)(ii) and (g)(8)(iii), sha256:ac6ce81a987bfa4995a8f3545833b5fd9e445010fe27f5d53f1e20ca785a0831 — https://www.law.cornell.edu/cfr/text/17/39.13"
    - "17 CFR 39.14, paragraphs (a)(1) and (b), sha256:24a41dd88aa541bd1bfa754fe73b41095f599af427d7f888171e6aa4bdbd719d — https://www.law.cornell.edu/cfr/text/17/39.14"
    - "Ritchken, Forward and Futures Prices, chapter 2 (Case Western, 1999), pp. 2, 5, 7 and 8, Properties 2 and 4 and the bond example, sha256:81a4d1bc854292d14850b2802b0a4bb95f1f55b0247561413bc58166c32b6927 — https://faculty.weatherhead.case.edu/ritchken/textbook/chapter2ps.pdf"
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 6-8, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "SOA, Exam IFM Derivatives Sample Questions and Solutions, Question 32, pp. 16 and 66, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf"
    - "Comptroller's Handbook, Risk Management of Financial Derivatives, p. 42, liquidity demands from margin calls, sha256:096e090e2070ac6711b8375c1e81197975223b66c253f3dc35c48eadeb569391 — https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/risk-mgmt-financial-derivatives/pub-ch-risk-mgmt-financial-derivatives.pdf"
    - "SEC Investor Bulletin, Interest Rate Risk, p. 1, sha256:d5b79cb39509094b353f59f92ad08c634a6336cbf75e7687dde1b1c038038d7b — https://www.sec.gov/files/ib_interestraterisk.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Daily Settlement.md
---

**Daily Settlement** is the marking to market of a futures position at the end of every trading day. The change in the settlement price since the day before is paid in cash between the two sides through their margin accounts, so the gain or loss on the contract is realized each day rather than at delivery. It is the mechanism that lets a clearing house guarantee futures trades, and the same daily variation margin is now charged on every [[Central Clearing|centrally cleared]] OTC trade.

If $F_t$ is the settlement price at the end of day $t$, the day's gain on a position of $n$ contracts is

> $$G_t = n\,m\,(F_t - F_{t-1})$$

- $n$ is negative for a short position.
- $m$ is the contract size, such as 100 ounces of gold.

The exchange sets the settlement price, usually from the trades just before a fixed time of day. Using it to reset every position each day means the contract is, in effect, closed out and rewritten each day at the new price.

## The margin account

A trader opening a position deposits the **initial margin** with a broker, who passes it on through a clearing member to the clearing house. It is set to cover what the position could lose while it is being closed out, which US rules take as at least one day for futures. It is returned when the position is closed. The **maintenance margin** is a floor below the initial margin. When the balance falls below it, the trader gets a margin call and must deposit enough to bring the balance back up to the initial margin. A trader who does not pay has the position closed out by the broker.

Ignoring interest and withdrawals, the margin balance at the end of day $t$ is

> $$M_t = M_{t-1} + G_t + D_t$$

- $D_t$ is the deposit made in answer to a margin call that day.

and the deposit is

> $$D_t = \begin{cases} I - (M_{t-1} + G_t) & \text{if } M_{t-1} + G_t < M_{\min} \\ 0 & \text{otherwise} \end{cases}$$

- $I$ is the initial margin.
- $M_{\min}$ is the maintenance margin.

**Variation margin** is the daily payment that settles the change in value. In this account a loss is taken from the balance each day, and the trader has to add cash only after a margin call. A balance above the initial margin may be withdrawn, so gains are available in cash the next day.

> [!example]- What happens in this gold futures margin account, and what is the total gain or loss? {Example}
> A trader buys two gold futures contracts, each on 100 ounces, at $\$2{,}000$ an ounce. The initial margin is $\$8{,}000$ a contract and the maintenance margin is $\$6{,}000$ a contract. The trader closes out at the fifth day's settlement price.
>
> | Day | Settlement price ($) |
> | :--- | ---: |
> | 1 | 1,990 |
> | 2 | 1,985 |
> | 3 | 1,972 |
> | 4 | 1,980 |
> | 5 | 1,995 |
>
> > [!answer]-
> > - With $n\,m = 200$ ounces, each $\$1$ move is worth $\$200$. The account opens at $I = \$16{,}000$, and $M_{\min} = \$12{,}000$.
> > - Day 1 loses $200 \times 10 = \$2{,}000$, so $M_1 = \$14{,}000$.
> > - Day 2 loses $\$1{,}000$, so $M_2 = \$13{,}000$.
> > - Day 3 loses $\$2{,}600$, leaving $\$10{,}400$, below the maintenance margin.
> > - The margin call requires $D_3 = 16{,}000 - 10{,}400 = \$5{,}600$, restoring $M_3 = \$16{,}000$.
> > - Day 4 gains $\$1{,}600$, so $M_4 = \$17{,}600$, and day 5 gains $\$3{,}000$, so $M_5 = \$20{,}600$.
> > - The trader deposited $\$16{,}000 + \$5{,}600 = \$21{,}600$ and withdraws $\$20{,}600$, a loss of $\$1{,}000$.
> > - This equals $200(1{,}995 - 2{,}000)$, the change in the futures price over the whole period.

> [!example]- Above what futures price does this producer receive its first margin call? {Example}
> An oil producer sells 10 crude oil futures contracts, each on 1,000 barrels, at $\$80.00$ a barrel to hedge its production. The initial margin is $\$6{,}000$ a contract and the maintenance margin is $\$4{,}500$ a contract.
>
> > [!answer]-
> > - A short position loses when the price rises.
> > - The account can lose $10(6{,}000 - 4{,}500) = \$15{,}000$ before a call is made.
> > - That is a rise of $15{,}000 / (10 \times 1{,}000) = \$1.50$ a barrel, so a margin call follows any settlement price above $\$81.50$.
> > - The rise also raises the value of the producer's unsold oil, so the hedge is working. But the margin call has to be paid in cash today, while the gain on the oil arrives only when it is sold. This funding strain is the liquidity risk of a futures hedge.

## Total gain and the forward contract

The daily gains add up to

> $$\sum_{t=1}^{T} G_t = n\,m\,(F_T - F_0)$$

- $F_0$ is the price at which the position was opened.

For a position held to delivery, this is the same total as a [[Forward Contract|forward contract]] at the same price, whatever margin calls were made. The deposit is the trader's own money moving into the account, not a loss, so it is not subtracted again. The difference from a forward is timing: the futures gain arrives day by day and earns or costs interest along the way.

When interest rates are known in advance, the futures and forward prices are equal. When the futures price tends to rise with interest rates, daily gains are reinvested at higher rates and losses are financed at lower ones. A long futures position is then worth a little more, and the futures price is a little above the forward price. A bond's price falls when interest rates rise, so the reverse holds for a bond futures contract, and its price is a little below the forward price.

As the delivery period approaches, the futures price converges to the spot price. A position held into the delivery month has therefore been paid the whole change from $F_0$ to the spot price at delivery.

> [!trap] Topping up to the maintenance margin
> After a margin call the trader restores the balance to the initial margin, not to the maintenance margin. In the gold example the deposit is $\$5{,}600$, not the $\$1{,}600$ that would only reach $\$12{,}000$.
