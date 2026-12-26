---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ecfa7950921c3fd43f91f4487a98392ad13a49cb1bc54c680f6a121d437565bd
  sources:
    - "SOA, INV 101 Curated Past Exam Solutions, questions 5 and 39, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
    - "Petajisto, Active Share and Mutual Fund Performance (2013), note 2 and the cost and tracking error tables, sha256:4bd3c9956daf785480d14b63fd15457fd4df38f3706556b89a7b8936c9671864 — https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Enhanced Indexing.md
---

**Enhanced Indexing** is managing a [[Portfolio|portfolio]] to beat an index by a small amount while keeping its risk close to the index's. It is also called semi-active management, because it lies between [[Passive Management|passive]] and [[Active Management|active]] management.

The manager is judged on the [[Active Management#Information ratio and the fundamental law|information ratio]], which for an enhanced index portfolio is

> $$IR = \frac{E(R_P - R_B)}{TE}$$

- $R_P$ and $R_B$ are the returns on the portfolio and the index.
- $TE$ is the tracking error, the standard deviation of $R_P - R_B$.

| | Passive | Enhanced index | Active |
| :--- | :--- | :--- | :--- |
| Aim | Match the index | Beat it slightly and steadily | Beat it by more |
| Tracking error | Lowest | Small and controlled | Highest |
| Number of small bets | None | Many | Often fewer and larger |

> [!example]- Which manager offers more active return for each unit of risk? {Example}
> - An enhanced index manager expects 0.6% above the index with a tracking error of 1.2%, so $IR = 0.50$.
> - An active manager expects 1.8% above it with a tracking error of 6.0%, so $IR = 0.30$.
> - The enhanced index manager uses its risk better, although the active manager expects the larger gain.

## Enhancement through stock selection

The manager holds most of the index and tilts its weights towards the stocks it prefers. Limits keep each stock, industry and factor close to the index. For stock $i$ the limit is often written as

> $$-L \le w_i - w_i^B \le L$$

- $w_i$ and $w_i^B$ are the stock's weights in the portfolio and the index.
- $L$ is the largest active weight allowed.

A portfolio that can't sell short has a second limit, because a weight can't go below zero. A bad forecast for a small stock is then worth little.

> [!example]- How much can a manager act on bad news about a small stock? {Example}
> - The stock is 0.10% of the index, and the limit $L$ is 0.50%.
> - Selling all of it gives an active weight of $-0.10\%$, so only a fifth of the limit is used.
> - Good news about the same stock could be used in full, at $+0.50\%$.

## Enhancement through derivatives

The manager gets the index return from [[Futures Contract|futures]] or a [[Swap|swap]] and invests the cash behind them for a higher yield. The return is

> $$R_P = R_B + (y - f)$$

- $y$ is the yield earned on the cash portfolio.
- $f$ is the financing rate built into the price of the derivative.

> [!example]- What does an index position with a cash portfolio behind it earn? {Example}
> - The index returns 7.0%. The cash portfolio yields 4.6%, and the futures price implies financing at 4.1%.
> - The return is $7.0\% + (4.6\% - 4.1\%) = 7.5\%$ before fees.
> - The extra 0.5% comes from credit, liquidity or term risk in the cash portfolio, and it can turn negative in a crisis.

## Limits of the approach

- Success attracts competitors, and the mispricing that the bets rely on can shrink.
- Models fitted to past data can fail when markets change.
- A small active return leaves little room for fees and trading costs.
- The portfolio still falls with the market, because it keeps all of the index's risk.

> [!trap] Judging the manager on active return alone
> Enhanced indexing promises a small active return at a small tracking error. Compare it with an active manager by information ratio and after fees.
