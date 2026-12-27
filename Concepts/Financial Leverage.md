---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:f8034a4788a2a66353a115119a57eb569c7be64f300cc9033e666981c5c6382e
  sources:
    - "CalPERS, Total Fund Investment Policy, section VI, sha256:bd84fb82b54291f471ce5d355e1e797b28c53dd43fb2c77cb45f8dddc51b3e14 — https://www.calpers.ca.gov/documents/total-fund-investment-policy/download"
    - "Derivatives Sound Practices for Federally Regulated Private Pension Plans - Office of the Superintendent of Financial Institutions, market risk and leverage, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans"
    - "Asness, Frazzini and Pedersen, Leverage Aversion and Risk Parity, introduction, sha256:72c3ee8bcc392db5a324af7b49a0be1446161f6f796d5c67cae7061d13277c2e — https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Leverage.md
---

**Financial Leverage** is the use of borrowed money or [[Derivative Instrument|derivatives]] to hold investments worth more than the investor's own capital. It multiplies both gains and losses. With borrowing, the return on the investor's capital is

> $$R_E = R_A + (L - 1)(R_A - r_B)$$

- $R_A$ is the return on the assets.
- $r_B$ is the cost of borrowing.
- $L$ is the leverage ratio, the assets divided by the investor's capital.

Leverage adds to the return only when the assets earn more than the borrowing costs. When the cost of borrowing is fixed, the standard deviation of $R_E$ is $L$ times that of $R_A$.

> [!example]- What does a fund earn if it borrows $\$25$ million against $\$100$ million of its own capital? {Example}
> The borrowing costs $4\%$, and the $\$125$ million is invested in assets with a volatility of $8\%$. Find the return if the assets earn $7\%$, and if they lose $6\%$.
>
> > [!answer]-
> > - The leverage ratio is $125/100 = 1.25$.
> > - If the assets earn $7\%$, the return is $7\% + 0.25(7\% - 4\%) = 7.75\%$.
> > - If they lose $6\%$, it is $-6\% + 0.25(-6\% - 4\%) = -8.5\%$.
> > - The volatility rises from $8\%$ to $1.25(8\%) = 10\%$.

## Where the leverage comes from

| Source | How it works |
| :--- | :--- |
| Borrowing | The fund issues debt, draws on a credit line, or sells bonds under an agreement to buy them back (a repo) |
| Derivatives | [[Futures Contract\|Futures]] and [[Swap\|swaps]] give exposure to the full value of an asset for a small deposit |
| Embedded | A fund the investor holds borrows, or a company it owns has debt of its own |

A measure that counts only borrowing misses the other two. CalPERS, a U.S. public pension fund, [measures its leverage](https://www.calpers.ca.gov/documents/total-fund-investment-policy/download) as gross notional exposure less cash equivalents, divided by net asset value. The effect of a company's own debt on its shareholders is on [[Capital Structure#Leverage and return on equity|Capital Structure]].

## Why use it in an asset allocation

- **Hedging liabilities.** A pension plan can hold its return-seeking assets and still match the duration of its liabilities, by adding long bonds with borrowed money or an interest rate swap overlay.
- **More diversification.** A plan that needs a higher return can lever a balanced mix, where the alternative is to concentrate in equities. [**Risk parity**](https://pages.stern.nyu.edu/~lpederse/papers/LeverageAversionRP.pdf) does this. It gives each class a similar share of the risk, which puts most of the money in bonds, and then uses leverage to raise the expected return.
- **Rebalancing and liquidity.** Borrowing can meet a cash need without selling assets at a bad time.

In theory, [[Mean-Variance Optimization#The tangency portfolio|every investor should hold the tangency portfolio]] and use cash or borrowing to set the risk. Many can't or won't borrow, and buy riskier assets to reach their target return. Asness, Frazzini and Pedersen argue that this demand lowers the return on risky assets for the risk taken, and rewards those who are willing to lever safer ones.

> [!example]- Which way of reaching a $6\%$ return takes less risk? {Example}
> A fund's balanced mix has an expected return of $5.5\%$ and a volatility of $7\%$. It can borrow at $4\%$. The alternative is an unlevered portfolio tilted to equities, with an expected return of $6\%$ and a volatility of $11\%$.
>
> > [!answer]-
> > - Levering the balanced mix needs $5.5\% + (L-1)(1.5\%) = 6\%$, so $L = 1.33$.
> > - Its volatility is $1.33(7\%) = 9.3\%$, below the $11\%$ of the equity tilt.
> > - The levered mix wins on volatility. The fund must still be able to renew the borrowing and meet margin calls in a bad market, risks that volatility doesn't show.

## Risks and limits

- **Larger losses.** Losses can exceed the money put into a position.
- **Funding risk.** Lenders may refuse to renew a loan, or ask for more collateral, just as the assets fall. The investor may then have to sell at low prices.
- **Cost.** Short-term borrowing rates can rise above the return on the assets.
- **Counterparty risk.** The other side of a swap or repo may fail.

OSFI's [guide to derivatives for pension plans](https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans) asks administrators to set limits on leverage that reflect the plan's total exposure from all its levered strategies. The [[Investment Policy Statement|investment policy]] should say:

1. What leverage is for, and which forms are allowed.
2. How it is measured, and the limit for the whole fund.
3. What cash and collateral must be kept for margin calls under stress.
4. What happens if a market fall pushes the fund over its limit.

> [!trap] Treating a bond overlay as extra risk for a pension plan
> An overlay raises leverage and the volatility of the assets. If the plan's liabilities are longer than its bonds, it lowers the volatility of the surplus, which is the risk the plan cares about.
