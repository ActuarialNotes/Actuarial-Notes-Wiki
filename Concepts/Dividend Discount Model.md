---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:babb23f8288ceb3546365886a6ef9052e2cbdc97c7114ba843e2a8a0e2e0e7e9
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 31 and 32, level and growing dividends, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Dividend Discount Model.md
---

A **Dividend Discount Model** is a way to price a share as the [[Present Value|present value]] of all the dividends it is expected to pay. With the next dividend one period away, the price is

> $$P_0 = \sum_{t=1}^{\infty} \frac{D_t}{(1+r)^t}$$

- $D_t$ is the dividend expected at time $t$.
- $r$ is the return investors require on the share each period.

A share has no maturity date, so its dividends are valued as a [[Perpetuity|perpetuity]].

## Level dividends

When every dividend is the same amount $D$, as on many preferred shares, the price is

> $$P_0 = \frac{D}{r}$$

> [!example]- What is the price of a preferred share that pays $\$1.50$ a year, starting in one year, if the required return is $6\%$? {Example}
> - The price is $1.50/0.06 = \$25.00$.

## Constant growth

When dividends grow at a constant rate $g$ that is below $r$, the price is

> $$P_0 = \frac{D_1}{r - g}$$

$D_1$ is the *next* dividend. If a dividend $D_0$ has just been paid, $D_1 = D_0(1+g)$.

> [!example]- What is the price, and how much does it change if growth is one point lower? {Example}
> The next annual dividend is $\$2.40$, the required return is $8\%$, and dividends grow at $3\%$.
>
> > [!answer]-
> > - The price is $2.40/(0.08 - 0.03) = \$48.00$.
> > - With growth of $2\%$ and the same next dividend, it is $2.40/0.06 = \$40.00$.
> > - One point of growth moves the price by a sixth, so the result depends heavily on $r - g$.

Solved for the required return, the formula splits it into the dividend yield and the growth rate:

> $$r = \frac{D_1}{P_0} + g$$

> [!example]- What return does a price of $\$40$ imply, if the next dividend is $\$2.40$ and dividends grow at $3\%$? {Example}
> - The dividend yield is $2.40/40 = 6\%$.
> - The implied return is $6\% + 3\% = 9\%$.

## Growth in stages

A company may grow fast for $n$ periods and then settle to a constant rate $g$. The early dividends are discounted one at a time, and the later ones are replaced by the price at time $n$:

> $$P_0 = \sum_{t=1}^{n} \frac{D_t}{(1+r)^t} + \frac{1}{(1+r)^n}\cdot\frac{D_{n+1}}{r - g}$$

> [!example]- What is the price of a share whose growth slows after three years? {Example}
> A dividend of $\$2.00$ has just been paid. Dividends grow by $8\%$ a year for three years and by $3\%$ a year after that. The required return is $9\%$.
>
> > [!answer]-
> > - The first three dividends are $2.1600$, $2.3328$ and $2.5194$. Their present value is $5.8906$.
> > - The fourth dividend is $2.5194 \times 1.03 = 2.5950$, so the price at time 3 is $2.5950/0.06 = 43.2501$.
> > - That price is worth $43.2501/1.09^3 = 33.3970$ today.
> > - The share price is $5.8906 + 33.3970 = \$39.29$.

> [!trap] Discounting the later price by the wrong number of periods
> The value $\frac{D_{n+1}}{r-g}$ stands at time $n$, one period before its first dividend. It is discounted $n$ periods, not $n+1$.
