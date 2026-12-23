---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b650afde6001d758fec73f8f7f8ec07263aabbd6a56133fcb51fc52848ae2ec2
  sources:
    - "SOA Research Institute, Predictive Analytics and Machine Learning: Practical Applications for Actuarial Modeling (Nested Stochastic), May 2023, pp. 44–49, sha256:d8896a39b78415cbcd94c211452487b30bb5271daead2905c6ba5a80d3c3cac1 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/predictive-analytics-and-machine-learning.pdf"
    - "Institute and Faculty of Actuaries, Heavy Models, Light Models and Proxy Models, February 2014, pp. 7–11 and 31–34, sha256:6d76d4f5a90382b49a35135e49c65d9366f41958572734450c663a74465b0bdc — https://www.actuaries.org.uk/system/files/documents/pdf/proxy-models-working-party-paper-240214.pdf"
    - "SOA, CP 312 solutions, November 2025, p. 14, sha256:21649ddbca50579bdde867bd8c678f18abf9bd2076609567fc1aa03f06c7f191 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp312-solutions.pdf"
    - "SOA, CP 312 solutions, March 2026, pp. 15–19, sha256:273e884f22a8c7569969298a8f0a39154b224356224e2fc9940c7efc5ad5a772 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp312-solution.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 8–10 and 43–47, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Model Efficiency.md
---

**Model Efficiency** is the accuracy a model gives for the running time it uses. A technique that improves it gives nearly the same answer in much less time, usually by running fewer policies, fewer scenarios or a simpler calculation. Its saving is

> $$\text{Saving} = 1 - \frac{\text{Paths run with the technique}}{\text{Paths run by the full model}}$$

- A path is one policy projected through one scenario.

The saving is weighed against the error the technique adds. The error is found by comparing the two models on a sample both can run, or with an exact formula where one exists. The techniques below matter most for a [[Nested Stochastic Model|nested stochastic model]]. Adding computing power is the alternative. It leaves the result unchanged, but it can be expensive.

| Technique | What it cuts | Suits | Main weakness |
| --- | --- | --- | --- |
| Scenario ranking | Scenarios | Tail measures | No use for an average |
| Importance sampling | Scenarios | Tail measures | Relies on a good guess at the bad scenarios |
| Inforce compression | Policies | Totals for a large block | Loses policy-level values |
| Control variate | Sampling error | Averages with a similar known value | Needs that known value |
| Proxy model | The calculation itself | Many repeated valuations | Unreliable outside the range it was fitted to |

## Scenario ranking

**Scenario ranking** runs a random sample of the policies through every scenario, sorts the scenarios by result, and runs the remaining policies through the worst scenarios only. The scenarios needed for a conditional tail expectation at level $\alpha$ are

> $$N_{\text{tail}} = (1-\alpha)N$$

- $N$ is the number of scenarios in the full set.

A sample may not rank the scenarios exactly as the whole block would. The usual remedies are to run some extra scenarios beyond $N_{\text{tail}}$, and to choose the sample by clustering so that it represents the block. The technique doesn't help an average over all scenarios, because then every scenario is needed.

> [!example]- How much running time does scenario ranking save here? {Example}
> A block has $100{,}000$ policies and $2{,}000$ scenarios, and the reserve is a CTE at the $90\%$ level. The actuary ranks the scenarios with $5{,}000$ policies and runs the rest through the worst $250$.
>
> > [!answer]-
> > - The CTE needs $0.10 \times 2{,}000 = 200$ scenarios, so there are $50$ to spare.
> > - The full model runs $100{,}000 \times 2{,}000 = 200$ million paths.
> > - The ranking run needs $5{,}000 \times 2{,}000 = 10$ million.
> > - The other policies need $95{,}000 \times 250 = 23.75$ million.
> > - The saving is $1 - 33.75/200 = 83\%$.
> > - The reserve is the average of the worst $200$ of the $250$ totals.

## Importance sampling

**Importance sampling** draws more heavily from the scenarios expected to be bad, and gives each of them a smaller weight so that the estimate isn't distorted. If the scenarios are first divided into groups, the weight of each scenario run from group $g$ is

> $$w_g = \frac{N_g}{n_g}$$

- $N_g$ is the number of scenarios in the group.
- $n_g$ is the number run from it.

The groups are formed on a quantity known before the model is run, such as the fund return over the first years.

> [!example]- What weights does this sample need? {Example}
> The $1{,}000$ scenarios are sorted by five-year equity return, and $100$ are run.
>
> | Group | Scenarios | Run | Weight of each |
> | --- | ---: | ---: | ---: |
> | Worst | 100 | 50 | 2 |
> | Middle | 400 | 30 | 13.33 |
> | Best | 500 | 20 | 25 |
>
> - Half of the runs are in the worst tenth, where a tail measure is decided.
> - The weighted count is $50(2) + 30(13.33) + 20(25) = 1{,}000$.
> - Taking equal numbers from each group with equal weights would overstate the chance of a bad scenario.

## Inforce compression

**Inforce compression**, or cluster modelling, replaces a block of policies with a few representative ones. [[K-Means Clustering]] and [[Hierarchical Clustering]] are common methods. The steps are

1. choose the characteristics that drive the result, such as age, duration, account value and guarantee level,
2. put them on one scale, so that a dollar amount doesn't outweigh an age,
3. form the clusters,
4. keep the policy nearest the centre of each cluster,
5. scale that policy up to the size of its cluster.

The value of the block is then

> $$V \approx \sum_{c} s_c\,V_c$$

- $V_c$ is the value of the representative policy of cluster $c$.
- $s_c$ is its scale factor, the cluster's total size divided by the representative policy's size.

A cluster set built for one purpose may not suit another. Clusters that reproduce a statutory reserve may not reproduce GAAP earnings.

> [!example]- What reserve does the compressed block give? {Example}
> Three clusters each have one representative policy.
>
> | Cluster | Total face ($\$$ millions) | Policy's face ($\$$) | Policy's reserve ($\$$) |
> | --- | ---: | ---: | ---: |
> | A | 30 | 50,000 | 2,000 |
> | B | 45 | 150,000 | 9,000 |
> | C | 20 | 100,000 | 1,500 |
>
> > [!answer]-
> > - The scale factors are $600$, $300$ and $200$.
> > - The reserves are $600(2{,}000) = 1.2$ million, $300(9{,}000) = 2.7$ million and $200(1{,}500) = 0.3$ million.
> > - The block's reserve is about $\$4.2$ million.
> > - The model has lost the reserve of any single policy other than the three it ran.

**Random sampling** cuts scenarios instead of policies. Each policy is run through its own random sample of the scenarios. It estimates a block's total well, and says little about individual policies.

## Control variates

A **control variate** is a second quantity that moves with the one being estimated and whose exact expected value is known. The estimate of $E[f]$ is

> $$\hat f = \bar f - \bar g + E[g]$$

- $\bar f$ is the simulated average of the quantity wanted.
- $\bar g$ is the simulated average of the control, on the same paths.
- $E[g]$ is the control's exact expected value.

Its standard error is

> $$\text{SE} = \frac{\text{SD}(f-g)}{\sqrt{N}}$$

- $N$ is the number of paths.

The technique helps when $f$ and $g$ are so closely related that their difference varies less than $f$ does. **Antithetic variates** also reduce the error: each random path is paired with its mirror image, so that high and low results tend to offset.

> [!example]- How much does the control variate improve this estimate? {Example}
> Four paths give an exotic option payoff $f$ and an ordinary option payoff $g$, whose exact mean is $5.2$.
>
> | Path | $f$ | $g$ | $f - g$ |
> | ---: | ---: | ---: | ---: |
> | 1 | 12 | 10 | 2 |
> | 2 | 4 | 4 | 0 |
> | 3 | 0 | 1 | –1 |
> | 4 | 10 | 9 | 1 |
>
> > [!answer]-
> > - The averages are $\bar f = 6.5$ and $\bar g = 6.0$, so $\hat f = 6.5 - 6.0 + 5.2 = 5.7$.
> > - The sample standard deviation of $f$ is $5.51$, so its standard error is $5.51/\sqrt{4} = 2.75$.
> > - The standard deviation of $f - g$ is $1.29$, so the standard error is $0.65$.
> > - Matching that without the control would take about $(2.75/0.65)^2 \approx 18$ times as many paths.

## Proxy models

A **proxy model**, or light model, is a fast formula fitted to the results of a slower, heavy model. It models another model, not the real world. Most proxies are a weighted sum:

> $$y(s) \approx \sum_{k=1}^{K} \beta_k X_k(s)$$

- $y(s)$ is the heavy model's result in scenario $s$.
- $X_k(s)$ is a chosen function of the scenario's risk drivers.
- $\beta_k$ is its coefficient, usually found by least squares.

The choice of $X_k$ names the type:

1. A **replicating polynomial** uses powers and products of the risk drivers. It is general, but its coefficients have no meaning of their own, and it can go badly wrong outside the fitted range.
2. A [[Replicating Portfolio|replicating portfolio]] uses the values of traded assets. It is easier to interpret, but only covers market risks.
3. A **commutation function** proxy uses actuarial present values.

Least squares Monte Carlo is a way to fit such a formula. It uses a very large number of fitting scenarios, each valued with only a few inner paths.

> [!example]- Is this proxy accurate enough for a 99.5% capital requirement? {Example}
> A liability is approximated by $y = 100 - 40r + 60r^2$, where $r$ is the equity return. Two scenarios that weren't used in the fit are checked. The heavy model gives $118.5$ at $r = -30\%$ and $96.2$ at $r = 10\%$.
>
> > [!answer]-
> > - At $r = -30\%$ the proxy gives $100 + 12 + 5.4 = 117.4$, an error of $-1.1/118.5 = -0.9\%$.
> > - At $r = 10\%$ it gives $100 - 4 + 0.6 = 96.6$, an error of $0.4/96.2 = 0.4\%$.
> > - Capital depends on the tail, so the first error matters more, and the proxy understates the liability there.
> > - The test should be repeated on more tail scenarios, comparing the 99.5th percentile from the two models. A percentile can be accurate even where single scenarios aren't, because errors of opposite sign offset.

A proxy is refitted when the business, the assumptions or the market moves away from the conditions it was fitted to. [[Model Validation]] covers the tests.

> [!trap] Using a tail technique for an average
> Scenario ranking drops the good scenarios. An average or a best estimate reserve needs them.
