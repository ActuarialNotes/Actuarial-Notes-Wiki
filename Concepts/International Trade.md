---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:d81ebb10bc50e7dcf49068b0caeb20babfa0fc498dfe402e9d8caa3e6dc5410b
  sources:
    - "CORE Econ, The Economy 2.0: Microeconomics, s. 2.3, sha256:3f374f1cf2337db9b57a48fe5adfbbe2e7235a04df671e18b7e318b3e5130e55 — https://books.core-econ.org/the-economy/microeconomics/02-technology-incentives-03-comparative-advantage.html"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 18: International Trade, sha256:442c8cee54af88a4b873edaab1231801abc4ce9a4445a77b738cf39c9e35be86 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec18.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 19: Trade: Welfare and Policy, sha256:119176079c6aaff62068bd108d2e72db0c3b1de2d7142647c33ce1840db383c8 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec19.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/International Trade.md
---

**International Trade** is the exchange of goods and services between countries. A country gains from trade when it exports what it makes at a relatively low cost and imports the rest, so it can consume more than it could produce alone.

The gain comes from **comparative advantage**, the ability to make a good at a lower **opportunity cost**, meaning less of other goods given up. The opportunity cost of one unit of good $x$ in terms of good $y$ is

> $$\frac{\text{Output of } y \text{ per hour}}{\text{Output of } x \text{ per hour}}$$

A country with an **absolute advantage** makes more per hour of a good than another does. It can have this in every good and still gain from trade.

> [!example]- Which country should export cloth, and at what price? {Example}
> Output per hour of labour:
>
> | | Wheat | Cloth |
> | :--- | ---: | ---: |
> | Country A | 12 | 6 |
> | Country B | 4 | 4 |
>
> > [!answer]-
> > - A is better at both goods.
> > - One cloth costs $12/6 = 2$ wheat in A and $4/4 = 1$ wheat in B, so B has the comparative advantage in cloth and A in wheat.
> > - B exports cloth and A exports wheat. Both gain at any price between 1 and 2 wheat per cloth.

> [!example]- How much more do the two countries produce if they specialize? {Example}
> Each has 100 hours of labour and at first spends half on each good. Then B makes only cloth and A spends 75 hours on wheat and 25 on cloth.
>
> - At first they make $600 + 200 = 800$ wheat and $300 + 200 = 500$ cloth.
> - Afterwards they make $75 \times 12 = 900$ wheat and $25 \times 6 + 400 = 550$ cloth.
> - The same labour yields more of both goods.

## Role in the economy

- **Scale:** a firm in a small country can sell to the world and lower its average cost.
- **Competition and choice:** imports limit the power of domestic sellers.
- **Technology:** ideas and equipment come with trade.
- **Demand:** exports are part of [[Gross Domestic Product|GDP]], so a recession abroad reaches an open economy through them.

The gains are not shared evenly. Workers and firms that compete with imports can lose, sometimes for years, even when the country as a whole gains.

## Barriers to trade

| Barrier | How it works |
| :--- | :--- |
| Tariff | A tax on imports, paid to the government |
| Quota | A limit on the quantity imported |
| Export subsidy | Government support that lowers the price of exports |
| Standards and rules | Technical or safety rules that raise the cost of importing |

Governments use them to protect jobs, to help a new industry start, for national security, or in reply to another country's barriers. Trade agreements limit them.

> [!example]- Who gains and who loses from a tariff of $\$2$ a unit? {Example}
> Domestic demand is $100 - 4P$ and domestic supply is $10 + 2P$. Imports are available at a world price of $\$10$, whatever the quantity.
>
> > [!answer]-
> > - Before the tariff buyers want 60, domestic firms make 30 and imports are 30.
> > - At $\$12$ buyers want 52, domestic firms make 34 and imports are 18.
> > - Buyers lose $2 \times (60 + 52)/2 = \$112$.
> > - Domestic producers gain $2 \times (30 + 34)/2 = \$64$ and the government collects $2 \times 18 = \$36$.
> > - The country loses $112 - 64 - 36 = \$12$.

> [!trap] Using output per hour to decide who exports
> Output per hour shows absolute advantage. Trade follows opportunity cost, so a country that is less productive at everything still has something to export.
