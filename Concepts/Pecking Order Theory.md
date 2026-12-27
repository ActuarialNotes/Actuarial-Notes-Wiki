---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:d8520421a8283304487eceabe847044dd5dc6dc39e19b3928a332006b954513a
  sources:
    - "Myers, Still Searching for Optimal Capital Structure (Boston Fed Conference 33), https://www.bostonfed.org/-/media/Documents/conference/33/conf33d.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pecking Order Theory.md
---

A **Pecking Order Theory** is an account of [[Capital Structure|capital structure]] in which a company raises money from the source that says least about its value first. The order is

> 1. **Internal funds**, which are profits kept in the business.
> 2. **Debt**, starting with the safest.
> 3. **Hybrid securities**, such as convertible bonds.
> 4. **New shares**, as a last resort.

A company with good projects moves down the list only when the source above runs out. It has no target level of debt, so its debt ratio records how much it has needed to raise.

> [!idea] The idea
> Managers know more than investors do. Investors take a share issue as a sign that managers think the shares are overpriced, so issuing shares lowers their price.

> [!example]- How does this company pay for $\$90$ million of projects under the pecking order? {Example}
> It keeps $\$50$ million of profit after a steady dividend, and it can borrow $\$30$ million more before its debt becomes risky.
>
> - It first uses the $\$50$ million of retained profit.
> - It then borrows $\$30$ million.
> - The last $\$10$ million comes from a hybrid security or, failing that, new shares.
> - If the last step cost existing shareholders more than those projects add, it would drop them.

## Cost of issuing underpriced shares

Suppose a company sells new shares to raise $N$, and managers know that the existing business is worth more than the market thinks. The part of the company the new investors receive is

> $$f = \frac{N}{V_M + N}$$

- $V_M$ is the market's value of the company before the issue, including the project.

Existing shareholders keep $1 - f$ of the true value.

> [!example]- Should this company issue shares to pay for a project with a net present value of $\$10$ million? {Example}
> The project costs $\$60$ million. The market values the existing business at $\$120$ million, and managers know it is worth $\$160$ million. Investors do know about the project's value. There is no debt.
>
> > [!answer]-
> > - The market's value before the money comes in is $120 + 10 = \$130$ million, so new investors get $60/190 = 31.6\%$.
> > - The true value after the issue is $160 + 60 + 10 = \$230$ million.
> > - Existing shareholders keep $230 \times 130/190 = \$157.4$ million.
> > - Without the project they would have $\$160$ million, so managers acting for them turn it down.
> > - With $\$60$ million of internal funds or safe debt, existing shareholders would gain the full $\$10$ million.

The example shows two results of the theory. A share issue is bad news, because the managers of an underpriced company avoid one. A company short of internal funds may also pass up good projects, which is a reason to keep spare cash and unused borrowing capacity (**financial slack**).

## Comparison with the trade-off theory

| | Pecking order | [[Financial Distress#The trade-off theory\|Trade-off]] |
| :--- | :--- | :--- |
| Main friction | Managers know more than investors | Tax, and the costs of distress |
| Target debt ratio | None | The ratio where the marginal tax saving equals the marginal cost of distress |
| Profitable companies | Borrow little, because they have internal funds | Borrow more, because they have more tax to save |
| A share issue | Lowers the share price | Moves the company back towards its target |
| Financial slack | Valuable | Little reason to hold it |

> [!example]- Which theory fits a software company with high profits, plenty of cash and no debt? {Example}
> - Under the trade-off theory it wastes a tax saving, although its intangible assets would make distress costly.
> - Under the pecking order it has never needed outside money.
> - The pecking order explains it more directly.

> [!trap] Reading the order as cheapest first
> The order isn't a ranking of required returns. Retained profit belongs to the shareholders and costs as much as other equity. It comes first because using it sends no signal and has no issue cost.
