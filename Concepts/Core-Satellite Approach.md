---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:68920b7c2354c565ffe8cad8db22e7c233edce3f3b604e3f08044df9e240c708
  sources:
    - "Research Foundation of the ICFA, Controlling Misfit Risk in Multiple-Manager Investment Programs (1998), chapters 1 and 3 and appendix A, sha256:3acba999f8bef222c3aa2c6993b88d06d155724c38262cf6ac5e2bc5bdc7eee4 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Core-Satellite Approach.md
---

The **Core-Satellite Approach** is a way of building a portfolio with most of the money in an index or enhanced index portfolio, the **core**, and the rest with a few active managers, the **satellites**. It spends the investor's fees and active risk where there is the best chance of a return above the benchmark.

If the managers' active returns are uncorrelated, the expected active return and active risk of the whole portfolio are

> $$E(R_A) = \sum_j w_j\,\alpha_j$$
>
> $$\sigma_A = \sqrt{\sum_j w_j^2\,\sigma_j^2}$$

- $w_j$ is the share of the portfolio with manager $j$.
- $\alpha_j$ is the active return expected from that manager.
- $\sigma_j$ is that manager's active risk.

> [!example]- What information ratio does this core-satellite portfolio have? {Example}
> | Manager | Weight | Expected active return | Active risk |
> | :--- | ---: | ---: | ---: |
> | Index core | 60% | 0% | 0% |
> | Satellite 1 | 25% | 2% | 5% |
> | Satellite 2 | 15% | 3% | 8% |
>
> > [!answer]-
> > - The expected active return is $0.25(2\%) + 0.15(3\%) = 0.95\%$.
> > - The active risk is $\sqrt{(0.25 \times 5\%)^2 + (0.15 \times 8\%)^2} = 1.73\%$.
> > - The information ratio is $0.95/1.73 = 0.55$, against 0.40 and 0.375 for the satellites alone.
> > - The improvement comes from combining two independent managers. The core only scales the active risk down.

## Reasons for and against

| For | Against |
| :--- | :--- |
| Lower fees, because active fees are paid on a small part | The investor has to find satellites with skill |
| The core holds the benchmark's market risk | Satellites with the same style bring a bet nobody chose |
| Total active risk is easy to set through the weights | More managers to monitor |
| Satellites can be replaced without selling the core | Rebalancing takes money from the satellite that has done best |

## Completeness fund

A set of active managers seldom adds up to the investor's target. A **completeness fund** is a portfolio built to fill the gap, so that the total has the target's exposures. Its weights are

> $$c_k = T_k - \sum_j w_j\,B_{j,k}$$

- $T_k$ is the target's weight in sector or style $k$.
- $B_{j,k}$ is the weight of $k$ in manager $j$'s benchmark.

The difference between the managers' combined benchmark and the target is called **misfit**.

> [!example]- What completeness fund brings these managers back to the target? {Example}
> | Sector | Target | Managers' combined benchmark | Completeness fund |
> | :--- | ---: | ---: | ---: |
> | Financials | 35% | 28% | +7% |
> | Energy | 18% | 10% | +8% |
> | Technology | 10% | 22% | −12% |
> | Other | 37% | 40% | −3% |
>
> > [!answer]-
> > - Each weight is the target less the managers' combined benchmark. They add to zero.
> > - The fund is long financials and energy and short technology.
> > - An investor that can't sell short puts part of its money in a long-only fund that leans the same way, which leaves some misfit.

A completeness fund has to be rebuilt as the managers and the target change, and it costs money to trade. It can also cancel part of a gain the investor meant to keep if a manager's skill lies in its style.

> [!trap] Building the fund from the managers' holdings
> Offset the gap between the managers' benchmarks and the target. A fund that offsets their current holdings also cancels the stock selection they are paid for.
