---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:86a132c9c1a215e04cca208fd8115b705032aa5b3dbeb50da51834f0d9aaa354
  sources:
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), budget constraint and marginal decision rule; sha256:a779ac3537b2b58a8a515ca2ef1b33efad68543faded425ed2357104d8d6b668 — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s10-01-the-concept-of-utility.html"
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), utility-maximizing condition; sha256:fc7fea5f2872c518a3b84e94714307fc5d0951816f21847d37f3426aeaa6beba — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s10-02-utility-maximization-and-deman.html"
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), budget line and its slope; sha256:c787b2d236da241e8b3145f248725c9849cf0ef9c9bd4dd497901c412b6cea5e — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s10-03-indifference-curve-analysis-an.html"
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

If the ratios differ, moving a dollar from the good with the lower ratio to the good with the higher one raises total utility. For goods bought one unit at a time, the rule becomes a procedure. Buy the unit with the highest marginal utility per dollar, and repeat until the budget is spent. This gives the best choice when marginal utility falls with each unit and the budget is used up exactly.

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

If one good gives more utility per dollar at every quantity the person can afford, the best choice is to buy only that good. Moving a dollar to it always raises utility, until none of the other good is left to give up. The two ratios are then still unequal.

> [!example]- How much of each good maximizes $U = 2x + y$ with $\$100$, when $x$ costs $\$4$ and $y$ costs $\$1$? {Example}
> - The marginal utilities are constant at 2 and 1.
> - Per dollar, $x$ gives $2/4 = 0.5$ and $y$ gives $1/1 = 1$.
> - All $\$100$ goes to $y$, for a utility of 100. Spending it on $x$ would give 50.

> [!trap] Choosing the good with the highest marginal utility
> In the first example, B's first unit has the highest marginal utility, 60. A's first unit is still the better first purchase, because it gives 8 per dollar against B's 6.
