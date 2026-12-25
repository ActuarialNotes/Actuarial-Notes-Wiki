---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ae5f3463a3396e009b347aac921bf51076c32e8e0c8a11764376e7cfbe322c96
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Utility.md
---

A **Utility** is a number that measures how much a person values a bundle of goods or an amount of wealth, with a higher number for a preferred choice. Economists use it to describe what a consumer chooses. When there is no risk, only the ranking matters: a utility of 20 is preferred to a utility of 10, and it doesn't mean twice as good.

The extra utility from one more unit of a good is its **marginal utility**, which is

> $$MU_x = \frac{\partial U}{\partial x}$$

- $U(x, y)$ is the utility of consuming $x$ units of one good and $y$ of another.

Marginal utility usually falls as more of the good is consumed, which is called **diminishing marginal utility**. A second coat is worth less than the first.

## Utility maximization

A rational consumer with a fixed income chooses the affordable bundle with the highest utility. The budget is

> $$P_x x + P_y y = M$$

- $P_x$ and $P_y$ are the prices.
- $M$ is income.

At the best bundle, where some of each good is bought, the last dollar spent on each good adds the same utility:

> $$\frac{MU_x}{P_x} = \frac{MU_y}{P_y}$$

> [!idea] The idea
> If moving a dollar from one good to the other raised utility, the consumer would move it, so at the best choice no such move is left.

> [!example]- How much of each good does this consumer buy? {Example}
> Income is $\$120$. Good $x$ costs $\$4$ and good $y$ costs $\$10$. Utility is $U = xy$.
>
> > [!answer]-
> > - The marginal utilities are $MU_x = y$ and $MU_y = x$.
> > - Equal utility per dollar requires $y/4 = x/10$, so $10y = 4x$. The consumer spends the same amount on each good.
> > - Spending $\$60$ on each gives $x = 15$ and $y = 6$.
> > - Utility is $15 \times 6 = 90$.

## Effect of a price change

A rise in the price of a good has two effects on what is bought:

- The **substitution effect:** other goods are now relatively cheaper, so the consumer moves towards them.
- The **income effect:** the same income buys less, so the consumer is poorer. For a **normal good** this lowers the amount bought. For an **inferior good** it raises it.

Repeating the choice at each price traces out the consumer's demand curve, and adding consumers together gives the market's ([[Supply and Demand]]).

> [!example]- What happens in the example above if the price of $x$ rises to $\$6$? {Example}
> - The consumer still spends $\$60$ on each good, so $x = 60/6 = 10$ and $y = 6$.
> - Utility falls from $90$ to $10 \times 6 = 60$.
> - The quantity of $x$ demanded falls from 15 to 10 as its price rises from $\$4$ to $\$6$.

## Utility of wealth under risk

When the outcome is uncertain, a rational person compares the **expected utility** of each choice. A person with diminishing marginal utility of wealth is **risk averse**: a loss of a given size hurts more than a gain of the same size helps. Such a person will pay more than the expected loss for insurance.

> [!example]- What is the most this person would pay for full insurance? {Example}
> Wealth is $\$100{,}000$. There is a 10% chance of losing $\$64{,}000$. Utility is $u(w) = \sqrt{w}$, with $w$ in thousands.
>
> > [!answer]-
> > - Expected utility without insurance is $0.9\sqrt{100} + 0.1\sqrt{36} = 9.6$.
> > - A certain wealth of $9.6^2 = 92.16$ gives the same utility.
> > - The most the person would pay is $100 - 92.16 = 7.84$, or $\$7{,}840$.
> > - The expected loss is $\$6{,}400$, so $\$1{,}440$ is left to cover the insurer's expenses and profit.

> [!trap] Setting marginal utilities equal
> The rule equates marginal utility per dollar. With unequal prices, equal marginal utilities would leave the consumer overspending on the dearer good.
