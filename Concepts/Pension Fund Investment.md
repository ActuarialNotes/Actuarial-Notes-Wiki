---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7e097e8aaf7716964b4a5f9b0df8b10ef6005837745f46be614cce0ae6a37c46
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Fund Investment.md
---

**Pension Fund Investment** is the investing of the assets a [[Pension Plan|pension plan]] holds to pay its benefits. In a [[Defined Benefit Plan|defined benefit plan]] the benefits do not depend on the return, so the [[Plan Sponsor|sponsor]] bears the investment risk. In a [[Defined Contribution Plan|defined contribution plan]] each member bears it. A plan's expected return is the weighted average

> $$E(R) = \sum_i w_i\,\mu_i$$

- $w_i$ is the share of the fund in asset class $i$.
- $\mu_i$ is that class's expected return for one year.

This is the arithmetic return. Over many years the fund compounds at a lower rate, the geometric return, which is approximately

> $$G \approx E(R) - \tfrac{1}{2}\sigma^2$$

- $\sigma$ is the standard deviation of the fund's yearly return.

> [!example]- What are this fund's arithmetic and geometric returns? {Example}
> | Class | Weight | Expected return | Standard deviation |
> | --- | ---: | ---: | ---: |
> | Bonds | 50% | 4% | 6% |
> | Equities | 50% | 8% | 17% |
>
> The correlation is $0.2$.
>
> > [!answer]-
> > - The arithmetic return is $0.5(4\%) + 0.5(8\%) = 6.0\%$.
> > - The variance is $0.25(0.06^2) + 0.25(0.17^2) + 2(0.25)(0.2)(0.06)(0.17) = 0.009145$.
> > - The geometric return is about $6.0\% - 0.009145/2 = 5.54\%$.

## The link to the valuations

The same change of assets moves each valuation differently, because each one picks its discount rate in its own way.

| Valuation | Discount rate | Effect of moving from equities to bonds |
| --- | --- | --- |
| Funding, on the expected return | The fund's expected return | The rate falls, so the liability and the contributions rise |
| Accounting, ASC 715 | High-quality corporate bonds | The obligation does not change, and the cost rises as the expected return falls |
| Accounting, IAS 19 | High-quality corporate bonds | Neither the obligation nor the net interest changes |
| Settlement or termination | Annuity prices | The liability does not change |

[[Financial Economics|Financial economists]] object to the first row. They value the benefits by how markets price similar cash flows, whatever the plan holds.

> [!example]- What happens to this plan's numbers if it moves all its equities into bonds? {Example}
> A plan holds $60\%$ equities, expected to earn $7.5\%$, and $40\%$ bonds, expected to earn $4.0\%$. Its assets are $\$85$ million. Its funding liability is $\$100$ million at the expected return, with a duration of 13.
>
> > [!answer]-
> > - The expected return falls from $0.6(7.5\%) + 0.4(4.0\%) = 6.1\%$ to $4.0\%$.
> > - The funding liability rises by about $13 \times 2.1\% = 27.3\%$, to $\$127.3$ million.
> > - The funded ratio falls from $85\%$ to $85/127.3 = 66.8\%$, though not one benefit has changed.
> > - Under ASC 715 the expected return on assets falls from $\$5.19$ million to $\$3.40$ million, so the yearly cost rises by $\$1.79$ million.
> > - The accounting obligation stays the same.

## Setting the expected return

For ASC 715, the assumption should reflect:

- The current and target asset mix.
- Fees and expenses paid from the fund.
- The timing of contributions and benefit payments.
- Past performance, market forecasts and inflation.

A plan that is phasing in a new mix has three choices. It can blend the old and new returns into one rate, use the old return first and the new one later, or use the new mix's return from the start.

## How much to hold in equities

Bonds behave most like the benefits, so they reduce the risk of a deficit. Equities have a higher expected return and wider swings. The balance depends on the plan:

- **Plan maturity.** An open plan with young members has a long horizon and little need for cash. A mature or frozen plan has less time to recover from losses.
- **Funded status.** A deficit is a reason to seek growth, and also a reason to fear a further loss. Once a frozen plan is near full funding, a surplus is hard for the sponsor to use, so more gains are worth less than losses cost.
- **Noise in the liability.** Pay growth, indexing and members' choices make the benefits unlike any bond. The more of this noise, the less a bond portfolio can hedge, and the smaller the extra risk from some equities.
- **The sponsor's own risk.** Assets tied to the sponsor's business fall just when it can least afford contributions.

Private equity, real estate and infrastructure can add return and diversify. They are hard to sell, so a plan that pays large benefits or lump sums should hold little of them. An [[Alternative Investment|alternative investment]] also costs more to manage.

## Risks in the bond portfolio

A fund held only in bonds can still see its deficit grow. The main risks are:

| Risk | What goes wrong |
| --- | --- |
| Interest rate | Assets and liabilities move by different amounts because their durations differ |
| Yield curve | Short and long rates move by different amounts |
| Credit and spread | A bond is downgraded or defaults, or spreads change |
| Inflation | Fixed coupons do not keep up with indexed or final-pay benefits |
| Reinvestment | Coupons are invested at lower rates |
| Liquidity | Bonds must be sold at a poor price to pay benefits |

[[Asset-Liability Management|Asset-liability management]] is how a plan measures and limits these.

## Governance

Five elements of a plan's governance add value to its investing:

1. A clear mission, so everyone works to the same goal.
2. Investment beliefs that say which risks should earn a return.
3. A risk budget set by the funded status and the sponsor's strength.
4. A stated time horizon, which settles conflicts between long-term growth and short-term rules.
5. Controls on agency issues, where a manager's interests differ from the plan's.

These belong in the [[Investment Policy Statement|investment policy statement]]. A manager should be chosen on more than one year's return, and each asset class should be reviewed on its own.

## Plans where members bear the risk

A target date fund gives a defined contribution member one fund that moves from equities toward bonds as retirement nears. In a [[Target Benefit Plan|target benefit plan]] a loss leads to lower benefits. A higher equity share has more effect on the size of those adjustments than on how often they come.

> [!trap] Expecting bonds alone to make contributions low and stable
> Moving to bonds steadies the funded status. It also lowers the expected return, so a plan with a deficit loses a way to close it. If the discount rate follows the expected return, the reported deficit grows on the day of the change.
