---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b679946da073b5dc6f9149cf43aa60dc4dcd3e084c7852bcda772878b32249f2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Market Equilibrium.md
---

**Market Equilibrium** is the price and quantity at which the amount buyers want to buy equals the amount sellers want to sell. At any other price, buyers or sellers have a reason to change what they offer. With straight-line [[Supply and Demand|supply and demand]] curves, $Q_d = a - bP$ and $Q_s = c + dP$, the equilibrium price is

> $$P^* = \frac{a - c}{b + d}$$

- $a$ and $c$ are the quantities demanded and supplied when the price is zero.
- $b$ and $d$ are the changes in those quantities for a one-unit change in price.

The equilibrium quantity is $Q^* = a - bP^*$.

> [!example]- Demand is $Q_d = 500 - 20P$ and supply is $Q_s = 100 + 30P$. What are the equilibrium price and quantity? {Example}
> - $P^* = (500 - 100)/(20 + 30) = \$8$.
> - $Q^* = 500 - 20(8) = 340$ units.
> - Supply agrees: $100 + 30(8) = 340$.

## How the price reaches equilibrium

Nobody sets the equilibrium price. The market moves toward it because of what happens at other prices:

1. **Surplus.** Above $P^*$ the quantity supplied exceeds the quantity demanded. Sellers with unsold goods cut their prices.
2. **Shortage.** Below $P^*$ the quantity demanded exceeds the quantity supplied. Buyers compete for the goods, and sellers can raise their prices.

> [!example]- In the market above, what happens at prices of $\$10$ and $\$5$? {Example}
> - At $\$10$, buyers want 300 units and sellers offer 400. The surplus of 100 pushes the price down.
> - At $\$5$, buyers want 400 units and sellers offer 250. The shortage of 150 pushes the price up.

## Changes in equilibrium

A shift of either curve creates a surplus or shortage at the old price, and the market moves to a new equilibrium:

| Shift | Price | Quantity |
| :--- | :--- | :--- |
| Demand rises | Rises | Rises |
| Demand falls | Falls | Falls |
| Supply rises | Falls | Rises |
| Supply falls | Rises | Falls |

When both curves shift at once, one of the two effects depends on the sizes of the shifts. If demand and supply both rise, the quantity rises, but the price may go either way.

> [!example]- Demand in the market above rises by 100 units at every price. What is the new equilibrium? {Example}
> - Demand becomes $Q_d = 600 - 20P$.
> - $P^* = (600 - 100)/50 = \$10$ and $Q^* = 600 - 20(10) = 400$ units.
> - The price rises by $\$2$. The quantity rises by 60 rather than 100, because the higher price discourages some buyers.

> [!trap] Counting the price's own effect as a shift
> A higher price caused by a rise in demand draws out more supply. That is a movement along the supply curve. The supply curve itself has not shifted.
