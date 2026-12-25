---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:0d7f5769381f7977318e69601d5cc4554616b1c89b10c4e45d4fe74f7b286610
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Supply and Demand.md
---

**Supply and Demand** is the model in which the price of a good settles where the quantity buyers want equals the quantity sellers offer. The **demand curve** gives the quantity buyers want at each price and slopes down. The **supply curve** gives the quantity sellers offer at each price and usually slopes up.

A change in the good's own price moves buyers or sellers **along** a curve. A change in anything else **shifts** the curve:

| Demand shifts with | Supply shifts with |
| :--- | :--- |
| Income | Prices of inputs |
| Prices of substitutes and complements | Technology |
| Tastes | Number of sellers |
| Number of buyers | Taxes, subsidies and regulation |
| Expected future prices | Expected future prices |

How strongly quantity responds to price is the [[Elasticity|elasticity]].

## Market equilibrium

The **equilibrium price** is the price $P^*$ at which the two quantities are equal:

> $$Q_d(P^*) = Q_s(P^*)$$

- $Q_d$ and $Q_s$ are the quantities demanded and supplied.

Above it there is a **surplus**: goods stay unsold and sellers cut the price. Below it there is a **shortage**: buyers compete for too few goods and the price rises. Both movements lead back to the equilibrium.

> [!example]- What are the equilibrium price and quantity in this market? {Example}
> Demand is $Q_d = 180 - 6P$ and supply is $Q_s = 4P - 20$.
>
> - Setting them equal gives $180 - 6P = 4P - 20$, so $P^* = 200/10 = \$20$.
> - The quantity is $180 - 6(20) = 60$.
> - At $\$25$ buyers want 30 and sellers offer 80, a surplus of 50, so the price falls.

## Shifts of the curves

| Shift | Price | Quantity |
| :--- | :--- | :--- |
| Demand rises | Up | Up |
| Demand falls | Down | Down |
| Supply rises | Down | Up |
| Supply falls | Up | Down |

When both curves shift, one of the two results depends on which shift is larger.

> [!example]- How does the equilibrium move if buyers want 30 more units at every price? {Example}
> - The new demand curve is $Q_d = 210 - 6P$.
> - Setting $210 - 6P = 4P - 20$ gives $P^* = \$23$ and $Q = 72$.
> - Quantity rises by 12 and not by 30, because the higher price discourages some buyers.

## Price controls and taxes

A **price ceiling** below the equilibrium price causes a shortage, and a **price floor** above it causes a surplus. A ceiling above the equilibrium price has no effect.

A tax on each unit puts a gap between what buyers pay and what sellers keep. The less elastic side of the market bears more of it. For straight-line curves the buyers' share is

> $$\frac{E_s}{E_s + |E_d|}$$

- $E_s$ and $E_d$ are the elasticities of supply and demand at the equilibrium before the tax.

> [!example]- Who bears a tax of $\$5$ per unit in the original market? {Example}
> - Sellers keep $P - 5$, so supply becomes $4(P - 5) - 20 = 4P - 40$.
> - Setting $180 - 6P = 4P - 40$ gives $P = \$22$ and a quantity of 48.
> - Buyers pay $\$2$ more, and sellers keep $\$17$, which is $\$3$ less.
> - Buyers bear 40%. The elasticities agree: $E_s = 4(20/60) = 1.33$ and $E_d = -6(20/60) = -2$, so the share is $1.33/3.33 = 40\%$.

> [!trap] Confusing a change in demand with a change in quantity demanded
> A higher price lowers the quantity demanded and leaves the demand curve where it was. Demand itself changes only when something other than the good's price changes.
