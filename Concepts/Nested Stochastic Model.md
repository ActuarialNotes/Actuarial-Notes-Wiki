---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:929b51b3bc136eefac4f7d9626c770555541aa8f58be67751da2a646b0ab0b74
  sources:
    - "SOA Research Institute, Predictive Analytics and Machine Learning: Practical Applications for Actuarial Modeling (Nested Stochastic), May 2023, pp. 44–49, sha256:d8896a39b78415cbcd94c211452487b30bb5271daead2905c6ba5a80d3c3cac1 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/predictive-analytics-and-machine-learning.pdf"
    - "SOA, CP 312 solutions, March 2026, pp. 15–19, sha256:273e884f22a8c7569969298a8f0a39154b224356224e2fc9940c7efc5ad5a772 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp312-solution.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 8–10 and 43–47, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Nested Stochastic Model.md
---

A **Nested Stochastic Model** is a projection in which a stochastic calculation is run at future dates inside each projected scenario. The projected scenarios are the **outer loop**. At chosen dates along each outer scenario, called **nodes**, a new set of random paths branches off, and these are the **inner loop**. The inner loop gives a value at the node, such as a reserve, a fair value or a required capital amount. With $n$ inner paths, that value is

> $$\hat V_{j,t} = \frac{1}{n}\sum_{i=1}^{n} \text{PV}_{t}^{(i)}$$

- $\hat V_{j,t}$ is the value at time $t$ in outer scenario $j$.
- $\text{PV}_t^{(i)}$ is the present value at time $t$ of the cash flows on inner path $i$, which starts from the state of outer scenario $j$ at time $t$.

A value based on a tail measure, such as a conditional tail expectation, averages only the worst inner paths.

> [!example]- What is the guarantee worth at time 1 in each outer scenario? {Example}
> A fund-linked contract guarantees $100$ at time 2. The interest rate is $5\%$ a year. Two outer scenarios give the fund value at time 1, and four equally likely risk-neutral inner paths give it at time 2.
>
> | Outer scenario | Fund at time 1 | Fund at time 2 on the inner paths |
> | --- | ---: | --- |
> | Down | 90 | 68, 87, 102, 121 |
> | Up | 110 | 92, 108, 123, 139 |
>
> > [!answer]-
> > - Each inner set averages the fund at time 1 with interest: $90(1.05) = 94.5$ and $110(1.05) = 115.5$.
> > - In the down scenario the guarantee pays $32$, $13$, $0$ and $0$, so its value is $11.25/1.05 = 10.71$.
> > - In the up scenario it pays $8$, $0$, $0$ and $0$, so its value is $2/1.05 = 1.90$.
> > - The outer loop shows how the value of the guarantee depends on the market, which one valuation at time 0 cannot show.

## Outer and inner scenarios

The two loops answer different questions, so they often use different scenarios.

| | Outer loop | Inner loop |
| --- | --- | --- |
| Question | What could happen to the business? | What is the contract worth at this node? |
| Starting point | Today | The market and policy values at the node |
| Scenarios | Real-world, or a few deterministic ones | Risk-neutral for a fair value; real-world for a reserve or capital amount defined that way |
| Output | A distribution of profit, reserves or capital | One value for each node |

[[Risk-Neutral Valuation|Risk-neutral]] scenarios price a guarantee consistently with the market. They do not describe how likely an outcome is, so they are not used as the outer loop to estimate the chance of a loss.

> [!example]- Which scenarios should each loop use? {Example}
> An insurer wants the distribution of its hedged profit over ten years on a block of variable annuities. The hedge is rebalanced on the fair value of the guarantees.
>
> - The outer loop uses real-world scenarios, because the output is a distribution of profit.
> - The inner loop uses risk-neutral paths, because it finds the fair value of the guarantees at each node.
> - To find the [[Option Greeks|Greeks]] for the hedge, the inner paths are run again from a shocked starting point, such as a fund value $1\%$ lower.

## Comparison with a projection from time zero

A simpler model fixes the reserves or their assumptions at time 0 and carries them along every scenario. It is fast, and it is adequate when future values depend little on the path. A nested model is needed when they do depend on it. Common cases are

1. fair values and hedges for guarantees in [[Equity-Linked Insurance|equity-linked insurance]],
2. projections of [[Principles-Based Reserving|principle-based reserves]] or of required capital for pricing and planning,
3. solvency projections that revalue the balance sheet after a year of stress.

In these cases, values fixed at time 0 can misstate the reserve, and so the profit, in the scenarios that matter most.

> [!example]- What does a time-0 factor miss in the first example? {Example}
> A simple model holds a reserve of $6.31$ at time 1 in both outer scenarios, the average of $10.71$ and $1.90$.
>
> - In the down scenario the reserve is too low by about $4.4$.
> - In the up scenario it is too high by about $4.4$.
> - The average is right, but the model shows no strain when the market falls.

## Running time

If the inner loop is run for every policy at every node, the number of paths the model projects is

> $$\text{Paths} = P \times M \times K \times n$$

- $P$ is the number of policies or model points.
- $M$ is the number of outer scenarios.
- $K$ is the number of nodes on each outer scenario.
- $n$ is the number of inner paths at each node.

Because the numbers multiply, a cut in any of them cuts the total in proportion. [[Model Efficiency]] covers the ways to do this.

> [!example]- How much does grouping policies and valuing less often save? {Example}
> A model has $20{,}000$ policies, $500$ outer scenarios, $40$ quarterly nodes and $1{,}000$ inner paths. It is changed to $400$ model points and $10$ annual nodes.
>
> - At first there are $20{,}000 \times 500 \times 40 \times 1{,}000 = 400$ billion paths.
> - After the change there are $400 \times 500 \times 10 \times 1{,}000 = 2$ billion.
> - Grouping divides the total by $50$ and annual nodes divide it by $4$, so it falls by a factor of $200$.
> - The reserve is no longer known between year ends, and policy-level values are lost.

> [!trap] Swapping the two sets of scenarios
> Risk-neutral outer scenarios give a distribution that isn't a forecast. Real-world inner paths discounted at the risk-free rate don't give a market-consistent value.
