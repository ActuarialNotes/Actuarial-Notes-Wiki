---
aliases:
  - Expected Fixed-Income Return
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:76a6dfd6c34dad1348ddc0b3611e846dc34b53ad87c6b5b5faabbc678260a291
  sources:
    - "FP Canada and the Institute of Financial Planning, Projection Assumption Guidelines 2026, guidelines table, p. 5, and the fixed income sources and margin, pp. 16-18, sha256:6cb348f3c2529063b36917a67dbaf7b6daa181279b382bf644686d525c987e6d — https://institutpf.org/assets/Documents/Normes-projection/InstituteFP-PAG2026.pdf"
    - "Bank of Canada Staff Working Paper 2025-33, section with Table 3 (relative contributions by maturity), sha256:d9640dc449cbea9cf2690a6b0dd322408997ed757b0d8b8a2682778b935ee25a — https://www.bankofcanada.ca/wp-content/uploads/2025/11/swp2025-33.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital Market Expectations.md
---
A **Capital Market Expectation** is a view of the return, risk or level of an asset class or a market rate over a stated horizon, used to set [[Asset Allocation|asset allocation]] and assumptions. For fixed income the starting yield is the main guide, because most of the return is known when the bond is bought. The expected return over a one-year horizon is approximately

> $$E[R] \approx y + \rho - D\,E[\Delta y] - \ell$$

- $y$ is the portfolio's yield.
- $\rho$ is the **roll-down**, the price gain as bonds age along an upward-sloping [[Yield Curve|yield curve]] that doesn't change.
- $D$ is the [[Modified Duration|modified duration]] at the end of the year.
- $E[\Delta y]$ is the expected change in yields, including any change in credit spreads.
- $\ell$ is the expected loss from defaults and downgrades.

> [!example]- What does this bond portfolio return over the year if yields are expected to fall by 25 basis points? {Example}
> The portfolio yields 4.20%. Its duration at the end of the year will be 7.0, roll-down adds 0.15%, and the expected credit loss is 0.10%.
>
> > [!answer]-
> > - The price gain from the fall in yields is $7.0 \times 0.25\% = 1.75\%$.
> > - The expected return is $4.20\% + 0.15\% + 1.75\% - 0.10\% = 6.00\%$.
> > - If yields rise by 25 basis points instead, it is $4.20\% + 0.15\% - 1.75\% - 0.10\% = 2.50\%$.

## Approaches to setting them

| Approach | How it works | Weakness |
| --- | --- | --- |
| Historical average | Uses the average past return | Reflects the yields of the past, which today's buyer can't earn |
| Current yield | Uses the yield to maturity of the bond index | Suits long horizons, and says little about next year |
| Building blocks | Adds the expected real short rate, inflation, term premium and credit premium | Each block has to be estimated |
| Survey | Averages the forecasts of professionals | Forecasters follow each other |
| Economic model | Links yields to growth, inflation and central bank policy | Depends on the model's form and data |

In practice the approaches are blended. The projection guidelines of FP Canada and the Institute of Financial Planning for 2026 set a fixed-income return of 3.2% a year before fees. They give a weight of 40% to the yield of a Canadian bond index and 20% each to the assumptions of the Canada Pension Plan report, the Quebec Pension Plan report and an industry survey. The guidelines stopped using 50-year average returns for bonds in 2020, because they were far from what could be expected.

## Expectations and the yield curve

The yield on a bond of $n$ years is approximately the average of the short rates expected over its life plus a term premium:

> $$y_n \approx \frac{1}{n}\sum_{t=0}^{n-1} E[r_t] + TP_n$$

- $r_t$ is the one-year rate at time $t$.
- $TP_n$ is the term premium, the extra yield for holding a long bond rather than rolling over short ones.

A change in expectations therefore moves the curve in a predictable way:

| New expectation | Likely effect on the curve |
| --- | --- |
| Cuts in the policy rate soon | Short yields fall by more than long yields, so the curve steepens |
| Rates far below today's for years ahead | Long yields fall below short yields, so the curve inverts |
| Higher long-run inflation | Long yields rise by more than short yields |
| More uncertainty about inflation, or more government borrowing | The term premium and long yields rise |

Bank of Canada research on market moves around central bank announcements finds that expectations explain most of the change in the 1-year Canadian yield, while at 10 years the term premium is nearly as important.

> [!example]- What is the 5-year yield, given these expected short rates? {Example}
> The one-year rate is 3.00% now, and it is expected to be 2.50% next year and 2.25% in each of the three years after. The 5-year term premium is 0.30%.
>
> > [!answer]-
> > - The average expected rate is $(3.00 + 2.50 + 3 \times 2.25)/5 = 2.45\%$.
> > - The 5-year yield is $2.45\% + 0.30\% = 2.75\%$.
> > - The curve is inverted, because 2.75% is below the one-year rate of 3.00%, even though the term premium is positive.

## Acting on a view

The curve already contains the market's expectations, through the [[Forward Rate|forward rates]]. If every rate moves to its forward, bonds of every term earn the same return over the period. A manager who holds longer bonds because "rates will fall" gains only if they fall by more than the forwards imply.

> [!trap] Counting the yield and the short rate cut twice
> A 5-year yield below the short rate already includes the expected cuts. Forecasting those same cuts doesn't add a further price gain.
