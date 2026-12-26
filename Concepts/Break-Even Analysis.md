---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:e0e529c1360ca02cd159708e39d057072761d4244f53c0d713cddeca33e2bd76
  sources:
    - "SBA, Break-even point, https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point"
    - "Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Break-Even Analysis.md
---

A **Break-Even Analysis** is a calculation of the level of sales, or of another uncertain input, at which a project neither gains nor loses. For a single product, the number of units that covers all costs is

> $$Q = \frac{F}{p - v}$$

- $F$ is the fixed cost for the period.
- $p$ is the price of one unit.
- $v$ is the variable cost of one unit.

The difference $p - v$ is the **contribution** of each unit to fixed costs.

> [!example]- How many units must be sold at $\$400$, with a variable cost of $\$250$ each, to cover fixed costs of $\$1.2$ million? {Example}
> - Each unit contributes $400 - 250 = \$150$.
> - The break-even point is $1{,}200{,}000/150 = 8{,}000$ units, or $\$3.2$ million of sales.

## Margin of safety

The **margin of safety** is how far sales can fall short of the forecast before the project loses money. It is

> $$\text{Margin of safety} = \frac{Q_f - Q}{Q_f}$$

- $Q_f$ is the forecast number of units.

> [!example]- How safe is a forecast of 10,000 units in the example above? {Example}
> - The margin is $(10{,}000 - 8{,}000)/10{,}000 = 20\%$.
> - Sales can fall 20% short before there is a loss.

## Present value break-even

A project that covers its accounting costs may still not earn the return investors need. The better test is the level of sales at which its [[Net Present Value|net present value]] is zero. For equal yearly sales it is

> $$Q = \frac{C/a_{\overline{n}|k} + F}{p - v}$$

- $C$ is the initial cost.
- $a_{\overline{n}|k}$ is the present value of 1 a year for the project's $n$ years at the cost of capital $k$.
- $F$ is the yearly fixed cost paid in cash, without depreciation.

> [!example]- How many units a year does a $\$2$ million machine need to break even in accounting and in present value? {Example}
> The machine lasts five years. Each unit contributes $\$150$, and the fixed cash cost is $\$300{,}000$ a year. The cost of capital is $8\%$. Ignore tax.
>
> > [!answer]-
> > - For accounting, depreciation is $2{,}000{,}000/5 = \$400{,}000$ a year. The break-even point is $(300{,}000 + 400{,}000)/150 = 4{,}667$ units.
> > - For present value, $a_{\overline{5}|8\%} = 3.9927$, and the machine costs $2{,}000{,}000/3.9927 = \$500{,}913$ a year.
> > - The break-even point is $(300{,}000 + 500{,}913)/150 = 5{,}340$ units.
> > - Sales of $5{,}000$ units a year would show a profit and still destroy value.

## Comparison with other methods

| Method | Question it answers |
| :--- | :--- |
| Break-even analysis | How bad can one input get before the project stops being worthwhile? |
| [[Sensitivity Analysis]] | How much does the result change when one input changes by a set amount? |
| [[Scenario Analysis]] | What is the result when several inputs change together in one story? |
| [[Simulation Modeling\|Monte Carlo simulation]] | What is the whole distribution of results? |

Break-even analysis is quick, and it points to the input that matters most. It says nothing about how likely the break-even level is, and it changes one input at a time. It also assumes that the price and the cost per unit stay the same at every volume.

> [!trap] Counting depreciation in a cash test
> Depreciation spreads out a cost that has already been paid. It belongs in the accounting break-even. In the present value break-even the machine is charged through $C/a_{\overline{n}|k}$, and adding depreciation would count it twice.
