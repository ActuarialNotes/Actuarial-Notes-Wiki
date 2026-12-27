---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9f50ed005e60e88c272a729c19b28337b3e1e9f7a405426c240a30e39ee78039
  sources:
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 10-12, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "OpenStax, Principles of Finance, Section 20.3, sha256:e6bda6128f24f9dfebd629a7cc7ff5c4856e508ddd3b7a07fbd926d0936b5edd — https://openstax.org/books/principles-finance/pages/20-3-exchange-rates-and-risk"
    - "Options Industry Council, Options Pricing, intrinsic and time value; factors influencing premium, sha256:2cce99d5efe4d9006b07ebabe1c4de734047757d34b2b173b46f1ca68a44d57e — https://www.optionseducation.org/optionsoverview/options-pricing"
    - "Haugh, Black-Scholes and the Volatility Surface (Columbia), equations for call price, with dividend yield, pp. 2-3, sha256:29f4338ccc498629e2c3f0ecb5c87a7af43f9cb501b9b482ef1f59c1db3083ff — https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Call Option.md
---

A **Call Option** is a contract that gives its holder the right, but not the obligation, to buy an asset at a fixed price. The holder pays a **premium** for that right. The payoff to the holder at expiry is

> $$\max(S_T - K,\ 0)$$

- $S_T$ is the price of the asset at the expiry date $T$.
- $K$ is the **strike price**, at which the holder may buy.

The holder exercises only if the asset is worth more than the strike.

## Payoff and profit

The profit is the payoff less the premium, grown with interest to the expiry date. For the holder it is

> $$\max(S_T - K,\ 0) - C\,e^{rT}$$

- $C$ is the premium.
- $r$ is the continuously compounded risk-free rate.

The seller, or **writer**, has the opposite payoff and profit. The holder breaks even at $S_T = K + Ce^{rT}$.

> [!example]- What are the payoff and profit to the holder and the writer at each price? {Example}
> A six-month European call has $K = 100$ and costs $\$8.26$. The risk-free rate is $5\%$. The stock ends at $90$, $100$, $108.47$ or $125$.
>
> > [!answer]-
> > - The premium grows to $8.26e^{0.05(0.5)} = 8.47$ by expiry.
> >
> > | $S_T$ | Holder's payoff | Holder's profit | Writer's profit |
> > | ---: | ---: | ---: | ---: |
> > | 90.00 | 0.00 | -8.47 | 8.47 |
> > | 100.00 | 0.00 | -8.47 | 8.47 |
> > | 108.47 | 8.47 | 0.00 | 0.00 |
> > | 125.00 | 25.00 | 16.53 | -16.53 |
> >
> > - The holder can lose no more than the premium. The writer's loss has no upper limit, because the price can keep rising.

## Moneyness

| Position of the price | Name | Payoff if exercised now |
| --- | --- | --- |
| $S > K$ | In the money | Positive |
| $S = K$ | At the money | Zero |
| $S < K$ | Out of the money | Zero |

In the money means that the payoff is positive, not that the holder has made a profit. The amount $\max(S - K, 0)$ is the **intrinsic value**, and the rest of the option's price is its **time value**.

## Uses

- **Cap a cost.** An airline that will buy fuel can buy calls on it. Its cost can't rise above the strike plus the premium, and it still gains if the price falls.
- **Insure a short sale.** A call added to a short position limits the loss when the price rises.
- **Take a view with little cash.** The $\$8.26$ call gains almost dollar for dollar above $\$100$, but all of the $\$8.26$ can be lost.
- **Earn a premium.** Writing a call on shares already owned is a [[Covered Call|covered call]]. Writing one without the shares is a **naked** call.

## What moves the price

| Change, all else the same | Call price | Reason |
| --- | --- | --- |
| Asset price rises | Rises | The payoff is larger |
| Strike rises | Falls | The holder pays more to buy |
| Volatility rises | Rises | Large gains are more likely, and losses are limited |
| Interest rate rises | Rises | The strike is paid later and costs less today |
| Dividends rise | Falls | They lower the asset price, and the holder doesn't get them |

The [[Black-Scholes Model|Black-Scholes model]] gives a price, and the [[Option Greeks|option Greeks]] measure these effects. [[Put-Call Parity|Put-call parity]] links the call to a [[Put Option|put]] with the same terms.

> [!example]- What does the call pay if the holder may only exercise at expiry, and what if any time is allowed? {Example}
> A stock starts at $100$, peaks at $130$ in month three and ends at $96$ in month six. The calls have $K = 100$ and the stock pays no dividend.
>
> > [!answer]-
> > - A [[European Option|European]] call can only be exercised at month six and pays nothing.
> > - An [[American Option|American]] call could have been exercised at month three for $\$30$.
> > - A holder who wanted to end the position at month three would do better to sell the call than to exercise it, because the price includes time value.

> [!trap] A long call isn't a long forward
> A forward obliges its holder to buy, so it loses money all the way down to a price of zero. The call's holder can walk away, and pays the premium for that choice.
