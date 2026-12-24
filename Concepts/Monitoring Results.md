---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:51fc05a3be3d68fad2b9896191dd41030edc46f3c8613462aa74c32e6492681a
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, pp. 351-353 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464)"
    - "SOA, FAP module objectives (2020), monitoring section — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "ASOP No. 2 (2021), sections 3.4.2.2-3.4.2.3 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/12/asop002_204-2.pdf (sha256 c382b936a659fc265ace0a5541868c527e390f62866b2e75be5a256a28918ab2)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Monitoring Results.md
---

**Monitoring Results** is the comparison of actual experience with the results a solution was expected to produce, followed by an explanation of the differences and a decision on what to change. It is the third stage of the [[Actuarial Control Cycle|actuarial control cycle]], after the problem is defined and the solution designed.

Monitoring covers these tasks:

1. Identify the results to be monitored.
2. Gather the data.
3. [[Data Validation|Validate the data]].
4. Analyze the experience.
5. Find the source of the deviations.
6. Identify solutions to the problems found.
7. Communicate and document the work.

Monitoring is needed even after a sound solution, because the environment can change the problem. It also shows where the solution could be better.

## Expected claims between two valuations

[[Unpaid Claims]] are monitored between full reserve reviews by comparing the claims that emerge with the claims the last review implied. For one accident year, the expected reported claims in the interval are

> $$E = \frac{U - R}{1 - p_0} \times (p_1 - p_0)$$

- $U$ is the ultimate claims selected at the last review.
- $R$ is the claims reported at the last review.
- $p_0$ is the percentage reported at the last review.
- $p_1$ is the percentage reported at the monitoring date, from the same development pattern.

The first factor is the [[IBNR]] per unit of percentage unreported, and the second is the percentage expected to be reported in the interval. Paid claims are monitored the same way with the percentage paid. Interpolating linearly between annual ages is not appropriate for immature years, whose claims are reported unevenly over the year.

> [!example]- How do this accident year's reported claims compare with the claims expected? {Example}
> At the last review the ultimate was $\$10{,}000$ thousand, reported claims were $\$6{,}000$ thousand and 60% of claims were expected to be reported. Six months later 75% should be reported, and reported claims are $\$7{,}800$ thousand.
>
> > [!answer]-
> > - The IBNR is $10{,}000 - 6{,}000 = \$4{,}000$ thousand.
> > - The expected reported claims are $4{,}000/0.40 \times 0.15 = \$1{,}500$ thousand.
> > - The actual reported claims are $7{,}800 - 6{,}000 = \$1{,}800$ thousand.
> > - Actual exceeds expected by $\$300$ thousand, or 20%.

## Explaining a deviation

A deviation doesn't say by itself what to change. When reported claims exceed the expected amount, there are three responses:

| Reading of the deviation | Response |
| :--- | :--- |
| Claims were reported faster than usual, and the ultimate is unchanged | Reduce the IBNR by the excess |
| The excess is random or a one-time large claim | Leave the IBNR as it was, so the ultimate rises by the excess |
| Claims are running worse than assumed for the whole year | Increase the IBNR |

The choice needs an investigation: a change in claim settlement or case reserving, a single large claim, a change in the business written, or an error in the data. [[Actual vs Expected Analysis]] sets out the comparison for mortality, lapses and expenses, and an [[Experience Study|experience study]] revises the assumption.

> [!trap] Changing the assumption at the first deviation
> One period's deviation may be random. The source is found and the [[Credibility|credibility]] of the data considered before an assumption is revised, and the reasons are documented whether or not it changes.
