---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b15ff156dff5bb8bd7df6045068c2d5dcb001b38cdd955f419e069734bb7e6f2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Accounting.md
---

**Pension Accounting** is the set of rules an employer follows to report a [[Defined Benefit Plan|defined benefit plan's]] cost, obligation and assets in its own financial statements. The two main standards are IAS 19 under IFRS and ASC 715 under U.S. GAAP. The balance sheet shows the funded status, which is

> $$FS = A - PBO$$

- $A$ is the fair value of the plan's assets.
- $PBO$ is the projected benefit obligation, the present value of benefits earned to date using projected pay. IAS 19 calls it the defined benefit obligation (DBO).

The accumulated benefit obligation (ABO) is the same value on current pay. A plan with no future pay increases to project has a PBO equal to its ABO.

## Net periodic pension cost under ASC 715

The cost charged to income for the year is

> $$NPPC = SC + IC - EROA + Am_{GL} + Am_{PSC}$$

- $SC$ is the service cost, the value of the year's benefit accruals.
- $IC$ is the interest cost, the discount rate applied to the PBO and service cost, less interest on the year's benefit payments.
- $EROA$ is the expected return on assets, at a long-term assumed rate.
- $Am_{GL}$ is the amortization of net gains or losses. A loss adds to the cost.
- $Am_{PSC}$ is the amortization of prior service cost from a [[Plan Amendment|plan amendment]].

Gains and losses wait in accumulated other comprehensive income (AOCI). Under the corridor method, the yearly amortization of a net loss is

> $$Am_{GL} = \frac{\max\left(NL - 10\% \times \max(PBO, A),\ 0\right)}{n}$$

- $NL$ is the net loss in AOCI at the start of the year. A net gain is treated the same way with the sign reversed.
- $n$ is the average future working lifetime of the active members. When almost all members are inactive, their average life expectancy is used.

> [!example]- What is this plan's net periodic pension cost? {Example}
> | Start of year | |
> | --- | ---: |
> | PBO | $\$50$ million |
> | Assets | $\$40$ million |
> | Service cost | $\$1.2$ million |
> | Discount rate | 5% |
> | Expected return on assets | 6% |
> | Net loss in AOCI | $\$8$ million |
> | Prior service cost in AOCI | $\$1$ million |
> | Average future working lifetime | 10 years |
>
> Benefit payments of $\$2$ million and contributions of $\$1.5$ million are paid mid-year. The prior service cost has 10 years left. Use simple interest.
>
> > [!answer]-
> > - Interest cost is $(50 + 1.2)(5\%) - 2(2.5\%) = 2.510$.
> > - The expected return is $40(6\%) + (1.5 - 2)(3\%) = 2.385$.
> > - The corridor is $10\% \times 50 = 5$, so the loss amortization is $(8 - 5)/10 = 0.300$.
> > - The prior service cost amortization is $1/10 = 0.100$.
> > - The cost is $1.2 + 2.510 - 2.385 + 0.300 + 0.100 = \$1.725$ million.

## Defined benefit cost under IAS 19

IAS 19 uses one discount rate for both the obligation and the assets. The cost in profit or loss is

> $$DBC = SC + r\,(DBO - A) + \text{past service cost}$$

- $r$ is the discount rate, applied to the net obligation after adjusting for the timing of contributions and benefit payments.

The gap between actual results and these figures is a remeasurement. It goes to other comprehensive income (OCI) at once and never returns to profit or loss. There is no corridor and no amortization.

> [!example]- What would the same plan report in profit or loss under IAS 19? {Example}
> - Service cost with a year's interest is $1.2(1.05) = 1.2600$.
> - Interest on the obligation is $50(5\%) - 2(2.5\%) = 2.4500$.
> - Interest on the assets is $40(5\%) - 0.5(2.5\%) = 1.9875$.
> - Net interest is $2.4500 - 1.9875 = 0.4625$, so the cost is $\$1.7225$ million.
> - The total is close to the ASC 715 cost by chance. IAS 19 credits about $0.40$ less return on the assets, and leaves out $0.40$ of amortization.

## Where the two standards differ

| Item | ASC 715 | IAS 19 |
| --- | --- | --- |
| Return on assets | Expected rate, on fair value or a smoothed value | Discount rate, on fair value |
| Gains and losses | Income at once, or AOCI and then amortized | OCI at once, never recycled |
| Cost of an amendment | OCI, then amortized | Profit or loss at once |
| [[Plan Curtailment\|Curtailment]] | Fewer future service years, or accruals ended for many employees | A significant cut in the number of employees covered |
| Settlement gain or loss | A pro rata share of the net gain or loss in AOCI | Settlement price less the obligation settled |
| Routine lump sums | Settlements, which may be left out below service cost plus interest cost | Not settlements |
| Net asset on the balance sheet | No limit | Capped by the asset ceiling |

The **asset ceiling** limits a surplus to the present value of the refunds or lower contributions the employer can get from it.

An annuity buy-out settles the obligation under both standards. A buy-in does not, because the employer still owes the benefits. The contract is held as a plan asset, as [[Pension Risk Transfer|pension risk transfer]] describes.

## Rolling the balances forward

At year end the employer measures the obligation and the assets again. The difference from what was expected is the year's gain or loss. Under ASC 715 the closing balance is

> $$AOCI_1 = AOCI_0 - Am_{GL} - Am_{PSC} + \text{new losses}$$

- A balance above zero is a net loss still to be charged to income.

> [!example]- What are this plan's AOCI and funded status at year end? {Example}
> The plan above measures its PBO at $\$52$ million and its assets at $\$39$ million at year end. Benefits and contributions were as expected.
>
> - The expected PBO was $50 + 1.2 + 2.510 - 2 = 51.710$, so the obligation loss is $0.290$.
> - The expected assets were $40 + 2.385 + 1.5 - 2 = 41.885$, so the asset loss is $2.885$.
> - AOCI is $9 - 0.300 - 0.100 + 0.290 + 2.885 = \$11.775$ million.
> - The funded status is $39 - 52 = -\$13$ million, from $-\$10$ million.
> - The change of $-3$ is the contributions of $1.5$, less the cost of $1.725$, less the AOCI increase of $2.775$.

## Discount rate

Both standards base the rate on high-quality corporate bonds. It can come from a portfolio of matching bonds or from a yield curve. With a curve, the interest cost can be worked out in two ways:

- The traditional approach uses the single rate that gives the same PBO.
- The spot rate approach multiplies each payment's present value by its own [[Spot Rate|spot rate]].

The PBO is the same either way. When the curve slopes up, the spot rate approach gives a lower interest cost now and larger losses later.

> [!example]- How much lower is the interest cost under the spot rate approach? {Example}
> A plan will pay $\$1$ million at the end of each of the next three years. The spot rates are $3\%$, $4\%$ and $5\%$.
>
> - The present values are $0.97087$, $0.92456$ and $0.86384$, for a PBO of $\$2.75927$ million.
> - The single rate that gives this PBO is $4.302\%$, so the traditional interest cost is $\$118{,}700$.
> - The spot rate approach gives $3\%(0.97087) + 4\%(0.92456) + 5\%(0.86384) = 0.10930$, or $\$109{,}300$.

## Disclosures

IAS 19 asks for three kinds of disclosure:

1. The plan's characteristics and the risks it brings.
2. An explanation of the amounts in the financial statements.
3. How the plan may affect future cash flows, such as expected contributions, the maturity of the obligation and its sensitivity to the main assumptions.

## The holistic balance sheet

The net obligation hides how large the plan is and how its assets are invested. An analyst can add the plan's assets and its whole obligation to the employer's own. The debt-to-equity ratio is then

> $$\frac{D - (PBO - A) + PBO}{E}$$

- $D$ is the employer's reported liabilities, which already include the net obligation of an underfunded plan.
- $E$ is shareholders' equity.

> [!example]- How does the plan change this company's leverage? {Example}
> A company reports liabilities of $\$400$ million and equity of $\$200$ million. Its plan has a PBO of $\$200$ million and assets of $\$180$ million.
>
> - The reported ratio is $400/200 = 2.0$.
> - The holistic ratio is $(400 - 20 + 200)/200 = 2.9$.
> - The reported figures show only the $\$20$ million deficit, so they understate the leverage.

> [!trap] Mixing the two standards
> Under IAS 19 there is no expected return on assets and nothing to amortize. Under ASC 715 the cost of an amendment is spread, unless a curtailment brings it into income early. Check which standard the question names before starting.
