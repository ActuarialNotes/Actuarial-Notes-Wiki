---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:840c0042986fa56ce4fc275916ae0861a22d7472bfaaec1deaecfc18b6837a48
  sources:
    - "Haugh, Forwards, Swaps, Futures and Options (Columbia, 2016), pp. 4-6, sha256:6a3caf17b5eb58b25a68e5758bb1885d94d1d7ce4174b3f13319f2d442c5bd02 — https://www.columbia.edu/~mh2078/FoundationsFE/for_swap_fut-options.pdf"
    - "Haugh, Market Models lecture notes (Columbia, 2010), equations (4) and (5), p. 3, sha256:659cf486dc8fcd226c99d8f660388362cee0baa0e7f89728ebfe08a55d856a54 — https://www.columbia.edu/~mh2078/market_models.pdf"
    - "Lesniewski, Interest Rate and Credit Models, Lecture 1 (Baruch, 2019), pp. 19-20, sha256:bff59e90295800bd8998a31f4e40a3219ed4f0fbeb28124d5794893685eb2c9a — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture1_2019.pdf"
    - "Lesniewski, Interest Rate and Credit Models, Lecture 3 (Baruch, 2019), pp. 3-12, credit default swaps, sha256:cd4a2b97f7a5439c3d6dfdf2d9413b7c1835c80d1a74a7bd6c120dc6e6099758 — https://mfe.baruch.cuny.edu/wp-content/uploads/2019/12/IRC_Lecture3_2019.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Swap.md
---

A **Swap** is an agreement between two parties to exchange two streams of cash flows on set dates, each worked out from the same notional amount. In a plain interest rate swap, one party pays a fixed rate and the other pays a floating rate. The fixed payer's net receipt for a period is

> $$L\,\tau\,(R - s_K)$$

- $L$ is the notional amount, which isn't exchanged.
- $\tau$ is the length of the period in years.
- $R$ is the floating rate for the period.
- $s_K$ is the fixed rate in the contract.

The floating payer receives the negative. The fixed payer gains when rates rise.

> [!example]- What does the fixed payer receive or pay each year? {Example}
> A firm pays $4.5\%$ fixed and receives floating on a notional of $\$100$ million, with annual payments. The floating rate is $4.1\%$, $4.6\%$ and $5.2\%$ in the three years.
>
> > [!answer]-
> > | Year | Floating rate | Net receipt |
> > | ---: | ---: | ---: |
> > | 1 | 4.1% | -400,000 |
> > | 2 | 4.6% | 100,000 |
> > | 3 | 5.2% | 700,000 |
> >
> > - If the firm also has a floating-rate loan of $\$100$ million, its total cost is $4.5\%$ every year.

## Swap rate

The **swap rate** is the fixed rate that makes a new swap worth zero. For a swap that starts today, it is

> $$s = \frac{1 - P(0, T_n)}{\sum_{i=1}^{n}\tau\,P(0, T_i)}$$

- $P(0, T_i)$ is the price today of a zero-coupon bond that pays $1$ on the payment date $T_i$.
- $T_n$ is the last payment date.

A floating-rate bond is worth its face value when its rate resets, so the floating payments alone are worth $1 - P(0, T_n)$. The denominator is the value of receiving $1$ a year on the fixed dates.

> [!example]- What is the three-year swap rate? {Example}
> Payments are annual. Zero-coupon bonds paying $1$ in one, two and three years cost $0.960$, $0.919$ and $0.877$.
>
> > [!answer]-
> > - The value of the floating payments is $1 - 0.877 = 0.123$.
> > - The value of $1$ a year is $0.960 + 0.919 + 0.877 = 2.756$.
> > - The swap rate is $0.123/2.756 = 4.46\%$.
> > - It is an average of the three one-year [[Forward Rate|forward rates]], $4.17\%$, $4.46\%$ and $4.79\%$, weighted by the zero-coupon bond prices.

## Value during the swap

A swap is worth zero at the start, and its value moves as rates change. Just after a payment date, the value to the fixed payer is

> $$L\Big[1 - P(0, T_n) - s_K\sum_{i}\tau\,P(0, T_i)\Big]$$

where the bond prices are the new ones and the sum runs over the payments that are left.

> [!example]- What is the swap worth to the fixed payer after one year? {Example}
> The three-year swap above was entered at $4.46\%$ on $\$100$ million. After the first payment, one-year and two-year zero-coupon bonds cost $0.950$ and $0.899$.
>
> > [!answer]-
> > - The floating payments are worth $1 - 0.899 = 0.101$.
> > - The fixed payments are worth $0.0446(0.950 + 0.899) = 0.0825$.
> > - The value is $100(0.101 - 0.0825) = \$1.85$ million to the fixed payer.
> > - Rates have risen, since the two-year swap rate is now $0.101/1.849 = 5.46\%$.

## Two views of a swap

- **Two bonds.** The fixed payer holds a floating-rate bond and owes a fixed-rate bond.
- **A strip of forwards.** Each payment is a [[Forward Contract#Forward rate agreement|forward rate agreement]] at the same fixed rate. The separate agreements usually aren't worth zero, but together they are.

## Why two borrowers swap

Two firms can both gain if the gap between their borrowing costs isn't the same in the fixed and floating markets. The total gain a year is the difference between the two gaps.

> [!example]- What does each borrower pay after the swap, and how much does it save? {Example}
> A wants a floating-rate loan and B wants a fixed-rate loan. Each borrows where it has the advantage. Then A pays B the floating rate and B pays A $4.3\%$ fixed.
>
> | | Fixed | Floating |
> | --- | ---: | ---: |
> | A | 4.2% | Floating + 0.3% |
> | B | 5.6% | Floating + 0.9% |
>
> > [!answer]-
> > - The gaps are $1.4\%$ fixed and $0.6\%$ floating, so $0.8\%$ a year can be shared.
> > - A borrows fixed. It pays $4.2\% - 4.3\% + \text{floating} = \text{floating} - 0.1\%$, and saves $0.4\%$.
> > - B borrows floating. It pays $(\text{floating} + 0.9\%) - \text{floating} + 4.3\% = 5.2\%$, and saves $0.4\%$.
> > - Each now depends on the other to keep paying. If B's credit falls, its own floating spread can also rise when it refinances, so its cost isn't truly fixed.

## Other swaps

| Swap | One side pays | The other side pays |
| --- | --- | --- |
| Currency | Interest and principal in one currency | Interest and principal in another |
| Credit default | A regular premium | The loss if a borrower defaults |
| Equity | The return on a share or index | An interest rate |
| Commodity | A fixed price | The spot price on each date |

See [[Currency Derivative#Currency swap|currency swap]] and [[Credit Derivative|credit derivative]] for the first two. A [[Swaption|swaption]] is an option to enter a swap.

> [!trap] Zero at the start isn't zero risk
> A swap costs nothing to enter, but it can become a large asset or debt. If the other party defaults, an interest rate swap can lose the value it has gained, but not the notional.
