---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:61f50dc1748609c49921e18ae4b602543cd4b60f2f58cde7f6e0ce4f06a12d3f
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3.1, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Term Structure Theory.md
---

A **Term Structure Theory** is an explanation of why interest rates on otherwise similar loans differ by term. Each theory accounts for the shape of the [[Yield Curve|yield curve]] in its own way, mainly by what it says about how far lenders and borrowers will move from the term they prefer.

| Theory | A forward rate is | What an upward-sloping curve means |
| --- | --- | --- |
| Expectations | The expected future rate | Rates are expected to rise |
| Liquidity preference | The expected future rate plus a premium that grows with term | Rates may rise, stay level or fall slightly |
| Market segmentation | Set only by supply and demand at that term | Long-term money is scarcer than short-term money |
| Preferred habitat | The expected future rate plus a premium, positive or negative | Depends on expectations and on where demand is short |

## Expectations theory

By the **expectations theory**, a long-term rate is set by the short-term rates people expect. Lenders treat a two-year loan and two one-year loans in a row as equally good, so the two must have the same expected result:

> $$(1 + s_2)^2 = (1 + s_1)\big(1 + E[r]\big)$$

- $s_1$ and $s_2$ are today's one-year and two-year [[Spot Rate|spot rates]].
- $E[r]$ is the one-year rate expected one year from now.

So the expected rate equals the [[Forward Rate|forward rate]].

> [!example]- What one-year rate does the market expect a year from now, by this theory? {Example}
> The one-year spot rate is $3.0\%$ and the two-year spot rate is $3.5\%$.
>
> > [!answer]-
> > - The expected rate is $1.035^2/1.03 - 1 = 4.00\%$.
> > - The curve slopes up because the one-year rate is expected to rise from $3\%$ to $4\%$.

The theory explains rising, flat and falling curves. It doesn't explain why the curve slopes up most of the time, since that would mean people almost always expect rates to rise.

## Liquidity preference theory

By the **liquidity preference theory**, lenders prefer short loans, because money lent for longer can't be used elsewhere if a better opportunity comes, and its price moves more when rates change. They lend for longer only for a premium. The forward rate is then

> $$f = E[r] + \text{premium}$$

> [!example]- What rate is expected if the premium is $0.4\%$? {Example}
> The spot rates are those above, so the forward rate is $4.0\%$.
>
> > [!answer]-
> > - The expected one-year rate is $4.0\% - 0.4\% = 3.6\%$.
> > - Part of the curve's slope is the premium, so rates are expected to rise by less than the forward rate suggests.

A curve that slopes down is then a strong sign that rates are expected to fall, since the fall has to outweigh the premium.

## Market segmentation theory

By the **market segmentation theory**, each lender and borrower deals in one range of terms and doesn't leave it. Banks lend short because deposits are short, and life insurers and pension plans buy long bonds to match long liabilities. Each range is a market of its own, with a rate set by its own supply and demand. If pension plans buy more long bonds, long-term rates fall and short-term rates don't move.

## Preferred habitat theory

By the **preferred habitat theory**, lenders and borrowers have a range of terms they prefer, but they will leave it if another range pays them enough. It sits between the expectations and segmentation theories. The premium at a term depends on whether lenders or borrowers are short there, so it can be positive or negative and doesn't have to grow with the term.

> [!example]- Which theories can explain a long-term rate below the medium-term rate, with no expected change in short-term rates? {Example}
> - The expectations theory can't. With no expected change, the curve would be flat.
> - The liquidity preference theory can't, because its premium grows with the term.
> - Market segmentation can: heavy buying of long bonds by insurers and pension plans lowers their yield.
> - Preferred habitat can as well: the premium at the longest terms is then small or negative.
