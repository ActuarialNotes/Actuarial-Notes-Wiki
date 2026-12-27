---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:22c63f01b814eb74b0cf40cdcab708bccd6931993d828d5bc11f882a579082f7
  sources:
    - "Damodaran, The Value of Control (NYU Stern), sha256:1be6ce181af12773ba0282510e7e482b6e37be40bdeebaa76b19ada0d72d6251 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/controlvalue.pdf"
    - "Damodaran, The Value of Synergy (NYU Stern), sha256:527c92430463e01be164cc052e987385c7bff361f3f3b1a278cc917f91c6cb83 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/synergy.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 4-6 (divestiture costs) and 53-55 (control and synergy) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 Model Solutions, November 2025, pp. 9-13, sha256:9d2fcea85d73fc588c17151893b1ed2d0563be9c192b51681d7d4709814a512a — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Value Creation.md
---

**Value Creation** is raising the worth of a business by investing capital at a [[Return on Capital|return]] higher than its [[Cost of Capital|cost]]. A business that earns less than its cost of capital destroys value, even if it reports a profit.

A business is worth more when any of these five inputs improves:

1. **Cash flows from existing assets.** Cut waste, pay less tax, or move assets to a better use.
2. **Growth.** Reinvest more, or reinvest at a higher return.
3. **The length of the high-growth period.** Build barriers to entry that keep rivals out for longer.
4. **The cost of capital.** Find a better mix of debt and equity, or make the business less risky.
5. **Assets outside operations.** Use idle cash, and holdings in other companies, better.

A change that alters none of these doesn't change the value. Moving debt off the balance sheet, for example, leaves the cash flows as they were.

## Growth and return

Growth has to be paid for with new capital. For a business growing at a steady rate, the value of each dollar of after-tax operating profit is

> $$\frac{V}{\text{NOPAT}} = \frac{1 - \dfrac{g}{\text{ROIC}}}{\text{WACC} - g}$$

- $V$ is the value of the operations.
- $\text{NOPAT}$ is next year's after-tax operating profit.
- $g$ is the growth rate, which must be less than the WACC.
- $\text{ROIC}$ is the return on new invested capital.
- $\text{WACC}$ is the weighted average cost of capital.

> [!example]- For which of three businesses does faster growth add value? {Example}
> Each business has a WACC of $9\%$. Their returns on new capital are $6\%$, $9\%$ and $15\%$. Each can grow at $2\%$ or at $5\%$.
>
> > [!answer]-
> > The value of each dollar of NOPAT is
> >
> > | ROIC | Growth of 2% | Growth of 5% |
> > | --- | ---: | ---: |
> > | 6% | 9.52 | 4.17 |
> > | 9% | 11.11 | 11.11 |
> > | 15% | 12.38 | 16.67 |
> >
> > - With a $15\%$ return, faster growth adds value.
> > - With a $9\%$ return, equal to the WACC, growth makes no difference.
> > - With a $6\%$ return, faster growth destroys value. This business should improve its return before it grows.

For a bank, compare the return on equity with the cost of equity. A [[Value Measure#Valuing the equity of a bank or insurer|market-to-book ratio]] below 1 means investors expect it to earn less than that cost.

## The value of control

The value of control is what a business would be worth under better management, less what it is worth as it is run now. A business that is already run as well as possible has a value of control of zero, so there is no standard percentage for a control premium.

When a change of management is possible but not certain, the market value reflects the chance of it:

> $$\text{Market value} = V_0 + p\,(V^* - V_0)$$

- $V_0$ is the value as it is run now, called the status quo value.
- $V^*$ is the value under the best management, called the optimal value.
- $p$ is the probability that management changes.

> [!example]- What chance of a change in management does the market see? {Example}
> A company is worth $\$400$ million as it is run now and $\$520$ million if it is run well. Its market value is $\$450$ million.
>
> > [!answer]-
> > - The value of control is $520 - 400 = \$120$ million.
> > - The market price includes $450 - 400 = \$50$ million of it.
> > - The probability is $50/120 = 42\%$.
> > - News that makes a change more likely would raise the price, even before anything changes.

## Synergy

[[Mergers and Acquisitions|Synergy]] is the extra value two firms have together that neither could reach alone. Operating synergies include economies of scale, pricing power and faster growth. Financial synergies include more debt capacity and lower tax. It is measured in three steps:

1. Value each firm on its own.
2. Add the two values. This is the combined firm with no synergy.
3. Value the combined firm with the synergy built in, and subtract.

Control and synergy are kept apart. Control comes from running the target better, and any good owner could do that. Synergy needs both firms.

> [!example]- What is the most the acquirer should pay, and how much does a delay cost? {Example}
> The target is worth $\$250$ million as run now and $\$280$ million if run well. The acquirer is worth $\$400$ million. Together, with the target run well, they are worth $\$720$ million. The cost of capital is $10\%$.
>
> > [!answer]-
> > - The value of control is $280 - 250 = \$30$ million.
> > - The synergy is $720 - 400 - 280 = \$40$ million.
> > - The most it should pay is $250 + 30 + 40 = \$320$ million. At that price, the target's owners take all of the gain.
> > - If all of the synergy arrives 3 years later, it is worth $40/1.10^3 = \$30$ million.
> > - The delay costs $\$10$ million, so the most it should pay falls to $\$310$ million.

An acquirer creates value only by paying less than this maximum. It normally shares the synergy, because it brings part of it.

## Divestiture

Selling a business creates value when the price, after the costs of the sale, exceeds the value of keeping it. The costs include separating shared systems, shared overheads that stay with the seller, called stranded costs, and lost synergies.

> [!example]- Should the group sell its travel insurance unit for $230 million? {Example}
> The unit is worth $\$180$ million to the group, including the business it brings to other units. Separating its systems costs $\$10$ million. Overheads worth $\$25$ million would stay with the group.
>
> > [!answer]-
> > - The sale brings in $230 - 10 - 25 = \$195$ million after its costs.
> > - Keeping the unit is worth $\$180$ million.
> > - The sale creates $\$15$ million, so the group should sell, even though the unit is profitable.

> [!trap] Counting profit or growth as value created
> A business can grow, report a profit and still destroy value. Compare its return on capital with the cost of that capital first.
