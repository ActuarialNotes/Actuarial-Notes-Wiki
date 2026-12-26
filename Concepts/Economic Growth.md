---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:fd88ee290b2bd0635d83fabb8a53b518388bb7f20f29abf8e4b2866fb17a1974
  sources:
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), growth as a long-run process; output per capita; sha256:7d79884e3858a5b2b1720bf931f6f438ca5c012249e451bfcd018250be41f85d — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s26-01-the-significance-of-economic-g.html"
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), sources of growth; sha256:9e14f3eb7b15a9d0108760854227fd8ba696af3b083ccf4e86b198fa56ae0506 — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s26-03-determinants-of-economic-growt.html"
    - "Principles of Economics, v. 2.0 (Saylor Academy open edition), human capital, capital and technology; sha256:08a27fdef10fca34d2fbfdbeef23ec4689b6cb117756316bb973c748d9b36c7b — https://saylordotorg.github.io/text_principles-of-economics-v2.0/s05-01-factors-of-production.html"
    - "Economic Growth (Reserve Bank of Australia), real and nominal growth; sha256:e9c6b44523f514dc9c1dce0481a011c11f4efbe7d48b70ebcba4fa8f41cd044f — https://www.rba.gov.au/education/resources/explainers/economic-growth.html"
    - "Productivity (Reserve Bank of Australia), labour productivity and its drivers; sha256:708055d4bb7b81c15c181ae289407bf34435d8b46ceec594ec1c645553f5e610 — https://www.rba.gov.au/education/resources/explainers/productivity.html"
    - "How Capital Deepening Affects Labor Productivity (St. Louis Fed, April 2018), What Is Capital Deepening?; sha256:3eab79a61a93fdae9f03473834ed26c404921004c63bca2fb03e9602b73662f3 — https://www.stlouisfed.org/on-the-economy/2018/april/capital-deepening-affects-labor-productivity"
    - "Why Are Some Countries Rich and Others Poor? (St. Louis Fed Page One Economics, September 2017), Institutions Matter; sha256:f38269d6e3561952042f789c55ca45b0520b9476ed3e603a3a5699d65a29b676 — https://www.stlouisfed.org/publications/page-one-economics/2017/09/01/why-are-some-countries-rich-and-others-poor"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Economic Growth.md
---

**Economic Growth** is the sustained increase in the quantity of goods and services an economy produces over time. It is usually measured by the percentage change in real [[Gross Domestic Product|gross domestic product]] (GDP), which leaves out the change in prices:

> $$g = \frac{Y_t - Y_{t-1}}{Y_{t-1}}$$

- $g$ is the growth rate for the year.
- $Y_t$ is real GDP in year $t$.

A single year's change also reflects short-run ups and downs, so growth is best judged over a long period.

Growth compounds. At a constant rate, real GDP after $n$ years is $Y_0(1+g)^n$, so a small difference in the rate becomes a large difference in output over decades.

> [!example]- Two countries start with real GDP of $\$40{,}000$ per person. How far apart are they after 25 years of 1% and 3% growth? {Example}
> - At 1% the first reaches $40{,}000 \times 1.01^{25} = \$51{,}297$.
> - At 3% the second reaches $40{,}000 \times 1.03^{25} = \$83{,}751$.
> - The second country's output per person is 1.63 times the first's.

## Growth per person

Output per person is a common gauge of a country's material standard of living, so growth is often measured on real GDP per capita:

> $$1 + g_{pc} = \frac{1+g}{1+n}$$

- $g_{pc}$ is the growth rate of real GDP per person.
- $n$ is the growth rate of the population.

> [!example]- Real GDP grows 3% and the population grows 1%. How fast does output per person grow? {Example}
> - $1 + g_{pc} = 1.03/1.01 = 1.0198$.
> - Output per person grows 1.98%, close to the difference of the two rates.

## Sources of growth

**Labour productivity** is the output of each worker or of each hour worked. In the long run, productivity growth is the main driver of higher living standards. Three things raise labour productivity:

| Source | Meaning | Example |
| :--- | :--- | :--- |
| Physical capital | Plant, equipment and infrastructure | A new road or a faster machine |
| Human capital | Workers' education, experience and skill | A larger share of workers with a degree |
| Technology | New knowledge, and its use in new products and ways of working | Software that speeds up a task |

An increase in physical capital for each hour worked is **capital deepening**. A country's legal system matters too, because people are more likely to invest where property rights are secure and the rule of law holds.

> [!trap] Reading growth in nominal GDP as economic growth
> Nominal GDP also rises when prices rise. If nominal GDP grows 5% and prices grow 4%, real GDP grows only $1.05/1.04 - 1 = 0.96\%$.
