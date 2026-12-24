---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9c389578a1fe6a067bc2a07ba7f0721ecb8e83f23697ed7e2d8d4ff35902a35f
  sources:
    - "Zivot, Introduction to Portfolio Theory (University of Washington), sections 1.1-1.4, equation 1.14, sha256:1639d0667fb9e4c63461a671296f924c4ecd79c6149616aeaa9e6fd09d6a49e6 — https://faculty.washington.edu/ezivot/econ424/introductionPortfolioTheory.pdf"
    - "SOA CFE 101 syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes and readings, sha256:a0ad67196006f8749a8a104bb785cf7e3fc7a53d781e0325c0de40315d0d5f84 — https://www.soa.org/globalassets/assets/files/edu/2026/cfe-101/2026-11-cfe-101-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk-Return Trade-Off.md
---

A **Risk-Return Trade-Off** is the choice between a higher expected return and a lower risk, which arises when no available option is better on both. An option that offers less return for the same risk, or more risk for the same return, is **inefficient** and can be dropped. The options that remain form the **efficient frontier**, and the trade-off is a choice among them.

When money can be lent and borrowed at a risk-free rate, the efficient mix of risky assets is the one with the highest excess return per unit of risk, which is

> $$\frac{E(R) - r_f}{\sigma}$$

- $E(R)$ is the expected return of the mix.
- $r_f$ is the risk-free rate.
- $\sigma$ is the standard deviation of the return.

> [!example]- How should this fund be split between the two managers? {Example}
> | | Expected return | Standard deviation |
> | --- | ---: | ---: |
> | Manager A | 9% | 15% |
> | Manager B | 7% | 10% |
>
> The risk-free rate is 3%, and the correlation between the managers' returns is 0.25.
>
> > [!answer]-
> > - The excess returns are 6% and 4%, so each manager alone earns $0.40$ per unit of risk.
> > - For two assets, the best weights are in proportion to $e_A\sigma_B^2 - e_B\rho\sigma_A\sigma_B$ and $e_B\sigma_A^2 - e_A\rho\sigma_A\sigma_B$, where $e$ is the excess return.
> > - In percentages, these are $6(100) - 4(37.5) = 450$ and $4(225) - 6(37.5) = 675$.
> > - The weights are $450/1{,}125 = 40\%$ in A and $60\%$ in B.
> > - The expected return is $0.4(9) + 0.6(7) = 7.8\%$, with a standard deviation of $\sqrt{0.4^2(225) + 0.6^2(100) + 2(0.4)(0.6)(37.5)} = 9.49\%$.
> > - The mix earns $4.8/9.49 = 0.51$ per unit of risk, more than either manager alone, because their results don't move together.

## Moving along the line

Mixing the best risky portfolio with lending or borrowing moves the investor along a straight line, the **capital market line**. An investor who wants less risk lends part of the money, and one who wants more return borrows, but both hold the same risky mix. In practice borrowing costs more than the risk-free rate and an insurer's borrowing is limited, so a target above the best mix's return usually means moving along the frontier into riskier assets.

> [!example]- How can the fund above reach an expected return of 6.6%? {Example}
> - Put a share $w$ in the risky mix and lend the rest: $3 + 4.8w = 6.6$, so $w = 75\%$.
> - That is 30% with manager A, 45% with manager B and 25% at the risk-free rate.
> - The standard deviation falls to $0.75(9.49) = 7.1\%$.

## The trade-off for a whole insurer

An insurer can compare its business units in the same way, with capital measures in place of an asset's return and standard deviation. **Return on capital** is the return. **Capital at risk**, the share of capital lost in a severe event, is the risk.

The [[Risk Appetite|risk appetite]] then removes some choices before the best one is picked:

- A ceiling on capital at risk protects solvency.
- A floor on earnings in a bad year protects profit.
- What remains is ranked by the return for the risk.

> [!example]- Which business mix should this insurer choose? {Example}
> | Mix | Return on capital | 1-in-200 capital at risk |
> | --- | ---: | ---: |
> | P | 8% | 9% |
> | Q | 10% | 13% |
> | R | 9% | 14% |
> | S | 12% | 18% |
>
> The board will not risk more than 15% of capital in a 1-in-200-year event, and it wants a return of at least 10%.
>
> - R is inefficient. Q returns more and risks less.
> - S breaks the 15% ceiling, whatever its return.
> - P is allowed but misses the 10% return.
> - Q is chosen. It meets both conditions and leaves 2% of capital unused below the ceiling.

## Choosing the risk measure

The best choice depends on how risk is measured. Standard deviation counts gains and losses alike. [[Risk Measure|Value at risk]], capital at risk and earnings at risk look only at the bad outcomes, and an insurer's own capital and liabilities enter the last two. Ranking assets by standard deviation can therefore pick a different mix from ranking them by the measure in the risk appetite. Use the measure the board has set.

> [!trap] Choosing the highest return inside the limit
> Passing the limit makes an option allowed, not best. Compare what each extra unit of risk earns. A mix that takes 5% more capital at risk for 0.1% more return may be worse, although both are inside the limit.
