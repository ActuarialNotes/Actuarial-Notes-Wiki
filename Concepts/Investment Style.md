---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b0183e631741f350344469de0eea59f6bc5c2c3634c9e4580870b118a39a8a02
  sources:
    - "Sharpe, Asset Allocation: Management Style and Performance Measurement, sha256:3f82fa85b9e0cf9f13877d4ab87eae0cf7d6efe3e47853e635b820831a676286 — https://web.stanford.edu/~wfsharpe/art/sa/sa.htm"
    - "FTSE Russell, Russell US Indexes Construction and Methodology v7.4, section 8.2, sha256:282fc346ad5c1dd6b9cbdb5aab2264ca687c7bbabf2f38d3d1f100b59e8c0d39 — https://www.lseg.com/content/dam/ftse-russell/en_us/documents/ground-rules/russell-us-indexes-construction-and-methodology.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question on returns-based and holdings-based analysis, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Style.md
---

**Investment Style** is the kind of security a manager normally holds, such as value or growth stocks. It explains much of the difference between the returns of equity managers, so it has to be known before a manager's skill can be judged.

| Style | Stocks bought | Main risk |
| :--- | :--- | :--- |
| Value | Cheap against earnings, book value or dividends | The stock is cheap for a good reason and stays cheap |
| Growth | High expected growth in earnings, often at a high price | Growth disappoints and the price falls twice over, on lower earnings and a lower multiple |
| Combination | Both kinds, or growth at a reasonable price | The fund behaves like the market while charging active fees |

Size is the other common division, giving styles such as large value or small growth.

## Subtypes of value and growth

- A value manager may look for low multiples, high dividend yields or **contrarian** cases, which are companies in trouble that the manager expects to recover.
- A growth manager may look for companies with a long record of steady growth, or for **earnings momentum**, which is growth that is speeding up.
- A combination manager may be **style rotating**, which means moving between value and growth on a forecast of which will do better.

## Returns-based style analysis

Returns-based analysis finds the mix of style indexes whose returns have moved most like the fund's. Sharpe's model of the fund's return is

> $$R_t = \sum_{j} b_j F_{j,t} + e_t$$
>
> $$\sum_j b_j = 1, \qquad b_j \ge 0$$

- $F_{j,t}$ is the return on style index $j$ in month $t$.
- $b_j$ is the fund's weight in that style.
- $e_t$ is the part of the return due to selection.

The weights are the ones that make the variance of $e_t$ as small as possible. The share of the fund's variance that style explains is

> $$R^2 = 1 - \frac{\text{Var}(e)}{\text{Var}(R)}$$

> [!example]- What did this fund's selection add in the month? {Example}
> The analysis gives a fund 60% large value, 30% large growth and 10% cash. In a month these returned 2.0%, −1.0% and 0.3%, and the fund returned 1.30%.
>
> > [!answer]-
> > - The style mix returned $0.60(2.0\%) + 0.30(-1.0\%) + 0.10(0.3\%) = 0.93\%$.
> > - Selection added $1.30\% - 0.93\% = 0.37\%$.
> > - If the standard deviation of $e$ is 1.2% a month and the fund's is 4.0%, style explains $1 - 1.2^2/4.0^2 = 91\%$ of its variance.

## Holdings-based style analysis

Holdings-based analysis looks at each stock the fund owns on one date. It scores each on measures such as price to book and expected growth, then combines the scores by weight. Index providers build style indexes in a similar way. FTSE Russell ranks the stocks in its US indexes half on book-to-price and half on two growth measures, and a stock in the middle of the range is split between the value and growth indexes.

| | Returns-based | Holdings-based |
| :--- | :--- | :--- |
| Data needed | Monthly returns | Every holding on the date |
| Describes | The average style over the period | The style on one date |
| Weakness | Slow to show a change, and depends on the indexes chosen | Shows only the date it was taken, and depends on how each stock is classified |

## Style drift

Style drift is a change in a manager's style over time. It matters most to an investor who has hired several managers, because one manager's move can duplicate another's stocks and leave a gap in the whole portfolio. Rolling returns-based analysis over successive windows of about three years shows the drift, and holdings confirm it.

> [!trap] Rewarding a manager for its style
> A value manager that beats a broad index in a good year for value may have shown no skill. Compare it with a value index.
