---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:88585b5060a10d29a0d525f8a9e3492af4ed0e6c17f57bfa183a73e1aac78687
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cost Allocation.md
---

**Cost Allocation** is the assignment of shared costs, such as head office, systems or claims administration, to the products, units or periods that use them. The costs directly caused by a product are traced to it and need no allocation. An allocation doesn't change what the firm spends in total, but it changes the profit each unit reports and so the decisions its managers make.

## Why firms allocate costs

1. **External reporting and taxes.** Accounting standards and tax rules require some overhead to be included in the cost of a product.
2. **Cost-based reimbursement.** A contract or regulator that pays cost plus a margin needs a full cost.
3. **Decision making and control.** Allocated costs feed budgets, pricing and [[Performance Evaluation|performance evaluation]].

An insurer has particular pressure to allocate in detail, because regulators ask for fully allocated expenses and its products share distribution, administration and capital.

## Overhead rates

Overhead is usually charged at a rate per unit of an **allocation base**, such as labour hours, premium or policies. With fixed and variable overhead the rate is

> $$\text{Overhead rate} = \frac{\text{Budgeted fixed overhead}}{\text{Volume of the base}} + \text{Variable overhead per unit}$$

The volume can be next year's **expected** volume or a long-run average, the **normal** volume. The expected volume raises the rate in a slow year, just when demand is weak. The normal volume keeps the rate steady but leaves a difference between cost and charge in most years.

> [!example]- What are the rates on expected and normal volume in a slow year? {Example}
> Fixed overhead is $\$600{,}000$ and variable overhead is $\$5$ per labour hour. Normal volume is 24,000 hours. Next year's expected volume is 16,000 hours.
>
> > [!answer]-
> > - On normal volume the rate is $600{,}000/24{,}000 + 5 = \$30.00$ per hour.
> > - On expected volume it is $600{,}000/16{,}000 + 5 = \$42.50$ per hour.
> > - A manager who prices from the expected rate would raise prices in the slump and could lose more volume.

## Over- and under-absorbed overhead

The overhead charged is the rate times the actual volume. When it differs from the overhead incurred, the difference is

> $$\text{Under-absorbed overhead} = \text{Overhead incurred} - \text{Rate} \times \text{Actual volume}$$

A negative result is over-absorbed. It can be written off to the cost of goods sold, spread over work in progress, finished goods and the cost of goods sold, or removed by recalculating the rate.

> [!example]- How much overhead is under-absorbed? {Example}
> The rate is $\$30$ per hour, actual volume is 18,000 hours and actual overhead is $\$600{,}000$.
>
> - The overhead charged is $30 \times 18{,}000 = \$540{,}000$.
> - The under-absorbed overhead is $600{,}000 - 540{,}000 = \$60{,}000$.

## Insulating and non-insulating methods

An **insulating** method charges a unit an amount that doesn't depend on how other units perform. An equal split is one example. A **non-insulating** method charges by a base such as sales, policy count or face amount, so one unit's result moves the charge to the others.

| | Insulating | Non-insulating |
| --- | --- | --- |
| Measured performance | Reflects the unit's own results | Distorted by other units' results |
| Risk | Each unit bears its own | Shared, since a bad year lowers the unit's charge |
| New or growing lines | Bear their full share at once | Charged little while small, so supported by the others |

> [!example]- How does one line's poor year change the others' profit when overhead follows sales? {Example}
> Three lines share $\$900{,}000$ of fixed overhead in proportion to sales. Sales are $\$50$, $\$30$ and $\$20$ million. Next year the first line's sales halve to $\$25$ million and nothing else changes.
>
> > [!answer]-
> > - The charges are $\$450{,}000$, $\$270{,}000$ and $\$180{,}000$ in the first year.
> > - Total sales fall to $\$75$ million, so the charges become $\$300{,}000$, $\$360{,}000$ and $\$240{,}000$.
> > - The second line reports $\$90{,}000$ less profit and the third $\$60{,}000$ less, though neither did anything differently.
> > - The first line's charge falls by $\$150{,}000$, which hides part of its poor year.

> [!trap] Reading a change in the allocation as a change in profit
> A new base moves profit between units and leaves the firm's total the same on the day it is adopted. The total changes later, if managers act on the new charges.

## Activity-based costing

A single base charges every kind of overhead in the same way. **Activity-based costing** uses a separate driver for each activity, in three stages:

1. Identify the main groups of activities.
2. Find the cost of the resources each group uses.
3. Attribute the cost of each group to products or units, using its own driver.

> [!example]- How does activity-based costing change the charge to Life and P&C? {Example}
> Overhead is $\$400{,}000$: $\$240{,}000$ for customer calls and $\$160{,}000$ for system changes. Life used 8,000 labour hours, 9,000 calls and 15 system changes. P&C used 12,000 labour hours, 3,000 calls and 25 system changes.
>
> > [!answer]-
> > - On labour hours, Life is charged $400{,}000 \times 8/20 = \$160{,}000$ and P&C $\$240{,}000$.
> > - By activity, Life is charged $240{,}000 \times 9/12 + 160{,}000 \times 15/40 = \$240{,}000$.
> > - P&C is charged $240{,}000 \times 3/12 + 160{,}000 \times 25/40 = \$160{,}000$.
> > - Labour hours made Life look $\$80{,}000$ more profitable, because they missed how many calls it generates.

The method links overhead to what causes it and shows managers where to cut. It needs much more data, and it is costly to set up and run.

**Value chain analysis** is a complement. It looks at the drivers of cost across the whole chain, from suppliers to customers, including structural choices such as scale and technology.

## How allocations distort decisions

- **Overproduction.** Absorption costing puts fixed overhead into the cost of each unit made. Producing more spreads it wider and leaves part of it in inventory, so reported profit rises although nothing more was sold.
- **Pricing from allocated costs.** The split of a joint or fixed cost is a choice, so a price built on it can turn away business that would add to profit.
- **Dropping a product.** Its allocated overhead doesn't disappear with it. The remaining products then carry more and can look unprofitable in turn.
- **Gaming the base.** Managers use less of whatever is charged. If overhead follows policy count, they are pushed to sell fewer, larger policies.

A unit's managers can only answer for what they control. A report that shows profit before allocated costs beside profit after them keeps the two apart. [[Managerial Accounting]] covers the case where an allocation is used on purpose, as a charge on a shared resource.

## Choosing a method

1. State what the allocation is for, since one method rarely suits both reporting and control.
2. Prefer a base that causes the cost.
3. Check what the base encourages managers to do more or less of.
4. Keep it simple enough for the people charged to understand and check.
