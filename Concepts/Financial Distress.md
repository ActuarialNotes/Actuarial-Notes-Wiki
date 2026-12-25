---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:18be8b3f04ce7aee0316e0a3a860996943654bbf0e77c0d3d5dfe5d729789be5
  sources:
    - "Damodaran, Dealing with Distress in Valuation, sha256:bde6bad1ff1fee2a095641d9f79429db780397f465253ffff50473b874e3a957 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf"
    - "Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), abstract, sha256:f02de4e9b0eb479a419eae6378f8e226f27c14eaa26a303f39208eda5d562b28 — https://www.nber.org/papers/w6145"
    - "Andrade and Kaplan (1998), Journal of Finance 53(5), abstract as registered with Crossref (hash of the abstract text), sha256:dc684ac35d060a30274d939b13a38c65e67e8a17fb07b2f81ee265c99caec4cc — https://api.crossref.org/works/10.1111/0022-1082.00062"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Distress.md
---

**Financial Distress** is a state in which a company has trouble paying what it owes, or is thought likely to. It can end in bankruptcy, but many of its costs come before that or without it. The expected cost to the company today is

> $$\text{Expected cost} = p\,C$$

- $p$ is the probability of distress.
- $C$ is the present value of the costs if distress happens.

> [!example]- What is the expected cost of distress for a company with an $8\%$ probability of distress and costs of $\$240$ million if it happens? {Example}
> - The expected cost is $0.08 \times 240 = \$19.2$ million.
> - Shareholders bear it from the start, because lenders ask for a higher rate and buyers pay less for the shares.

## Direct and indirect costs

| Cost | Kind | Example |
| :--- | :--- | :--- |
| Legal, accounting and court fees | Direct | Lawyers and a trustee paid during a bankruptcy |
| Lost sales | Indirect | Customers don't buy a car whose maker may not honour the warranty |
| Harder terms from suppliers | Indirect | Suppliers ask for cash on delivery |
| Lost staff | Indirect | Skilled employees leave for safer employers |
| Poor investment decisions | Indirect | Good projects are turned down for lack of money |
| Assets sold cheaply | Indirect | A fleet sold in a hurry for less than it is worth in use |

The indirect costs are harder to measure and are often much larger. Andrade and Kaplan (1998) studied highly leveraged companies that became distressed and put the cost at 10% to 20% of the company's value.

The costs are highest when customers rely on the company's future, as they do on an insurer's or an airline's, or when its assets are worth little to anyone else. A property company can sell its buildings for close to their value, so distress costs it less.

> [!example]- Which costs of distress would a life insurer face if doubts about its solvency spread? {Example}
> - Policyholders lapse or surrender, and brokers send new business elsewhere.
> - Reinsurers ask for collateral.
> - Assets are sold quickly, and below value, to pay the surrenders.
> - These arise before any insolvency, so most of the cost is indirect.

## Conflicts between shareholders and lenders

When a company is close to default, the shareholders may gain from decisions that lower its total value:

- **Risk shifting** is taking a poor gamble, because the lenders bear most of a loss and the shareholders keep most of a gain.
- **Underinvestment** is turning down a good project because its gains would go to the lenders first.
- **Paying out cash** is declaring dividends before default to put money out of the lenders' reach.

Lenders expect this. They charge more, or add covenants that limit borrowing, dividends and asset sales. These costs are [[Agency Theory|agency costs]] of debt.

> [!example]- Would shareholders of this company take a project with a negative net present value? {Example}
> The company has $\$50$ million in cash and owes $\$60$ million next year. A gamble costs the whole $\$50$ million. It pays $\$110$ million with probability $0.3$ and nothing otherwise. Ignore discounting.
>
> > [!answer]-
> > - The gamble is worth $0.3(110) - 50 = -\$17$ million.
> > - Without it, the shareholders get nothing, as $50$ is less than $60$.
> > - With it, they expect $0.3(110 - 60) = \$15$ million, so they gain.
> > - The lenders' expected payment falls from $\$50$ million to $0.3(60) = \$18$ million, a loss of $\$32$ million.

## The trade-off theory

The **trade-off theory** says that a company borrows until the tax saved on one more dollar of debt equals the rise in the expected cost of distress. The value of the company is

> $$V_L = V_U + \tau D - p\,C$$

- $V_U$ is the value of the company with no debt.
- $\tau D$ is the value of the tax saving on permanent debt $D$ at a tax rate of $\tau$, from the [[Modigliani-Miller Theorem]].

> [!example]- Which level of debt gives the highest value? {Example}
> The company is worth $\$1{,}000$ million with no debt, the tax rate is $25\%$, and distress would cost $\$240$ million. The figures are in millions of dollars.
>
> | Debt | Probability of distress |
> | ---: | ---: |
> | 0 | 0% |
> | 200 | 2% |
> | 400 | 8% |
> | 600 | 22% |
> | 800 | 50% |
>
> > [!answer]-
> > | Debt | Tax saving | Expected cost | Value |
> > | ---: | ---: | ---: | ---: |
> > | 0 | 0 | 0 | 1,000 |
> > | 200 | 50 | 4.8 | 1,045.2 |
> > | 400 | 100 | 19.2 | 1,080.8 |
> > | 600 | 150 | 52.8 | 1,097.2 |
> > | 800 | 200 | 120 | 1,080 |
> >
> > - The value is highest with debt of $\$600$ million.
> > - Going on to $\$800$ million adds $50$ of tax saving and $67.2$ of expected distress cost.

The theory predicts that companies with safe, taxable profits and assets that are easy to sell borrow more. Companies with uncertain profits and intangible assets borrow less.

It explains less well why the most profitable companies in an industry tend to borrow the least. The [[Pecking Order Theory]] has an answer to that.

> [!trap] Counting the whole loss in value as a distress cost
> A fall in demand that ruins a company would have cut its value with no debt at all. The cost of financial distress is only the extra loss that comes from the debt.
