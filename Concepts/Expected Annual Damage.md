---
aliases:
  - EAD
  - Average Annual Damage
  - Estimated Annual Damages
  - Average Annual Loss
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5f9b9ee16540cd4290e789cfd1d2e90c466666ebf33c528962de0ad6a5209791
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expected Annual Damage.md
---

**Expected Annual Damage** (EAD) is the flood damage a place can expect per year, averaged over floods of every size weighted by how often each happens. It is the [[Expected Loss|expected loss]] per year from flooding. Plotting each flood's total damage $D$ against the annual probability $p$ that the flood is exceeded gives a damage-frequency curve $D(p)$, and the expected annual damage is the area under it:

> $$\text{EAD} = \int_0^1 D(p)\, dp$$

- A flood with a [[Return Period|return period]] of $T$ years has $p = 1/T$.

The damage of each flood comes from running [[Stage-Damage Curve|stage-damage curves]] over every building in the flood's extent, and adding indirect damage.

## Estimating it from a few floods

Damage is usually modelled for a few floods, with annual exceedance probabilities $p_1 > p_2 > \cdots > p_k$ and damages $D_1, D_2, \ldots, D_k$. The area under the curve is then approximated by trapezoids between neighbouring floods:

> $$\text{EAD} \approx \sum_{i=1}^{k-1} \left(p_i - p_{i+1}\right) \frac{D_i + D_{i+1}}{2}$$

- $p_1$ is the most frequent flood that does damage, so $D_1 = 0$ is usual.

> [!example]- What is this town's expected annual damage? {Example}
> The town's modelled floods do this much damage:
>
> | Flood | Exceedance probability | Damage ($M) |
> | :--- | ---: | ---: |
> | 1-in-5 | 0.200 | 0 |
> | 1-in-20 | 0.050 | 4 |
> | 1-in-100 | 0.010 | 12 |
> | 1-in-500 | 0.002 | 20 |
>
> > [!answer]-
> > - Between 0.200 and 0.050 the area is $0.150 \times (0 + 4)/2 = 0.300$, in $\$$M.
> > - Between 0.050 and 0.010 it is $0.040 \times (4 + 12)/2 = 0.320$.
> > - Between 0.010 and 0.002 it is $0.008 \times (12 + 20)/2 = 0.128$.
> > - The expected annual damage is $0.300 + 0.320 + 0.128 = 0.748$, or $\$748{,}000$ a year, before floods rarer than 1-in-500 are added.

## Comparing mitigation measures

Repeating the estimate with a mitigation measure in place gives the reduction in expected annual damage, which is compared with the measure's annualized cost. In the [[Federal Flood Damage Estimation Guidelines for Buildings and Infrastructure (NRCan - 2021)|federal flood damage guidelines]], this comparison is how a measure's benefit is judged. A measure is worth building when

> $$\text{EAD}_{\text{without}} - \text{EAD}_{\text{with}} > \text{Annualized Cost}$$

- $\text{EAD}_{\text{without}}$ and $\text{EAD}_{\text{with}}$ are the expected annual damage without and with the measure.
- $\text{Annualized Cost}$ is the measure's construction and upkeep cost spread evenly over its life.

> [!example]- A berm costs $\$500{,}000$ a year once annualized. Is it worth building for the town above? {Example}
> The berm holds back every flood up to the 1-in-100 flood, so with it the damages are $0$, $0$, $0$ and $\$20$M.
>
> > [!answer]-
> > - With the berm, only the last trapezoid has damage: $0.008 \times (0 + 20)/2 = 0.080$, or $\$80{,}000$ a year.
> > - The reduction is $748{,}000 - 80{,}000 = \$668{,}000$ a year.
> > - The reduction is more than the $\$500{,}000$ annualized cost, so the berm is worth building.

## Average annual loss in flood insurance

Insurers and catastrophe models call the same quantity the average annual loss (AAL), computed for each property from a simulated set of flood events. [[Designing Flood Insurance to Maximize Public Benefits in High-Risk Areas (Bourdeau-Brien et al. - 2026)|Bourdeau-Brien et al. (2026)]] apply the [[Deductible|deductible]] and [[Policy Limit|policy limit]] to each simulated loss to get the average annual insured loss, and the difference between the two is the uninsured part.

The AAL is concentrated in few properties. The [[GOC Flood Risks|Task Force on Flood Insurance and Relocation]] estimated Canada's residential flood AAL at $\$2.97$ billion, of which the riskiest 10% of residences contribute 89.3%.

> [!trap] Stopping at the rarest modelled flood
> The trapezoids end at the rarest flood modelled, so every rarer flood is left out and EAD is understated. The Task Force's estimate was higher than earlier ones partly because it counted floods beyond the 1-in-1000 year return period.
