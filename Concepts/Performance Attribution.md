---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3396a94687470b5179e18a4fd68c8a6969deaa76dc1580c9f17ac1dcbd70b67
  sources:
    - "Bacon, Performance Attribution: History and Progress (CFA Institute Research Foundation, 2019), printed pp. 10-17 — https://www.cfainstitute.org/-/media/documents/book/rf-lit-review/2019/rflr-performance-attribution.pdf (sha256 be42a885a69eb5ca6a8f3da3e0def063e6cafdad1bfaaa2a204927889ea16ffa)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), Session 8 pp. 91-101 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Performance Attribution.md
---

**Performance Attribution** is the splitting of a portfolio's return relative to its [[Investment Benchmark|benchmark]] into the effects of the decisions that produced it. In the Brinson model those decisions are how much to hold in each segment and which securities to hold within it. The active return is

> $$R_P - R_B = \sum_i \left(A_i + S_i + I_i\right)$$

- $R_P$ and $R_B$ are the total returns of the portfolio and the benchmark.
- $A_i$ is the allocation effect of segment $i$, from holding more or less of the segment than the benchmark does.
- $S_i$ is the selection effect, from the securities chosen within the segment.
- $I_i$ is the interaction effect, from the two decisions together.

A segment can be a sector, a country or an asset class. The segments should follow the way the portfolio is managed.

## Allocation, selection and interaction

The allocation effect of a segment is

> $$A_i = (w_i - w_i^B)(R_i^B - R_B)$$

- $w_i$ and $w_i^B$ are the weights of segment $i$ in the portfolio and the benchmark.
- $R_i^B$ is the benchmark's return within segment $i$.

The selection effect is

> $$S_i = w_i^B(R_i - R_i^B)$$

- $R_i$ is the portfolio's return within segment $i$.

The interaction effect is

> $$I_i = (w_i - w_i^B)(R_i - R_i^B)$$

> [!example]- What do the three effects say about this manager's year? {Example}
> A balanced fund is measured against a benchmark with the same three segments.
>
> | Segment | $w_i^B$ | $R_i^B$ | $w_i$ | $R_i$ |
> | :--- | ---: | ---: | ---: | ---: |
> | Equities | 60% | 8% | 70% | 9% |
> | Bonds | 30% | 3% | 25% | 4% |
> | Real estate | 10% | 10% | 5% | 6% |
>
> > [!answer]-
> > - The benchmark returns $0.6(8\%) + 0.3(3\%) + 0.1(10\%) = 6.70\%$.
> > - The portfolio returns $0.7(9\%) + 0.25(4\%) + 0.05(6\%) = 7.60\%$, an active return of $0.90\%$.
> > - Equity allocation is $0.10(8\% - 6.7\%) = 0.130\%$.
> > - Bond allocation is $-0.05(3\% - 6.7\%) = 0.185\%$.
> > - Real estate allocation is $-0.05(10\% - 6.7\%) = -0.165\%$, so allocation totals $0.15\%$.
> > - Selection is $0.6(1\%) + 0.3(1\%) + 0.1(-4\%) = 0.50\%$.
> > - Interaction is $0.10(1\%) - 0.05(1\%) - 0.05(-4\%) = 0.25\%$.
> > - The effects add to $0.15\% + 0.50\% + 0.25\% = 0.90\%$.
> > - Most of the value came from selection in equities and bonds.

## Combining interaction with selection

The interaction effect is a calculated term, and no one decides on it directly. Where the segment weights are set first and the securities are chosen afterwards, it is often added to selection. The combined effect is

> $$S_i + I_i = w_i(R_i - R_i^B)$$

In the example, the combined effect is $0.50\% + 0.25\% = 0.75\%$.

## Two versions of the allocation effect

The formula above is the Brinson–Fachler version. The Brinson–Hood–Beebower version is

> $$A_i = (w_i - w_i^B)\,R_i^B$$

The two give the same total when the weights add to 100%, but the segments differ. Brinson–Fachler rewards an overweight only when the segment beats the benchmark as a whole. In the example, underweighting bonds adds $0.185\%$ under Brinson–Fachler and costs $0.15\%$ under the other version.

## Linking several periods

Returns compound, so the effects of single periods don't add up to the active return over several. Suppose a portfolio returns 10% and then 5% against 8% and 4%. The yearly active returns sum to 3%, but the two-year active return is $15.50\% - 12.32\% = 3.18\%$. Smoothing methods, such as Carino's and Menchero's, spread the difference over the periods.

## Macro and micro attribution

Macro attribution explains the return of a whole fund by asset class and manager. Micro attribution explains one manager's account. [[Performance Measurement#Fixed income and factor-based attribution|Bond and factor-based attribution]] replace the segments with sources of return such as yield changes and spreads.

> [!trap] Reading a positive effect as skill
> Attribution says where the active return came from. One year of selection gains can be luck. Telling luck from skill means comparing the active returns [[Performance Measurement#Appraisal and luck|with their variability]] over time.
