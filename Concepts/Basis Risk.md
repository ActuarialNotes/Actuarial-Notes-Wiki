---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ac2674a4053182587de85df6e2999142e55e1501c14b91c656d5e177641cbec0
  sources:
    - "Milliman, How effective is variable annuity guarantee hedging? (2016), p.8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf"
    - "SOA, variable annuity hedging survey (2007), PDF pp.15-16, sha256:aab666f6b40b7ff7365d789b9f43cd6e4ff4af182e1a02b8541ae46b040f639c — https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf"
    - "Bohner, Missouri S&T Math 5737 lecture notes, Chapter 3, Definition 3.4 and Theorem 3.5, sha256:56ea9cf4483ae797dbbd4abe081f1d35a5ef5ad2683f5562d80ff4663b7c1e4f — https://web.mst.edu/~BOHNER/math5737-26/5737-chap3.pdf"
    - "SOA, INV 201 March 2026 solutions, Question 7(a), pp.26-27, sha256:e9bf394ca329d071b3a527a5fe3a79b81d6853d279c0ca36de62e6e3528e69cd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.pdf"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 7.3.1, p.154, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Basis Risk.md
---

**Basis Risk** is the risk that a hedge and the position it protects don't move by matching amounts, so that the hedge leaves an unexpected gain or loss. It arises when the hedging instrument follows a different asset, index or date from the exposure. For an exposure of size $A$ hedged by shorting $hA$ of an index, the result before costs is

> $$A\,(R_F - h\,R_I)$$

- $R_F$ is the return on the asset that drives the exposure.
- $R_I$ is the return on the index used in the hedge.
- $h$ is the hedge ratio.

The variance of this result is smallest when $h = \rho\,\sigma_F/\sigma_I$, the [[Hedging#The minimum-variance hedge ratio|minimum-variance hedge ratio]]. The standard deviation that remains is

> $$A\,\sigma_F\sqrt{1 - \rho^2}$$

- $\sigma_F$ and $\sigma_I$ are the standard deviations of the two returns.
- $\rho$ is their [[Correlation|correlation]].

> [!example]- How much risk is left after hedging this fund with an index? {Example}
> An insurer's guarantees cost it money when an actively managed fund falls, in the same amounts as if it owned $\$40$ million of the fund. The fund's yearly return has a standard deviation of $17\%$, the index's is $18\%$, and their correlation is $0.95$.
>
> > [!answer]-
> > - The hedge ratio is $0.95 \times 0.17/0.18 = 0.897$, so the insurer shorts $\$35.9$ million of index futures.
> > - The unhedged standard deviation is $40 \times 17\% = \$6.80$ million.
> > - The standard deviation left is $6.80\sqrt{1 - 0.95^2} = \$2.12$ million.
> > - A correlation of $0.95$ still leaves $31\%$ of the standard deviation.
> > - Suppose the fund then falls $12\%$ and the index $9\%$. The exposure loses $\$4.80$ million, the futures gain $\$3.23$ million, and basis risk costs $\$1.57$ million.

## Where it comes from

- **Fund and index.** Policyholders hold managed funds, and the insurer can short only an index. The insurer maps each fund to a mix of indexes, by regression on past returns or from the fund's benchmark weights. The error in that mapping can be a large part of what a variable annuity hedge misses.
- **Futures and index.** A futures price doesn't follow its index exactly, and the two may be recorded at different times of day. This part is much smaller.
- **Maturity.** A hedge that ends before the exposure does has to be replaced at prices not known today.

## Measuring it

Insurers measure basis risk by the $R^2$ of a regression of fund returns on index returns, or by the standard deviation of the difference between the two, called the **tracking error**.

> [!example]- What does an $R^2$ of 0.90 say about the hedge? {Example}
> - With one index, $R^2 = \rho^2$.
> - The hedge removes $90\%$ of the variance.
> - It leaves $\sqrt{0.10} = 31.6\%$ of the standard deviation.

## Reducing it

- Limit the funds policyholders can choose to passive index funds, which follow the instruments used in the hedge.
- Map each fund to several indexes and update the weights.
- Design the product on an index. A registered index-linked annuity credits a return based on an index itself, so options on that index match it closely. A traditional variable annuity on managed funds doesn't have this advantage.

Under OSFI's LICAT guideline, a hedge on an asset that doesn't match the fund earns less credit, based on the correlation of their weekly returns.

> [!trap] Reading a high correlation as a small residual
> The remaining standard deviation is proportional to $\sqrt{1 - \rho^2}$, not to $1 - \rho$. At $\rho = 0.95$ it is $31\%$, not $5\%$.
