---
aliases: ["Nested Stochastic Modeling", "Stochastic on Stochastic"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:95e8697ba15ec09e129e800a16ae4d7b7b662792d72aabdbd922f4e89f702402
  sources:
    - "SOA, Efficient computation of nested stochastic models (2021), pp. 4-11 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/efficient-computation-nested-stochastic.pdf (sha256 e6362161f9f0479b7eefca8aaab1d4ea87caa16fa197a1ef6ca6015fe1c4c4d5)"
    - "American Academy of Actuaries, PBA Projections Practice Note, Q1.1-Q2.2 — https://actuary.org/wp-content/uploads/2019/12/PBA_Projections_Practice_Note.pdf (sha256 b5d5156c425b6995a352efd7da5b39b2e64732b35763ed47af6b8b1b314cd56a)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nested Stochastic Model.md
---

A **Nested Stochastic Model** is a stochastic model that runs a second set of random scenarios inside each scenario of the first. It is used when the quantity to be projected, such as a reserve, a capital requirement or a hedge value, is itself the result of a stochastic calculation.

The model has two loops:

- The **outer loop** is the projection path along which future cash flows are estimated.
- The **inner loop** calculates a value at each re-valuation point, or node, of the outer path, starting from the conditions the outer path has reached there.

The two loops can use different assumptions. For a [[Equity-Linked Insurance|variable annuity]], the outer paths are real-world scenarios and the inner paths are [[Risk-Neutral Valuation|risk-neutral]] ones that value the guarantee. In a pricing projection, the outer loop can use best estimates while the inner loop uses the prudent estimates a reserve requires.

At a node, the value of a guarantee is the average over the inner paths:

> $$\hat{V} = \frac{1}{M}\sum_{j=1}^{M} PV_j$$

- $M$ is the number of inner paths.
- $PV_j$ is the present value, at the node, of the payoffs on inner path $j$.

> [!example]- What is the guarantee worth at each node, and what loss does the insurer show on this path? {Example}
> On one outer path the insurer revalues a guarantee at the ends of years 1 and 2, with four inner paths at each. The present values are 0, 2, 0 and 6 at the first node, and 5, 0, 12 and 7 at the second. No premiums, claims, interest or hedges arise between the nodes.
>
> > [!answer]-
> > - At the first node, the value is $(0 + 2 + 0 + 6)/4 = 2$.
> > - At the second, it is $(5 + 0 + 12 + 7)/4 = 6$.
> > - The liability rises by $6 - 2 = 4$, so the insurer shows a loss of 4 in year 2 on this path.

## Types of nested model

Nested models are named inner on outer, by whether each loop is stochastic. Only a model with a stochastic inner loop in a stochastic outer loop is stochastic on stochastic.

| Type (inner on outer) | Example |
| :--- | :--- |
| Deterministic on deterministic | A best estimate forecast of term insurance with a deterministic reserve at each node |
| Stochastic on deterministic | A best estimate forecast of universal life with a stochastic reserve at each node |
| Deterministic on stochastic | Risk-based pricing of term insurance over many economic scenarios, with a deterministic reserve |
| Stochastic on stochastic | Risk-based pricing of universal life over many economic scenarios, with a stochastic reserve |

## Outputs

The outer loop's outputs depend on the inner loop's values. They include distributable earnings, the statement of financial position, and projected reserves and capital at each future date. With a stochastic outer loop, each output is a distribution. An insurer can read off the average of its distributable earnings and the chance that its capital ratio falls below target.

## Run time

The number of projections in a stochastic-on-stochastic model is

> $$N = P \times S_{\text{out}} \times K \times S_{\text{in}}$$

- $P$ is the number of policies.
- $S_{\text{out}}$ and $S_{\text{in}}$ are the numbers of outer and inner scenarios.
- $K$ is the number of nodes on each outer path.

> [!example]- How long does this nested model take to run? {Example}
> A block of 100,000 variable annuities is run on 2,000 outer and 2,000 inner scenarios, revalued quarterly for 30 years. The computer handles one million projections a second.
>
> > [!answer]-
> > - There are $K = 4 \times 30 = 120$ nodes on each outer path.
> > - $N = 100{,}000 \times 2{,}000 \times 120 \times 2{,}000 = 4.8 \times 10^{13}$ projections.
> > - The run takes $4.8 \times 10^{13}/10^6 = 4.8 \times 10^7$ seconds, or about 556 days.

[[Model Efficiency]] techniques bring the run time down by grouping policies, cutting the number of scenarios, or replacing the inner loop with a proxy model, a formula fitted to a small number of full inner runs. Each trades some accuracy for speed. Vectorised code and graphics processors make the full calculation faster without approximating it.
