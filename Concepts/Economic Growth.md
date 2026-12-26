---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5dd57cf2f937cecd15b7b6e8ecc4dc441ff9c82b14d44931378011ff2f84e0c8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Economic Growth.md
---

**Economic Growth** is the increase in the quantity of goods and services an economy produces over time. It is measured by the percentage change in real [[Gross Domestic Product|gross domestic product]] (GDP), which leaves out the change in prices:

> $$g = \frac{Y_t - Y_{t-1}}{Y_{t-1}}$$

- $g$ is the growth rate for the year.
- $Y_t$ is real GDP in year $t$.

Growth compounds. At a constant rate, real GDP after $n$ years is $Y_0(1+g)^n$, so a small difference in the rate becomes a large difference in output over decades.

> [!example]- Two countries start with real GDP of $\$40{,}000$ per person. How far apart are they after 25 years of 1% and 3% growth? {Example}
> - At 1% the first reaches $40{,}000 \times 1.01^{25} = \$51{,}297$.
> - At 3% the second reaches $40{,}000 \times 1.03^{25} = \$83{,}751$.
> - The second country's output per person is 1.63 times the first's.

## Growth per person

Living standards depend on output per person, so growth is often measured on real GDP per capita:

> $$1 + g_{pc} = \frac{1+g}{1+n}$$

- $g_{pc}$ is the growth rate of real GDP per person.
- $n$ is the growth rate of the population.

> [!example]- Real GDP grows 3% and the population grows 1%. How fast does output per person grow? {Example}
> - $1 + g_{pc} = 1.03/1.01 = 1.0198$.
> - Output per person grows 1.98%, close to the difference of the two rates.

## Sources of growth

Sustained growth comes from higher **labour productivity**, the output of each worker or hour worked. Three things raise it:

| Source | Meaning | Example |
| :--- | :--- | :--- |
| Physical capital | Plant, equipment and infrastructure | A new road or a faster machine |
| Human capital | Workers' education, experience and skill | A larger share of workers with a degree |
| Technology | Inventions, and their use in new products and ways of working | The transistor |

An increase in physical or human capital per worker is **capital deepening**. A country's legal system matters too, because people invest more readily where property and contracts are protected.

> [!trap] Reading growth in nominal GDP as economic growth
> Nominal GDP also rises when prices rise. If nominal GDP grows 5% and prices grow 4%, real GDP grows only $1.05/1.04 - 1 = 0.96\%$.
