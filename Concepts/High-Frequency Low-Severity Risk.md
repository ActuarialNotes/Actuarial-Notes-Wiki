---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e918499bc29ca3ac9dc11e883ee923b1c4a581f6171d5d8a09b0a8814fa5f27f
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.36, 102, 431 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464)"
    - "SOA, General Insurance Operations (Study Note, May 2025), PDF p.22 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.230-231 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF p.122 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/High-Frequency Low-Severity Risk.md
---

A **High-Frequency Low-Severity Risk** is a risk that produces many claims, each of them small. Automobile physical damage is a typical example. The total cost tends to be stable from year to year because no single claim makes much difference to it.

A total can come from many small claims or a few large ones. If the number of claims follows a [[Poisson Distribution|Poisson distribution]], the variation of the total relative to its mean is

> $$\text{CV of Total} = \sqrt{\frac{1 + \text{CV}_X^2}{\lambda}}$$

- $\lambda$ is the expected number of claims.
- $\text{CV}_X$ is the [[Coefficient of Variation|coefficient of variation]] (CV) of the size of one claim, its standard deviation divided by its mean.

A larger claim count makes the total more predictable, which is the [[Law of Large Numbers|law of large numbers]] at work.

> [!example]- Two lines each expect $\$20$ million of claims a year. How variable is each total? {Example}
> Line A expects 10,000 claims averaging $\$2{,}000$. Line B expects 2 claims averaging $\$10$ million. In both lines the claim count is Poisson and claim sizes have a CV of $1$.
>
> > [!answer]-
> > - For Line A the CV of the total is $\sqrt{2/10{,}000} = 1.4\%$, a standard deviation of about $\$0.28$ million.
> > - For Line B it is $\sqrt{2/2} = 100\%$, a standard deviation of $\$20$ million.
> > - The two lines have the same expected cost, but only Line A's experience in one year says much about the next.

## What it means for data

- **The insurer's own data is often enough.** With many claims the experience has high [[Credibility|credibility]]. A common full credibility standard is 1,082 claims, which gives a $90\%$ chance that observed experience is within $5\%$ of its expected value when claims are all the same size. A line with thousands of claims can pass it in one year.
- **Finer detail is possible.** Splitting the data by territory, coverage or type of claim makes each group more alike, and a large volume keeps the groups credible.
- **Counts are analyzed as well as amounts.** Trending [[Frequency|frequency]] and [[Severity|severity]] separately shows what is driving a change.

## What it means for estimates

The [[Chain Ladder Method|chain ladder method]] suits these lines, provided claims are reported steadily and are spread evenly through the year. Estimates of unpaid claims tend to be more accurate than for a [[Low-Frequency High-Severity Risk|low-frequency, high-severity risk]] of the same total cost.

Adjusters often set each [[Case Reserves|case reserve]] at an average value instead of reviewing the claim in detail. The error on one claim may be large, but the errors largely offset across thousands of claims.

> [!trap] Assuming a large claim count makes the estimate safe
> A large number of claims reduces random error only. A change that touches every claim, such as repair cost [[Inflation|inflation]] or a new way of setting case reserves, moves the whole total and does not average out.
