---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ad4a7b5916ff0690c08787936401e885f8f23ad603e77e376c9c4c9de84de230
  sources:
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 11: Monopoly I, sha256:27d1d5b4b66c8524687e7e2d62261c4ca05427b1e1832e86ae2fc4c0d3cd02bf — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec11.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 12: Monopoly II, sha256:aa5865fe6b59b5f3647b67d7f91642fe477e7c384fe1b1a99ff27e0150c69823 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec12.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 13: Oligopoly, sha256:a4ebf1c4c44a1627f7a50c6935486b51736bd3b34e1eeb8e6bd992c12f8df712 — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec13.pdf"
    - "MIT OpenCourseWare 14.01 Fall 2023, Lecture 14: Oligopoly Continued, sha256:506b3ef91fe4fe6e0c537ac0f4a7e70890ad47615c225dfb565f57eb3a6ca39a — https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/mit14_01_f23_lec14.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Imperfect Competition.md
---

**Imperfect Competition** is a market in which a seller has some control over its price, because there are few sellers, the products differ or entry is difficult. Such a seller faces a demand curve that slopes down, so it must lower its price to sell more.

| | [[Perfect Competition\|Perfect competition]] | Monopolistic competition | Oligopoly | Monopoly |
| :--- | :--- | :--- | :--- | :--- |
| Sellers | Many | Many | A few | One |
| Product | Identical | Differentiated | Either | No close substitute |
| Entry | Free | Free | Difficult | Blocked |
| Long-run economic profit | None | None | Possible | Possible |
| Example | Wheat | Restaurants | Airlines | A local electricity grid |

Control over price is **market power**. It is greater when demand is less [[Elasticity|elastic]].

## Monopoly

A monopolist produces where marginal revenue equals marginal cost and charges what buyers will pay for that quantity. To sell one more unit it must cut the price on all of them, so its marginal revenue is below the price. With demand $P = a - bQ$ it is

> $$MR = a - 2bQ$$

> [!example]- What price does this monopolist charge, and what does it earn? {Example}
> Demand is $P = 100 - 2Q$. Marginal cost is $\$20$ at every output and fixed cost is $\$500$.
>
> > [!answer]-
> > - Marginal revenue is $100 - 4Q$. Setting it equal to $20$ gives $Q = 20$.
> > - The price is $100 - 2(20) = \$60$.
> > - Profit is $(60 - 20)(20) - 500 = \$300$.
> > - At a price equal to marginal cost, $\$20$, the quantity would be 40. The value lost on the 20 units not sold is $\tfrac{1}{2}(20)(40) = \$400$, called the **deadweight loss**.

High profit lasts only behind a **barrier to entry**: a patent, a licence, control of a resource, or economies of scale so large that one firm serves the market at the lowest cost (a **natural monopoly**). Governments regulate the prices of natural monopolies and review mergers.

## Monopolistic competition

Each firm sells a version of its own, so it has some control over price. In the short run it can earn a profit, as a monopolist does. New firms then offer close substitutes, its demand falls and usually becomes more elastic, and economic profit goes to zero. The price stays above marginal cost, which is the cost of variety. Firms advertise and change their products to delay this.

## Oligopoly

Each firm's best choice depends on what its rivals do. Together the firms would earn most by acting as one monopolist, but each gains by undercutting the others. Agreements to fix prices are illegal in Canada and in many other countries, and they tend to break down as well.

> [!example]- Why do these two airlines both charge the low fare? {Example}
> Weekly profit in $\$$ thousands, for the first airline and then the second:
>
> | | Second: high fare | Second: low fare |
> | :--- | :---: | :---: |
> | **First: high fare** | 50, 50 | 10, 70 |
> | **First: low fare** | 70, 10 | 25, 25 |
>
> > [!answer]-
> > - If the second charges the high fare, the first earns 70 with the low fare and 50 with the high one.
> > - If the second charges the low fare, the first earns 25 with the low fare and 10 with the high one.
> > - The low fare is better for the first airline either way, and the same holds for the second.
> > - Both charge it and earn 25, although both would earn 50 at the high fare. This is a **prisoner's dilemma**.
> > - Airlines that compete every week may do better than this, since each can punish a rival that cuts its fare.

> [!trap] Expecting a monopolist to charge any price it likes
> Demand still limits it. Above $\$60$ in the example profit falls, because the profit lost on the units no longer sold is more than the gain from the higher price on the rest.
