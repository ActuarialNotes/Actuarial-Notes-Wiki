---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:f9d055bf18edecee196c48eaa9c05a5874637d4ebc46497a707b752af8b2a30c
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), pp. 8-10 (the three formulas compared as page images); sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "Slud, Actuarial Mathematics and Life-Table Statistics (University of Maryland), §6.2, PDF pp. 164-167; sha256:dccaca6b0e9f58a2f472390538e901660d0a45eb816e2869657718735c2b80bb — https://www.math.umd.edu/~slud/s470/BookChaps/01Book.pdf"
    - "SOA, Principles Underlying Actuarial Science (2008), pp. 34-35; sha256:aa0b3993136bbec18c43bd2f50d29840b4b94fcc598c0a3b031405921639e31f — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c4-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fundamental Actuarial Formula.md
---

The **Fundamental Actuarial Formula** sets the value of the benefits a [[Financial Security System|financial security system]] expects to pay against the value of the payments it expects to receive. The SOA's Fundamentals of Actuarial Practice (FAP) module uses it as the common basis of [[Insurance Pricing|pricing]], [[Reserve|reserving]] and [[Funding|funding]]. For pricing, the value at the start is set to zero:

> $$0 = V_0 = \sum_{t=0}^{\infty} \left( B_t d_t v^t - \pi_t \Delta_t v^t \right)$$

- $V_0$ is the value at time 0 of benefits less payments received.
- $B_t$ is the benefit payable at time $t$.
- $d_t$ is the probability that the benefit is paid at time $t$.
- $\pi_t$ is the premium or contribution due at time $t$.
- $\Delta_t$ is the probability that the premium is paid.
- $v$ is the one-year discount factor, $1/(1+i)$.

The module's public outline prints the formula without defining its letters. The meanings above are this page's reading. They are the ones that turn the formula into the standard definitions of a premium and a reserve.

## Pricing

Pricing finds the premium that makes $V_0$ zero. This is the [[Equivalence Principle|equivalence principle]]: the expected present value of premiums equals that of benefits. A loading for expenses and profit is then added to the premium.

> [!example]- What level annual premium pays for this three-year term insurance? {Example}
> The benefit is $\$100{,}000$ at the end of the year of death. The chances of dying in years 1, 2 and 3, for someone alive at the start of each, are 1.0%, 1.2% and 1.5%. Interest is 5%, and there are no expenses.
>
> > [!answer]-
> > - The probabilities of a benefit at times 1, 2 and 3 are $0.01$, $0.99 \times 0.012 = 0.01188$ and $0.97812 \times 0.015 = 0.014672$.
> > - The benefits are worth $952.38 + 1{,}077.55 + 1{,}267.41 = \$3{,}297.34$.
> > - Premiums are paid at times 0, 1 and 2 with probabilities 1, 0.99 and 0.97812. A premium of $\$1$ a year is worth $1 + 0.94286 + 0.88718 = 2.83004$.
> > - The premium is $3{,}297.34/2.83004 = \$1{,}165.12$ a year.

## Reserving

After the start, the same calculation looks forward from time $x$ and gives the reserve:

> $$V_x = \sum_{t=x}^{\infty} \left( B_t d_{x,t} v^{t-x} - \pi_t \Delta_{x,t} v^{t-x} \right)$$

- $V_x$ is the reserve at time $x$, the assets needed then for future obligations.
- $d_{x,t}$ and $\Delta_{x,t}$ are the probabilities at time $t$, seen from time $x$.

The premium is now known, and $V_x$ is the unknown. It is a point estimate of the liability.

> [!example]- What is the reserve on the policy above after one year, just before the second premium? {Example}
> - For someone alive at time 1, the future benefits are worth $\$2{,}487.07$.
> - A premium of $\$1$ at times 1 and 2 is worth $1 + 0.988/1.05 = 1.94095$, so future premiums are worth $1{,}165.12 \times 1.94095 = \$2{,}261.44$.
> - The reserve is $2{,}487.07 - 2{,}261.44 = \$225.63$.

## Funding

Funding asks whether the money will be sufficient for the system's future needs. The formula looks back from time $x$ and accumulates what has been received less what has been paid:

> $$V_x = \sum_{t=0}^{x-1} \left( \pi_t \Delta_{t,x} v^{t-x} - B_t d_{x,t} v^{t-x} \right)$$

- $V_x$ is the fund at time $x$.
- $\Delta_{t,x}$ and $d_{x,t}$ again allow for the chance of each payment. The outline prints their subscripts in different orders and doesn't explain why.

Because $t$ is less than $x$ and interest is positive, the factor $v^{t-x}$ is greater than 1. It accumulates past payments with interest instead of discounting them.

> [!example]- A plan receives $\$1{,}000$ at times 0 and 1 and pays $\$300$ at time 1. With 5% interest and all payments certain, what is the fund at time 2? {Example}
> - The contributions grow to $1{,}000(1.05)^2 + 1{,}000(1.05) = \$2{,}152.50$.
> - The benefit reduces the fund by $300(1.05) = \$315$.
> - The fund is $2{,}152.50 - 315 = \$1{,}837.50$.

> [!trap] Changing the order of the two terms
> Pricing and reserving take benefits less premiums, so a positive value is an amount still owed. Funding takes premiums less benefits, so a positive value is money in hand.
