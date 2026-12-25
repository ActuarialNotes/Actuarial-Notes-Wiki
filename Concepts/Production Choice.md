---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:c6511f703f402a9f494fd5d65657359c81bf9232c3567a33c9513d94d4aaed79
  sources:
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 6: Production to Costs, sha256:bde73608805f6a5aaa7d308c7d2a6d9b4122f734cb28bcf98fdb8f26dcf70a41 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec6.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 7: Competition I, sha256:4d617804fe3eec66b45aa24e2a4ddd0ec49c2469cd857be98412f44eb1592878 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec7.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 8: Competition II, sha256:cedd0594ffbaf628a5deb81dfcbfeab8066eb41817b97b279a7126754a7f27eb — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec8.pdf"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 7.3, sha256:acb6b2948ccab2223c2516b97dd2992032686573c67b247ed2e2005b0192e2c1 — https://books.core-econ.org/the-economy/microeconomics/07-firm-and-customers-03-large-scale-production.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Production Choice.md
---

A **Production Choice** is a firm's decision on how much to produce and with what mix of labour, equipment and other inputs. In the **short run** at least one input, such as the plant, is fixed. In the **long run** every input can change, and firms can enter or leave the market.

Total cost is fixed cost plus variable cost. The cost of one more unit is the **marginal cost**, which is

> $$MC = \frac{\Delta TC}{\Delta Q}$$

- $TC$ is total cost.
- $Q$ is output.

Marginal cost eventually rises in the short run, because each extra worker has less of the fixed plant to work with. This is the **law of diminishing marginal returns**.

## Short-run output

A firm raises output as long as the next unit adds more revenue than cost. The best output is where marginal revenue equals marginal cost, $MR = MC$. Fixed cost is owed either way, so it has no part in the decision.

A firm that makes a loss keeps producing in the short run if the price covers its average variable cost. Below that price, the **shutdown point**, it loses less by closing.

> [!example]- How much should this firm produce at prices of $\$45$, $\$28$ and $\$24$? {Example}
> The firm takes the market price as given. Its fixed cost is $\$50$.
>
> | Output | 1 | 2 | 3 | 4 | 5 |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | Variable cost | 30 | 50 | 75 | 110 | 160 |
> | Marginal cost | 30 | 20 | 25 | 35 | 50 |
>
> > [!answer]-
> > - At $\$45$ the fourth unit is worth making and the fifth is not. Profit is $4(45) - 110 - 50 = \$20$.
> > - At $\$28$ output is 3. The loss is $75 + 50 - 84 = \$41$, less than the $\$50$ lost by closing.
> > - The lowest average variable cost is $\$25$, at 2 or 3 units. A price of $\$24$ does not cover it, so the firm shuts down and loses $\$50$.

## Choice of inputs

A firm makes a given output at the least cost when the last dollar spent on each input adds the same output:

> $$\frac{MP_L}{w} = \frac{MP_K}{r}$$

- $MP_L$ and $MP_K$ are the marginal products of labour and capital, the extra output from one more unit of each.
- $w$ is the wage and $r$ is the cost of a unit of capital.

> [!example]- Should this firm use more labour or more machine time? {Example}
> The last hour of labour adds 12 units and costs $\$24$. The last machine hour adds 30 units and costs $\$75$.
>
> - A dollar of labour adds $12/24 = 0.50$ units, and a dollar of machine time adds $30/75 = 0.40$.
> - Moving a dollar from machines to labour raises output by about $0.10$ units at no extra cost.
> - The firm should use more labour, until the two ratios are equal.

## Long-run investment

In the long run a firm chooses the size of its plant. Average cost falls as size grows when there are **economies of scale**, for example because a larger machine costs less per unit made. Past some size average cost can rise again, because a large organization is harder to manage.

A long-run investment is worth making when its expected return covers the [[Cost of Capital|cost of capital]]. It depends on expected demand over the life of the asset, and much of the cost can't be recovered once it is spent. The methods for testing it are in [[Capital Budgeting]].

> [!example]- Which plant should the firm build? {Example}
> A small plant costs $\$200$ a week and $\$8$ a unit. A large plant costs $\$600$ a week and $\$4$ a unit.
>
> > [!answer]-
> > - The costs are equal where $200 + 8Q = 600 + 4Q$, at $Q = 100$ units a week.
> > - At 60 units the small plant costs $\$680$ and the large one $\$840$.
> > - At 150 units the small plant costs $\$1{,}400$ and the large one $\$1{,}200$, an average of $\$9.33$ against $\$8.00$.
> > - The large plant is better only if the firm expects to sell more than 100 units a week for years, since the plant is fixed once it is built.

> [!trap] Closing whenever there is a loss
> In the short run the fixed cost is lost either way, so the test is price against average variable cost. In the long run every cost can be avoided, so a firm that can't cover its average total cost leaves the market.
