---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e5ba15b8f1d30a545492d2bca605d4ba548c50080038af6f3978102f2624c1a1
  sources:
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), chapter 1, sha256:b3021d306933bb61b4b7fc3872063f64c717e81b3a0867bd1eced8749a12ef12 — https://web.mit.edu/15.053/www/AMP-Chapter-01.pdf"
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), section 4.1, sha256:5c58313a07765dd342fc7033cc46e61c747cdfcef53df44f0d02ffbc14f4df6f — https://web.mit.edu/15.053/www/AMP-Chapter-04.pdf"
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), chapter 9, pp. 287-288, sha256:a96b15c12ba626b0dbf82765d8ed9b7ced7dd68cfc6f88434ef2483d2e0d4a31 — https://web.mit.edu/15.053/www/AMP-Chapter-09.pdf"
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), sections 13.1-13.3, sha256:a153c20b618c6e30bcb9ee0981cdef2751963f185b7a689c930ec9709bed3c79 — https://web.mit.edu/15.053/www/AMP-Chapter-13.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 36-40 (two-stage models) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Linear Optimization.md
---

**Linear Optimization**, or linear programming, is finding the values of a set of decisions that make a linear goal as large or as small as possible while satisfying linear limits. A model has three parts:

1. The **decision variables** are the quantities to be chosen.
2. The **objective function** is the profit to maximize or the cost to minimize.
3. The **constraints** are the limits on the variables. They usually include that no variable is negative.

A set of values that satisfies every constraint is **feasible**, and the feasible sets together form the **feasible region**. An **optimal solution** is the best feasible one. If there is an optimal solution, at least one lies at a **corner point** of the region, so with two variables it is enough to test the corners.

> [!example]- How many policies of each type should the insurer sell to earn the most? {Example}
> A home policy earns $\$40$ and a renters policy earns $\$30$. A home policy uses 2 units of capital and 1 hour of underwriting. A renters policy uses 1 unit of capital and 1 hour. The insurer has 100 units of capital and 80 hours.
>
> > [!answer]-
> > Let $x$ be the number of home policies and $y$ the number of renters policies.
> >
> > - The objective is to maximize $40x + 30y$.
> > - The constraints are $2x + y \le 100$ and $x + y \le 80$, with $x \ge 0$ and $y \ge 0$.
> > - The two limits meet where $x = 20$ and $y = 60$.
> >
> > | Corner $(x, y)$ | Profit |
> > | --- | ---: |
> > | $(0, 0)$ | $\$0$ |
> > | $(50, 0)$ | $\$2{,}000$ |
> > | $(20, 60)$ | $\$2{,}600$ |
> > | $(0, 80)$ | $\$2{,}400$ |
> >
> > - The insurer should sell 20 home and 60 renters policies, for $\$2{,}600$.

## The value of one more unit

A constraint is **binding** if the optimal solution uses all of it. The [[Constraint#Shadow price|shadow price]] of a constraint is how much the best objective value changes when its limit rises by one unit. A constraint that isn't binding has a shadow price of zero.

> [!example]- Would the insurer above gain more from another unit of capital or another hour? {Example}
> - With 101 units of capital, the limits meet at 21 home and 59 renters policies. The profit is $40(21) + 30(59) = \$2{,}610$.
> - With 81 hours, they meet at 19 home and 62 renters policies. The profit is $40(19) + 30(62) = \$2{,}620$.
> - A unit of capital is worth $\$10$ and an hour is worth $\$20$, so the hour gains more.
> - It is worth paying up to $\$20$ for an extra hour, for as long as the same two constraints stay binding.

## Two-stage models under uncertainty

Some decisions are made before the uncertainty is resolved and some after it. A **two-stage** model chooses the first now, and allows a separate second decision for each possible outcome, called a state. Its objective is the first-stage cost or profit, plus the expected value over the states. The model can be extended with more states, different probabilities or more stages.

> [!example]- How many units should be ordered now, when more can be bought later at a higher price? {Example}
> A unit costs $\$6$ now or $\$9$ later, and sells for $\$10$. Demand will be 100 with probability $0.6$ or 200 with probability $0.4$. Unsold units are worthless.
>
> > [!answer]-
> > - The first 100 units will be sold for certain, so buy them now.
> > - A unit beyond 100 costs $\$6$ now. It saves a $\$9$ purchase only if demand is high, which is worth $0.4 \times 9 = \$3.60$.
> > - So order 100 now, and buy 100 more later if demand is high.
> > - The profit is $1{,}000 - 600 = \$400$ if demand is low, and $2{,}000 - 600 - 900 = \$500$ if it is high.
> > - The expected profit is $0.6(400) + 0.4(500) = \$440$.
> > - Ordering the average demand of 140 now would earn only $\$344$ on average.

## Discrete and nonlinear models

In a **discrete** model, some or all variables must be whole numbers. Solve it first as a linear model, then test the feasible whole-number points nearby. Rounding alone can break a constraint, and it can miss the best point.

> [!example]- What is the best whole-number solution to this model? {Example}
> Maximize $9x + 8y$ subject to $7x + 4y \le 28$ and $2x + 5y \le 17$, with $x$ and $y$ whole numbers of at least zero. Without the whole-number rule, the best point is $x = 2.67$ and $y = 2.33$, with a value of $42.67$.
>
> > [!answer]-
> > - Rounding to $(3, 2)$ gives $7(3) + 4(2) = 29$, which breaks the first constraint.
> > - Rounding down to $(2, 2)$ is feasible, with a value of $34$.
> > - The point $(3, 1)$ is feasible, with a value of $35$.
> > - The point $(4, 0)$ uses exactly $28$ of the first limit, with a value of $36$. No other feasible point does better.
> > - The best whole-number solution isn't one of the rounded points.

In a **nonlinear** model, the objective or a constraint is curved, such as the variance of a portfolio. The best point need not be a corner, and a solver may stop at a **local** optimum, one that is better than the points around it but not the best of all.

## Limitations

- It assumes costs, prices and limits are known and constant.
- It assumes profit is proportional to volume, so discounts and economies of scale don't fit.
- It covers one period unless timing is built in.
- It serves one objective, although owners, customers and regulators may have others.

> [!trap] Leaving out a constraint because it seems obvious
> The model uses only what it is told. Without $x \ge 0$ it may sell a negative number of policies, and a shared limit written once for each product lets the same capacity be used twice.
