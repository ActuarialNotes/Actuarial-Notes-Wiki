---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9b2303786f5f4e5e0139f294ce4f4b919568945f4a52fa2241161087d18b94d8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Asset-Liability Mismatch Risk.md
---

An **Asset-Liability Mismatch Risk** is the risk that an insurer's or pension plan's assets and liabilities change by different amounts when interest rates or markets move, because their cash flows differ in timing or amount. It is the risk that [[Asset-Liability Management|asset-liability management]] tries to control.

Its size for a change in [[Interest Rate Risk|interest rates]] is measured by the [[Duration|duration]] of equity, which is

> $$D_E = D_A + \frac{L}{E}\left(D_A - D_L\right)$$

- $A$ and $L$ are the values of the assets and the liabilities, and $E = A - L$ is the equity, or surplus.
- $D_A$ and $D_L$ are the durations of the assets and the liabilities.
- $L/E$ is the leverage ratio, which multiplies any gap between the two durations.

For a small change $\Delta i$ in the interest rate, the change in equity is approximately

> $$\Delta E \approx -E \times D_E \times \Delta i$$

> [!idea] The idea
> A small gap between the two durations becomes a large swing in equity, because equity is thin next to the liabilities it supports.

> [!example]- How much equity does this insurer lose if interest rates fall by 1%? {Example}
> A disability block has assets of $\$500$ million with a duration of 6 and liabilities of $\$460$ million with a duration of 9.
>
> > [!answer]-
> > - Equity is $500 - 460 = 40$ million, so leverage is $460/40 = 11.5$.
> > - $D_E = 6 + 11.5\,(6 - 9) = -28.5$.
> > - $\Delta E \approx -40 \times (-28.5) \times (-0.01) = -11.4$ million, which is 28.5% of equity.
> > - As a check, the assets gain $500 \times 6 \times 0.01 = 30$ million and the liabilities rise by $460 \times 9 \times 0.01 = 41.4$ million.

## What the mismatch puts at risk

Long-duration health liabilities, such as [[Long-Term Care Insurance|long-term care]], often have a longer duration than the bonds that back them. A fall in interest rates then threatens four things:

- Solvency suffers when liabilities rise by more than assets, and a large enough fall makes equity negative.
- The level of earnings falls when maturing assets are reinvested at yields below the rate built into the liabilities.
- Earnings become volatile where the accounting revalues assets and liabilities as rates change.
- Liquidity suffers when the proceeds of maturing assets do not cover the replacement assets or the benefits due.

A pension plan has the same exposure. Its obligation is valued at a bond yield, so a fall in that yield raises the obligation by more than the bonds the plan holds gain if the obligation's duration is longer.

## Setting an asset duration target

An insurer that sets a range for $D_E$ can solve for the asset duration that meets it, which is

> $$D_A = \frac{E\,D_E + L\,D_L}{A}$$

[[Convexity]] combines in the same way, with convexities in place of durations.

> [!example]- What asset duration keeps this block's equity duration between 0 and 5? {Example}
> The block has assets of $\$500$ million and liabilities of $\$460$ million with a duration of 9.
>
> > [!answer]-
> > - For $D_E = 0$, $D_A = (40 \times 0 + 460 \times 9)/500 = 8.28$.
> > - For $D_E = 5$, $D_A = (40 \times 5 + 460 \times 9)/500 = 8.68$.
> > - The range is narrow because equity is only 8% of assets.

## Ways to close the gap

Selling shorter bonds to buy longer ones is easier to carry out and to explain. It can give up yield, long assets can be scarce, and selling may realize losses.

Interest rate swaps, forwards and bond futures add duration without selling assets, in a liquid market with low transaction costs. They need little cash at the start, so losses can be large next to the amount invested. They also need dealer relationships and are harder to explain, and some add duration but little convexity.

An insurer with several blocks can also allocate its assets unevenly. Giving the long-duration block more assets lowers its leverage and brings its equity duration back into range, at the cost of higher leverage in the other blocks.

> [!trap] Subtracting the durations to find the change in equity
> The gap $D_A - D_L$ ignores the size of each side. In the first example a gap of $-3$ applied to the equity gives a loss of $\$1.2$ million, against the actual $\$11.4$ million.
