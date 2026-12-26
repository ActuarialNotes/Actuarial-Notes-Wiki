---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:d81c62866ebb410b66fc72bf91056298b1916f224c2bd60c5b89b438328de78c
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Utility Maximization.md
---

**Utility Maximization** is the choice, among everything a person can afford, of the combination of goods that gives the greatest [[Utility|utility]]. With two goods the problem is

> $$\max_{x,\,y}\; U(x, y) \quad \text{subject to} \quad p_x x + p_y y = I$$

- $x$ and $y$ are the quantities of the two goods.
- $U(x, y)$ is the utility they give together.
- $p_x$ and $p_y$ are their prices.
- $I$ is the income available to spend.

The constraint is the **budget line**. Its slope, $-p_x/p_y$, is the amount of $y$ given up for one more unit of $x$.

## The equal marginal rule

When both goods are bought and can be divided finely, the best choice spends the whole budget and gives the same marginal utility per dollar on each good:

> $$\frac{MU_x}{p_x} = \frac{MU_y}{p_y}$$

- $MU_x$ and $MU_y$ are the marginal utilities, the extra utility from one more unit of each good.

For goods bought one unit at a time, the rule becomes a procedure. Buy the unit with the highest marginal utility per dollar, and repeat until the budget is spent. This works when marginal utility falls with each unit and the budget is used up exactly.

> [!example]- What should this person buy with $\$35$? {Example}
> Good A costs $\$5$ and good B costs $\$10$. The marginal utility of each unit is
>
> | Unit | 1 | 2 | 3 | 4 |
> | :--- | :---: | :---: | :---: | :---: |
> | Good A | 40 | 30 | 20 | 10 |
> | Good B | 60 | 40 | 20 | 10 |
>
> > [!answer]-
> > - Per dollar, good A gives 8, 6, 4 and 2, and good B gives 6, 4, 2 and 1.
> > - The best units are A's first (8), then A's second and B's first (6 each), then A's third and B's second (4 each).
> > - These cost $3(5) + 2(10) = \$35$, the whole budget.
> > - Total utility is $90 + 100 = 190$, and the last dollar on each good adds 4.

## Spending everything on one good

If one good gives more utility per dollar at every quantity the person can afford, the best choice is to buy only that good. The two ratios are then unequal, and no further move is possible because none of the other good is left to give up.

> [!example]- How much of each good maximizes $U = 2x + y$ with $\$100$, when $x$ costs $\$4$ and $y$ costs $\$1$? {Example}
> - The marginal utilities are constant at 2 and 1.
> - Per dollar, $x$ gives $2/4 = 0.5$ and $y$ gives $1/1 = 1$.
> - All $\$100$ goes to $y$, for a utility of 100. Spending it on $x$ would give 50.

> [!trap] Choosing the good with the highest marginal utility
> In the first example, B's first unit has the highest marginal utility, 60. A's first unit is still the better first purchase, because it gives 8 per dollar against B's 6.
