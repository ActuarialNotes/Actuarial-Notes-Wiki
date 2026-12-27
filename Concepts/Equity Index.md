---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:78ca1d099ede20307f453ffdeddef646a983ab6daead2c7aab50c65b291e6f87
  sources:
    - "STOXX Calculation Guide, sections 7.1 and 7.2, sha256:a574cb3ecaca79ce9448385d52be0042ce66ae91f083aa404df4f91ce4098ff2 — https://www.stoxx.com/document/Indices/Common/Indexguide/stoxx_calculation_guide.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, questions 5 and 42, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
    - "Thomas, Clare and Motson, An Evaluation of Alternative Equity Indices, Part 2: Fundamental Weighting Schemes (2013), sha256:02dce5fd5ace05ca5df1b85eded419f3b54db385d3ae7395caa2ffca39a0bc8b — https://openaccess.city.ac.uk/id/eprint/16843/1/An%20evaluation%20of.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Equity Index.md
---

An **Equity Index** is a number that follows the value of a chosen set of shares, built by published rules. Four choices define one: which shares are eligible, how many are included, how they are weighted and how often the list is reviewed.

Most indexes weight each company by its market capitalization. The index level at time $t$ is

> $$I_t = \frac{\sum_i P_{i,t}\,Q_i\,f_i}{D_t}$$

- $P_{i,t}$ is the price of share $i$ and $Q_i$ the number of shares outstanding.
- $f_i$ is the **float factor**, the proportion of the shares that the public can buy. It is 1 in an index that isn't adjusted for float.
- $D_t$ is the divisor, which is changed when the list or the share counts change so that the level doesn't jump.

> [!example]- What did a capitalization-weighted index of these three companies return? {Example}
> | Company | Shares | Start price | End price | Start value | End value |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | A | 10 | 100 | 110 | 1,000 | 1,100 |
> | B | 200 | 20 | 19 | 4,000 | 3,800 |
> | C | 60 | 50 | 60 | 3,000 | 3,600 |
>
> > [!answer]-
> > - The total value rises from 8,000 to 8,500, so the return is $8{,}500/8{,}000 - 1 = 6.25\%$.
> > - If only half of B's shares are in public hands, $f_B = 0.5$. The totals become 6,000 and 6,600, a return of 10.0%.

## Weighting schemes

| Scheme | Weight of a company | Bias |
| :--- | :--- | :--- |
| Price | Its share price | Towards companies with high share prices, which says nothing about their size |
| Capitalization | Its market value | Towards large companies, and towards those whose prices have risen most |
| Float-adjusted | The market value of shares the public can buy | As for capitalization, less where founders or governments hold large blocks |
| Equal | The same for every company | Towards small companies |
| Fundamental | Its sales, book value, cash flow or dividends | Towards value stocks |

A capitalization-weighted index needs little trading, because its weights move with prices. An equal-weighted index has to be rebalanced regularly, by selling what has risen and buying what has fallen. A fundamental index also has to be rebalanced as prices move away from the measure used.

> [!example]- What would price weighting and equal weighting give for the same three companies? {Example}
> - Price weighting adds up the prices, which rise from 170 to 189. The return is 11.2%.
> - Equal weighting averages the three returns of 10%, −5% and 20%. The return is 8.3%.
> - Capitalization weighting gave 6.25%, because B is half of the index and fell.

## Stock splits and the divisor

A split changes a share's price without changing the company's value. A price-weighted index has to change its divisor to allow for it. The new divisor is

> $$D_{\text{new}} = D_{\text{old}} \times \frac{\text{sum of prices after the split}}{\text{sum of prices before the split}}$$

> [!example]- What is the new divisor after a two-for-one split? {Example}
> - The price-weighted index above had a divisor of 1.70, so it stood at $189/1.70 = 111.18$.
> - A splits two for one, and its price goes from 110 to 55. The prices now add to 134.
> - The new divisor is $1.70 \times 134/189 = 1.2053$, and the level is still $134/1.2053 = 111.18$.
> - A's weight in the index falls from 58% to 41%, although nothing about the company changed.

## Reviewing the list

An index is **reconstituted** when companies are added or removed, and **rebalanced** when weights are reset. Frequent reviews keep the index true to its definition but raise the trading of every fund that follows it. Prices often move against those funds between the announcement and the change.

> [!trap] Ignoring dividends
> A price index leaves dividends out and a total return index reinvests them. Compare a portfolio's return with the total return version.
