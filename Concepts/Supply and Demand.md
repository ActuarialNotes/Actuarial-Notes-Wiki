---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0d7f5769381f7977318e69601d5cc4554616b1c89b10c4e45d4fe74f7b286610
  sources:
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 1: Introduction, sha256:f6f44a7f08e5d673a8148e349594e5c0d77b0d9341a8fd7d4c8f6b80b014b990 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec1.pdf"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 8.6, sha256:a9f2fa09b709527ff78509ab77363ba6762d0ca57df1db062641b1e27479b910 — https://books.core-econ.org/the-economy/microeconomics/08-supply-demand-06-changes-in-supply-demand.html"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 8.12, sha256:1b3c1224e004abf0918d0e41ef48f2fcf1241eaed421f9b1add242e84fb881f5 — https://books.core-econ.org/the-economy/microeconomics/08-supply-demand-12-effect-of-tax.html"
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 8.13, sha256:60634ff56bed12a8545042d746d79b6ef7e6a462dbff6bba2b972d1687274c87 — https://books.core-econ.org/the-economy/microeconomics/08-supply-demand-13-price-controls.html"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 10: Welfare Economics, sha256:fe02940574c77dc2c49f9f57f264f63bfc7dec51954c0f8bffa30ebbd6966d81 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec10.pdf"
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
