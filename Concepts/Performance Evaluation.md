---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c64d302b1ba8e1778b1172198b9038910ad085174baa71efad98018a16def584
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Performance Evaluation.md
---

**Performance Evaluation** is the comparison of what a firm, unit or manager achieved with a goal or benchmark, so that results can be explained, rewarded or corrected. The measures chosen also shape behaviour, because people work towards what they are judged on.

## Kinds of measure

A set of measures should cover more than profit:

| Kind | What it shows | Examples |
| --- | --- | --- |
| Financial, absolute | The size of the result | Net income, revenue |
| Financial, relative | The result for the resources used | Return on equity, return on investment |
| Financial, survival | Whether the firm can meet its obligations | Leverage and liquidity ratios |
| Internal | Operations that managers control and that drive the financial results | Turnaround time, error rate, unit cost |
| External | How customers see the firm | Satisfaction, retention, market position |

They also differ in timing. A **leading** measure moves before the financial results do, such as website visits for a direct seller. A **lagging** measure records what has happened, such as last quarter's revenue. An **efficiency** measure describes how well a process runs, and an **effectiveness** measure describes the quality of what it delivers.

A **balanced scorecard** sets these measures beside each other. For each objective it names a measure, a target, an initiative and the person accountable.

> [!example]- Which measures fit an insurer whose strategy is the fastest claims service in its market? {Example}
> - Days to settle a claim is an internal measure, tied directly to the strategy and controllable by the claims team.
> - Claimant satisfaction is an external measure, which shows whether customers notice.
> - The reopened claim rate is an effectiveness measure, which guards against settling fast but badly.
> - Net income alone would show the effect late, mixed with pricing and investment results.

> [!idea] The idea
> Choose measures from the strategy first. A measure that improves while the strategy fails is the wrong one.

## Return on equity by driver

Return on equity can be split into five ratios, which shows where a change came from:

> $$\text{ROE} = \frac{\text{NI}}{\text{EBT}} \times \frac{\text{EBT}}{\text{EBIT}} \times \frac{\text{EBIT}}{\text{Revenue}} \times \frac{\text{Revenue}}{\text{Assets}} \times \frac{\text{Assets}}{\text{Equity}}$$

- $\text{NI}$ is net income, $\text{EBT}$ earnings before tax and $\text{EBIT}$ earnings before interest and tax.

The factors are the tax burden, the interest burden, the EBIT margin, the asset turnover and the leverage. Higher leverage raises the ratio without any improvement in operations.

> [!example]- What is this firm's return on equity, and what drives it? {Example}
> The tax burden is $0.80$, the interest burden $0.90$, the EBIT margin $10\%$, the asset turnover $1.5$ and the leverage $2.0$.
>
> > [!answer]-
> > - $\text{ROE} = 0.80 \times 0.90 \times 0.10 \times 1.5 \times 2.0 = 21.6\%$.
> > - With leverage of $1.0$ and the other factors unchanged it would be $10.8\%$, so half of the return comes from financing.

## Economic value added

Accounting profit ignores the cost of the equity a unit uses. Economic value added charges for all of its capital:

> $$\text{EVA} = (\text{ROIC} - \text{WACC}) \times \text{Average invested capital}$$

- $\text{ROIC}$ is the return on invested capital.
- $\text{WACC}$ is the weighted average [[Cost of Capital|cost of capital]].

A unit adds value only when its return exceeds that cost. For a young firm, large early costs can be spread over the years they benefit, so the measure isn't dominated by the start-up loss. [[Risk-Adjusted Performance]] applies the same idea to capital held for risk.

> [!example]- Should this division be judged on its return or on its economic value added? {Example}
> A division earns $20\%$ on $\$200$ million of capital. The cost of capital is $10\%$. It can add a project that earns $14\%$ on $\$500$ million.
>
> > [!answer]-
> > - Before the project, EVA is $(0.20 - 0.10)(200) = \$20$ million.
> > - The project adds $(0.14 - 0.10)(500) = \$20$ million, so it creates value.
> > - The division's return falls to $(40 + 70)/700 = 15.7\%$.
> > - A manager paid on the return would turn the project down. A manager paid on EVA would accept it.

## Standard cost variances

A budget sets a standard price and quantity for each input. The gap between actual and standard cost is split into the part due to price and the part due to quantity:

> $$\text{Price variance} = (\text{AP} - \text{SP}) \times \text{AQ}$$

> $$\text{Quantity variance} = (\text{AQ} - \text{SQ}) \times \text{SP}$$

- $\text{AP}$ and $\text{SP}$ are the actual and standard price of the input.
- $\text{AQ}$ is the actual quantity used and $\text{SQ}$ the standard quantity for the output produced.

A positive variance is unfavourable. For labour, the two are called the wage and efficiency variances.

> [!example]- What do the labour variances say about this department? {Example}
> The output should have taken 2,000 hours at $\$30$. It took 2,200 hours at $\$29$.
>
> > [!answer]-
> > - The wage variance is $(29 - 30)(2{,}200) = -\$2{,}200$, favourable.
> > - The efficiency variance is $(2{,}200 - 2{,}000)(30) = \$6{,}000$, unfavourable.
> > - Together they are $\$3{,}800$ over standard.
> > - Cheaper, less experienced staff may explain both, so the saving on wages shouldn't be praised on its own.

> [!trap] Rewarding each favourable variance on its own
> A low material price can come from poor quality that wastes material later. Read the variances together before judging the manager.

## Incentives and controllability

Shareholders delegate decisions to managers whose interests differ from theirs, which is the **agency problem**. Pay linked to performance brings the interests closer, but only as well as the measure reflects value. A measure used for pay should be:

1. Largely within the manager's control.
2. Tied to the strategy and to the firm's value.
3. Compared with a target that suits the unit.

| Incentive | Behaviour it can cause |
| --- | --- |
| Bonus on profit under absorption costing | Producing more than can be sold, because overhead stays in inventory |
| Bonus for the unit with the highest profit percentage | Competition to work in units that need little capital |
| Bonus on sales | Growth at poor prices, or sales pulled forward |
| Bonus on this year's earnings | Accounting choices that lower [[Earnings Quality\|earnings quality]] |

Setting each unit its own target, and rewarding the amount by which it beats that target, avoids favouring units with an easier starting point. The bonus itself is a cost of the unit and belongs in its result.

Overhead charged to a unit also changes its measured performance without any change in what it did. [[Cost Allocation]] covers that effect, and [[Managerial Accounting]] covers which kind of centre a unit should be.

## Evaluating a plan as well as a unit

Corporate performance management is the set of methods, metrics, processes and systems a firm uses to monitor and manage its performance. For a plan it asks for:

- a measure, a frequency and a level of detail for each goal
- a named person responsible for each goal
- leading indicators that match the threats to the plan
- links to the rest of the firm's reporting, so the plan isn't monitored in isolation
- a way to track the culture and behaviour the plan needs

> [!example]- What is missing from this plan for a new branch? {Example}
> The plan is to "serve 10,000 customers and maintain service quality", measured by customer count, monthly.
>
> > [!answer]-
> > - Service quality has no measure.
> > - No one is named as responsible for either goal.
> > - Customer count is a lagging measure. Enquiries or quotes would give earlier warning.
