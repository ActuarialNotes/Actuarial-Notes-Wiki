---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1be3ffdaac7965a542ab1c5828f1c071706b7d12ac620080540f98c68848051c
  sources:
    - "Beckley, Interest Rate Swaps (SOA study note FM-25-17), sections 2 to 6, sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Interest Rate Swap.md
---

An **Interest Rate Swap** is a [[Swap|swap]] in which one party pays a fixed rate and the other pays a floating rate, both worked out on the same notional amount. The two parties are the **counterparties**. The one paying fixed is the payer, and the one receiving fixed is the receiver.

- The **notional amount** is the sum the rates are applied to. It isn't exchanged.
- The **settlement dates** are the dates on which payments are made, and a **settlement period** is the time between two of them.
- The **swap term**, or **swap tenor**, is the time from the date the swap is agreed to its last settlement date.
- The [[Swap#Swap rate|swap rate]] is the fixed rate that makes the swap worth zero when it is agreed.

Only the difference between the two payments changes hands. The **net payment** from the payer to the receiver for period $k$ is

> $$Q_k\,(R - f_k)$$

- $Q_k$ is the notional amount for period $k$.
- $R$ is the swap rate for one period, and $f_k$ is the floating rate for period $k$.

A negative amount is paid by the receiver to the payer.

> [!example]- Which counterparty pays at each settlement date, and how much? {Example}
> The notional is $\$5$ million, settlement is annual, and the swap rate is $4.5\%$. The floating rate is $4.1\%$ in year 1 and $4.9\%$ in year 2.
>
> > [!answer]-
> > - In year 1 the payer owes $5{,}000{,}000(0.045 - 0.041) = \$20{,}000$.
> > - In year 2 the amount is $5{,}000{,}000(0.045 - 0.049) = -\$20{,}000$, so the receiver pays $\$20{,}000$.

## Swap rate with any notional pattern

The floating rates aren't known in advance, so each is replaced by the [[Forward Rate|forward rate]] for its period. Setting the value of the fixed payments equal to the value of the floating payments gives

> $$R = \frac{\sum_{k} Q_k\,f_k\,P_k}{\sum_{k} Q_k\,P_k}$$

- $P_k$ is the price today of a zero-coupon bond paying $1$ at settlement date $k$.
- $f_k = P_{k-1}/P_k - 1$ is the forward rate for the period that ends at date $k$.

So $R$ is an average of the forward rates, weighted by $Q_k P_k$. Since $f_k P_k = P_{k-1} - P_k$, the top can be worked out from prices alone. With a level notional and a start today, the sum collapses to $\frac{1 - P_n}{\sum P_k}$.

> [!example]- What is the four-year swap rate with a level notional? {Example}
> Settlement is annual. Zero-coupon bonds paying $1$ in one to four years cost $0.960$, $0.915$, $0.868$ and $0.820$.
>
> > [!answer]-
> > - The top is $1 - 0.820 = 0.180$.
> > - The bottom is $0.960 + 0.915 + 0.868 + 0.820 = 3.563$.
> > - The swap rate is $0.180/3.563 = 5.05\%$.

## Deferred swap

A **deferred swap** is agreed today but starts at a later date $m$, so its first settlement period begins then. The swap term includes the time before $m$. The sums run over the periods after $m$ only. With a level notional, its swap rate is

> $$R = \frac{P_m - P_n}{\sum_{k=m+1}^{n} P_k}$$

> [!example]- What is the swap rate for years 2 to 4? {Example}
> The bond prices are those above. The swap is deferred for one year, so settlements are at the end of years 2, 3 and 4.
>
> > [!answer]-
> > - The top is $0.960 - 0.820 = 0.140$.
> > - The bottom is $0.915 + 0.868 + 0.820 = 2.603$.
> > - The swap rate is $0.140/2.603 = 5.38\%$. It is above the four-year rate because it leaves out year 1, which has the lowest forward rate.

## Amortizing and accreting swaps

The notional doesn't have to be level. In an **amortizing swap** it falls over the term, as the balance of a loan being repaid does. In an **accreting swap** it rises, as the balance of a construction loan does.

> [!example]- What are the swap rates of an amortizing swap and an accreting swap? {Example}
> The bond prices are those above. The amortizing swap has notionals of $40$, $30$, $20$ and $10$ million in years 1 to 4. The accreting swap has $10$, $20$, $30$ and $40$ million.
>
> > [!answer]-
> > - The values $P_{k-1} - P_k$ are $0.040$, $0.045$, $0.047$ and $0.048$.
> >
> > | | Amortizing | Accreting |
> > | --- | ---: | ---: |
> > | $\sum Q_k(P_{k-1} - P_k)$ | 4.37 | 4.63 |
> > | $\sum Q_k P_k$ | 91.41 | 86.74 |
> > | Swap rate | 4.78% | 5.34% |
> >
> > - Forward rates rise with time here. The amortizing swap puts more weight on the early ones, so its rate is lower than the level swap's $5.05\%$.

## Market value of a swap

After the start, forward rates move and the swap is no longer worth zero. Its **market value** to the payer is the value of the floating payments still to come less the value of the fixed ones:

> $$\sum_{k} Q_k\,(f_k - R)\,P_k$$

The forward rates and prices are those on the valuation date. The market value to the receiver is the same amount with the opposite sign.

> [!example]- What is the amortizing swap worth to the payer after one year? {Example}
> The amortizing swap above was agreed at $4.78\%$, and the first settlement has just been made. Notionals of $30$, $20$ and $10$ million are left. Zero-coupon bonds paying $1$ in one, two and three years now cost $0.955$, $0.905$ and $0.852$.
>
> > [!answer]-
> > - The floating payments are worth $30(0.045) + 20(0.050) + 10(0.053) = 2.880$.
> > - One unit of the fixed rate is worth $30(0.955) + 20(0.905) + 10(0.852) = 55.27$.
> > - The fixed payments are worth $0.0478 \times 55.27 = 2.642$.
> > - The market value is $2.880 - 2.642 = \$0.24$ million to the payer, because rates have risen.

> [!trap] Averaging the forward rates without weights
> The swap rate is a weighted average. The weights $Q_k P_k$ include the notional and the discounting, so a simple average of the forward rates is wrong even when the notional is level.
