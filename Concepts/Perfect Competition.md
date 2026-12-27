---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:9b0eec4869dce480564fcd5692ec6fae4e3b25bf458caa3771cd25979494e091
  sources:
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 7: Competition I, sha256:4d617804fe3eec66b45aa24e2a4ddd0ec49c2469cd857be98412f44eb1592878 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec7.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 8: Competition II, sha256:cedd0594ffbaf628a5deb81dfcbfeab8066eb41817b97b279a7126754a7f27eb — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec8.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Perfect Competition.md
---

**Perfect Competition** is a market in which no buyer or seller is large enough to affect the price. It has four conditions:

1. Many buyers and many sellers.
2. An identical product from every seller.
3. Buyers and sellers who know the prices and the product.
4. Free entry and exit.

Each firm is a **price taker**. It can sell all it wants at the market price and nothing above it, so its marginal revenue is the price. It maximizes profit by producing where

> $$P = MC$$

- $P$ is the market price.
- $MC$ is the cost of one more unit.

Some markets, such as wheat, come close to these conditions. Few meet all four, and the model is the benchmark others are compared with ([[Imperfect Competition]]).

## Profit in the short run

A firm earns a profit when the price is above its average total cost. **Economic profit** counts every cost, including what the owners' money and time could earn elsewhere, so a firm with zero economic profit is still earning a normal return.

> [!example]- What does this firm produce and earn at a price of $\$40$? {Example}
> Its total cost is $100 + 10q + q^2$, so its marginal cost is $10 + 2q$.
>
> - Setting $40 = 10 + 2q$ gives $q = 15$.
> - Revenue is $\$600$ and cost is $100 + 150 + 225 = \$475$.
> - Economic profit is $\$125$.

## The long run

Profit attracts new firms, which raises supply and lowers the price. Losses drive firms out, and the price rises. Entry and exit stop when economic profit is zero, so in the long run

> $$P = MC = \text{minimum average total cost}$$

> [!example]- Where do the price and the number of firms settle in the long run? {Example}
> All firms have the cost above. Market demand is $Q = 2{,}100 - 30P$.
>
> > [!answer]-
> > - Average total cost is $100/q + 10 + q$, which is lowest at $q = 10$, where it is $\$30$.
> > - The long-run price is $\$30$ and the market quantity is $2{,}100 - 900 = 1{,}200$, supplied by $1{,}200/10 = 120$ firms.
> > - At $\$40$ the quantity was $900$, supplied by $900/15 = 60$ firms. The profit of $\$125$ each drew in 60 more.

## Efficiency

A competitive market in long-run equilibrium is **productively efficient**, since goods are made at the lowest average cost. It is also **allocatively efficient**: the price buyers pay for the last unit equals the cost of making it, so no other output would leave buyers and sellers together better off. This fails when the price leaves out a cost to others, such as pollution, or when one side knows much more than the other, as in [[Adverse Selection|adverse selection]].

> [!trap] Reading zero economic profit as failure
> Zero economic profit already includes a normal return on the owners' capital. The firm has no reason to leave, and its accounts can show a positive profit.
