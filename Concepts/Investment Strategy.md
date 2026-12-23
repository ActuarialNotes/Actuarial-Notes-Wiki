---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ea8baa938c478377bd6a9fc732d74fc826df18bdb7540d9b51b74204b88c369a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Strategy.md
---

An **Investment Strategy** is an investor's plan for choosing its mix of assets and for changing that mix over time, given its objective, its liabilities and its limits. The objectives, needs and constraints it must respect are in the [[Investment Policy Statement|investment policy statement]], and its result is the [[Asset Allocation|asset allocation]]. For an institution that owes benefits, the first question is how closely the assets should move with the liabilities. The interest rate hedge ratio measures this. When only the bonds react to rates, it is

> $$h = \frac{w_B\,D_B}{D_L} \times \frac{A}{L}$$

- $w_B$ is the share of the assets in bonds, and $D_B$ is their duration.
- $D_L$ is the duration of the liabilities.
- $A/L$ is the funded ratio.

A hedge ratio of $18\%$ means that when a rate move adds $\$100$ to the liabilities, the assets gain $\$18$.

> [!example]- What is this plan's hedge ratio, and what does a 0.5% fall in rates do to its funded ratio? {Example}
> A pension plan has assets of $\$80$ million and liabilities of $\$100$ million with a duration of 14. It holds $60\%$ equities and $40\%$ bonds with a duration of 8. Equities do not move.
>
> > [!answer]-
> > - The hedge ratio is $\frac{0.40 \times 8}{14} \times 0.80 = 18.3\%$.
> > - The bonds rise from $\$32$ million to $32(1 + 8 \times 0.005) = \$33.28$ million, so the assets are $\$81.28$ million.
> > - The liabilities rise to $100(1 + 14 \times 0.005) = \$107$ million.
> > - The funded ratio falls from $80\%$ to $81.28/107 = 76.0\%$.
> > - Longer bonds would raise the hedge ratio without selling any equities. A derivative overlay would too.

## What shapes the strategy

| Factor | Effect |
| --- | --- |
| Cash needs | Large payments call for liquid assets. A plan with no retirees can hold assets that are hard to sell |
| Lump sum option | Cash leaves sooner and less predictably, and the liability's duration is shorter |
| Benefits tied to pay or inflation | Fixed bonds do not match them, so inflation-linked bonds or growth assets have a role |
| Open plan | A long horizon can support more equities |
| Closed or frozen plan | A shorter horizon and a smaller use for surplus favour a gradual move to bonds |
| Interest rates | When rates fall, a poorly hedged deficit grows. When they rise, long bonds lag other assets |
| Economy and the sponsor | A weak economy can cut asset values and the sponsor's cash together |
| Funded status and objective | A deficit needs contributions or growth. A surplus can be protected |

An objective should come before a forecast. A sponsor that buys long bonds because it expects rates to fall is making a bet, unless it wants the hedge anyway.

## The main strategies

| Strategy | How it works | Main strength | Main weakness |
| --- | --- | --- | --- |
| Static mix | Fixed weights, such as $70\%$ equities | Lowest average cost if equities do well | Large swings, and gains are never locked in |
| Liability-driven investing | Bonds or swaps chosen to match the liability's duration | Steady funded status | Gives up growth, and lags when rates rise |
| [[Cash Flow Matching\|Cash flow matching]] | Bonds that pay when the benefits fall due | Little reinvestment risk | Long bonds are scarce, and pay growth cannot be matched |
| Glide path | Moves from growth assets to hedging assets as set triggers are met | Locks in gains by rule | Can stall if the triggers are never met |
| Annuity buy-in | An insurer's contract pays the benefits to the plan | Removes longevity risk too | Depends on the insurer, and is hard to undo |

[[Immunization|Immunization]] and a buy-in both guard against rate moves, leave the plan's administration with the sponsor and avoid a settlement charge. Only the buy-in covers longevity.

The case for investing only in bonds is that benefits are like debt. Shareholders may also gain from holding bonds in a tax-sheltered fund. Against it, the plan gives up growth, is less diversified and still cannot hedge future pay.

## Designing a glide path

1. **End state.** Decide what the plan is heading for. An open plan may aim to last, and a frozen one to be wound up.
2. **Triggers.** Use a measure that fits the end state, such as the funded status, interest rates, plan maturity or time.
3. **Distance between triggers.** Steps that are too small cause many trades. Steps that are too large miss gains.
4. **Monitoring.** Check often enough to act on a trigger, and trade soon after.
5. **Direction.** A one-way path never takes risk back on. A two-way path does when the funded status falls, which may catch a recovery but adds cost and slows progress.

A written path takes the decision out of the moment, so the sponsor does not wait for a better time that never comes.

> [!example]- What bond duration does this plan need to reach a 60% hedge ratio at its next trigger? {Example}
> The plan above moves to $64\%$ bonds when its funded ratio reaches $90\%$. Its liability duration is still 14.
>
> - The needed duration is $D_B = \frac{h\,D_L}{w_B\,(A/L)} = \frac{0.60 \times 14}{0.64 \times 0.90} = 14.6$ years.
> - The present bonds have a duration of 8, which would give a hedge ratio of only $\frac{0.64 \times 8}{14} \times 0.90 = 32.9\%$.
> - The new bonds must be much longer than the old ones. Selling equities is not enough by itself.

## Members who choose for themselves

A [[Defined Contribution Plan|defined contribution]] member needs a strategy too. Two simple rules are common:

- **The 1/n rule** splits money equally among the funds offered. It ignores the member's age and goals, and the result depends on the menu.
- **The 100-minus-age rule** puts that percentage in equities, so a 45-year-old holds $55\%$. It allows for time to retirement and nothing else.

A long horizon, higher income and a separate defined benefit pension all support a higher equity share.

> [!trap] Treating a 100% hedge ratio as no risk
> The funded status can still move. The curve may shift unevenly. The bonds may follow a different yield from the discount rate. A bond may default, and members may retire or live differently from what was assumed.
