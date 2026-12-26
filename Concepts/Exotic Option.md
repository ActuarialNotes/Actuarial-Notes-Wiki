---
aliases:
  - Asian Option
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:1619508add0e9a30714986b2286228f7779299b200c1950f124d061bc130e610
  sources:
    - "Bionic Turtle, slides on Hull, Exotic Options, sha256:6246034684e9647a27ee79031543dba3697f64117b345a949fa46c21d7e43de7 — https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf"
    - "Beane, MTH 326 notes, chapter 5, Exotic Options, sha256:e3def69fd38d6add46d1da9f60d9436b4895376d1d414116d1bd53bf4e0022b0 — https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf"
    - "Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf"
    - "Ng, chapter 3, Asian Options, sha256:025d8cdb526ef7eec0ec3f5f88ecdc8498c7f8960f88b136ef522206e5d4de86 — https://kennthng.github.io/assets/notes/5636/Ch3%20Asian%20Options.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Exotic Option.md
---
An **Exotic Option** is any option whose terms differ from those of a plain [[European Option|European]] or American call or put. Its payoff may depend on the path of the underlying price and not only its final value, on more than one exercise decision, or on a fixed cash amount. Exotics are mostly traded over the counter, written to fit a client's exposure. Similar options are built into insurance contracts.

Each exotic is priced against the regular option by what the holder gains or gives up. A barrier option and an Asian option are cheaper than the regular option, while a lookback is dearer and a chooser is dearer than either a call or a put alone.

## Bermudan option

A European option can be exercised only at expiry $T$, an American option at any time up to $T$, and a Bermudan option only on a set of dates, such as each coupon date of a callable bond. More exercise rights are worth more, so a Bermudan option is worth at least the European and at most the American.

## Chooser option

The holder of a chooser decides at a time $t_1 < T$ whether the option is a call or a put. By [[Put-Call Parity|put-call parity]], the larger of the two values at $t_1$ equals the call plus $e^{-q(T-t_1)}$ times the payoff of a put with strike $Ke^{-(r-q)(T-t_1)}$. A chooser is therefore a package of a call with strike $K$ expiring at $T$ and $e^{-q(T-t_1)}$ of those puts expiring at $t_1$, where $q$ is the dividend yield.

## Barrier option

A knock-out option dies if the price reaches a barrier $H$, and a knock-in option comes alive only if it does. Barriers are "up" or "down" according to where $H$ lies relative to the starting price. Holding both the knock-in and the knock-out is the same as holding the regular option, so the in-out parity is

> $$c_{\text{in}} + c_{\text{out}} = c$$

- $c$ is a regular European call.
- $c_{\text{in}}$ and $c_{\text{out}}$ are knock-in and knock-out calls with the same strike $K$, expiry $T$ and barrier.

The parity holds only when the two barrier options have the same barrier, strike, expiry and monitoring, and no rebate is paid when the knock-out dies. Each barrier option is cheaper than the regular option.

> [!example]- What is this down-and-in call worth, and why is it so cheap? {Example}
> A stock trades at $\$100$, with $r = 4\%$, $\sigma = 25\%$ and no dividends. A one-year European call with $K = 100$ is worth $\$11.84$. A down-and-out call with the same terms and a barrier of $H = 85$ is worth $\$10.58$. The down-and-in call has the same terms and barrier.
>
> > [!answer]-
> > - If the price touches 85, the knock-out dies and the knock-in comes alive. If it does not, the reverse happens, so together they pay what the regular call pays.
> > - $c_{\text{di}} = c - c_{\text{do}} = 11.84 - 10.58 = 1.26$.
> > - The down-and-in call is worth about $\$1.26$, or $\$1.25$ when the two prices are not rounded first.
> > - It is cheap because the price must first fall 15% to activate it and must then recover above $\$100$ by expiry to pay anything.

## Binary option

A cash-or-nothing call pays a fixed cash amount $Q$ if $S_T > K$ and nothing otherwise. Its value is

> $$\text{Cash-or-nothing call} = Q\,e^{-rT}N(d_2)$$

- $d_2$ is as in the [[Black-Scholes Model|Black-Scholes model]].

An asset-or-nothing call pays $S_T$ if $S_T > K$, with value $S_0e^{-qT}N(d_1)$. A regular call is an asset-or-nothing call less $K$ cash-or-nothing calls paying $\$1$ each.

## Lookback option

A floating-strike lookback call pays $S_T - S_{\min}$, buying at the lowest price over the life, and a floating-strike lookback put pays $S_{\max} - S_T$. A fixed-strike lookback call pays $(S_{\max} - K)^+$. Hindsight is expensive, so lookbacks cost more than the regular options.

## Asian option

An average-price option pays on the average of the prices over the averaging period, arithmetic or geometric. An average-price call pays

> $$\left(\bar{S} - K\right)^+$$

- $\bar{S}$ is the average price.

With $S_{t_i}$ the prices on the $n$ averaging dates, the arithmetic average is

> $$\bar{S} = \frac{1}{n}\sum_{i=1}^{n} S_{t_i}$$

The average uses only the stated observation dates, so including the starting price $S_0$ when the contract does not changes the payoff. An average-strike call pays $(S_T - \bar{S})^+$. The average is less volatile than the final price, so an Asian option is cheaper than the European. The geometric average of lognormal prices is lognormal, which gives a [closed form](https://kennthng.github.io/assets/notes/5636/Ch3%20Asian%20Options.pdf). The arithmetic average has none, so its price is found numerically.

> [!example]- What do an average-price call, an average-strike call and a European call pay on this path? {Example}
> A one-year call on an index has $K = 100$, and the average is taken over the quarterly closing prices. The prices at the four quarter-ends turn out to be 104, 110, 97 and 115.
>
> > [!answer]-
> > - The arithmetic average is $(104 + 110 + 97 + 115)/4 = 106.50$, so the arithmetic average-price call pays $106.50 - 100 = 6.50$.
> > - The geometric average is $(104 \times 110 \times 97 \times 115)^{1/4} = 106.29$, so the geometric one pays $6.29$. The geometric average is never above the arithmetic one.
> > - The average-strike call pays $115 - 106.50 = 8.50$.
> > - The European call pays $115 - 100 = 15$, because the index ended at its high.
> > - A buyer who needs the average price, such as an insurer crediting an annuity on the average of an index, does not need to pay for the European call's exposure to the last day.

## Gap option

A gap option pays the difference between $S_T$ and the strike $K_1$, but a separate **trigger** price $K_2$ decides whether it pays. A gap call pays $S_T - K_1$ if $S_T > K_2$. Its value is

> $$S_0e^{-qT}N(d_1) - K_1e^{-rT}N(d_2)$$

- $K_2$, not $K_1$, goes into $d_1$ and $d_2$.

If $K_1 > K_2$ the payoff can be negative, so a gap option is not always a right without an obligation.

> [!example]- What is a gap call with a strike of $\$50$ and a trigger of $\$55$ worth? {Example}
> A stock trades at $\$50$ and pays no dividends, with $r = 4\%$, $\sigma = 30\%$ and one year to expiry.
>
> > [!answer]-
> > - $d_1 = \dfrac{\ln(50/55) + (0.04 + 0.045)}{0.3} = -0.0344$ and $d_2 = -0.3344$.
> > - The value is $50N(-0.0344) - 50e^{-0.04}N(-0.3344) = \$6.59$.
> > - A regular call with a strike of $\$55$ is worth $\$4.81$. The gap call pays $\$5$ more whenever it pays.

## Exchange option

An exchange option gives the right to give up one asset for another. It pays $\max(U_T - V_T, 0)$, and its value when neither asset pays income is

> $$U_0N(d_1) - V_0N(d_2)$$

- $d_1 = \dfrac{\ln(U_0/V_0) + \tfrac{1}{2}\hat\sigma^2T}{\hat\sigma\sqrt{T}}$ and $d_2 = d_1 - \hat\sigma\sqrt{T}$.
- $\hat\sigma^2 = \sigma_U^2 + \sigma_V^2 - 2\rho\,\sigma_U\sigma_V$, where $\rho$ is the correlation of the two returns.

The interest rate doesn't appear, because the strike is itself an asset. The value falls as the correlation rises.

> [!example]- What is the right to swap a $\$95$ share for a $\$100$ share in one year worth? {Example}
> The volatilities are $25\%$ for the share received and $20\%$ for the share given up. The correlation is $0.6$, and neither pays dividends.
>
> > [!answer]-
> > - $\hat\sigma^2 = 0.0625 + 0.04 - 2(0.6)(0.25)(0.2) = 0.0425$, so $\hat\sigma = 20.6\%$.
> > - $d_1 = 0.3519$ and $d_2 = 0.1457$.
> > - The value is $100(0.6375) - 95(0.5579) = \$10.75$.

## Other exotic options

| Option | What makes it different |
| :--- | :--- |
| **Compound** | An option to buy or sell another option. A company bidding for a foreign contract can buy the right to buy a currency option later |
| **Forward start** | Paid for now, with the strike set at a later date, often at the price of the asset on that day |
| **Shout** | The holder can once lock in the gain so far and still keep any later gain |
| **Rainbow** | The payoff depends on several assets, such as the best or the worst of them |
| **Quanto** | The payoff on a foreign asset is converted at a fixed exchange rate |

## Variance and volatility swaps

A variance swap pays the difference between the realized variance and a fixed variance on a notional:

> $$L_{\text{var}}\left(\bar{\sigma}^2 - V_K\right)$$

- $L_{\text{var}}$ is the variance notional.
- $\bar{\sigma}^2$ is the variance realized over the swap's life.
- $V_K$ is the agreed variance.

A volatility swap does the same with the volatility. Neither is an option, but both give a direct position in [[Volatility|volatility]], and a variance swap can be replicated by a static portfolio of calls and puts across strikes.

> [!trap] Average price versus average strike
> An average-price call compares the average with $K$, while an average-strike call compares $S_T$ with the average. Using one formula for the other gives 6.50 where 8.50 was asked, as in the example above.
