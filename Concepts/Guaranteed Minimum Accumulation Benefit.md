---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:ef432da5fcfa524e900dbf865af189579c6b1c767c44b7e0593b4dc9382de988
  sources:
    - "Hardy, Long-Term Actuarial Mathematics Study Note (SOA, ALTAM-21-23), section 3.3, sha256:995033045fafcbfbeb02cd375a7b8548ad9e87089bfee4e37af6bf3493b127e6 — https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Guaranteed Minimum Accumulation Benefit.md
---

A **Guaranteed Minimum Accumulation Benefit** (GMAB) is a guarantee on an [[Equity-Linked Insurance|equity-linked]] contract that tops the policyholder's fund up to a guaranteed amount on set dates during the contract, and then resets the guarantee to the fund. It is also called a guaranteed rollover benefit, and the dates are typically every 5 or 10 years. The insurer's payment on rollover date $k$ to each policyholder still in force is

> $$\text{Top-up}_k = (G_k - F_k)^+$$

- $G_k$ is the guarantee in force just before the rollover date.
- $F_k$ is the policyholder's fund just before the rollover date.

After the payment, the fund and the next term's guarantee both equal $G_{k+1} = \max(G_k, F_k)$. The guarantee can therefore rise and never falls. Some writers also use the name GMAB for a plain [[Guaranteed Minimum Maturity Benefit|maturity guarantee]] that returns the premium, so read the contract's terms before valuing one.

> [!idea] The idea
> A GMAB on a 30-year contract with 10-year rollovers gives the policyholder three 10-year maturity guarantees in a row.

> [!example]- What does the insurer pay on this 30-year GMAB, and what would a single maturity guarantee have paid? {Example}
> A premium of $\$100{,}000$ buys a 30-year contract with a guarantee of $100\%$ of the premium and rollover dates at years 10, 20 and 30. The fund just before the year 10 rollover is $\$88{,}000$. Over the next 10 years the fund grows by $31\%$ net of charges, and over the last 10 it falls by $9\%$.
>
> > [!answer]-
> > - At year 10 the insurer pays $100{,}000 - 88{,}000 = \$12{,}000$. The fund and the guarantee are both $\$100{,}000$.
> > - At year 20 the fund is $100{,}000(1.31) = \$131{,}000$. This is above the guarantee, so nothing is paid and the guarantee resets to $\$131{,}000$.
> > - At year 30 the fund is $131{,}000(0.91) = \$119{,}210$, so the insurer pays $\$11{,}790$ and the policyholder receives $\$131{,}000$.
> > - With one guarantee of $\$100{,}000$ at year 30 and no rollovers, the fund would be $88{,}000(1.31)(0.91) = \$104{,}905$ and the insurer would pay nothing.
> > - The GMAB cost $\$23{,}790$ on the same fund returns.

## Value at issue

Each term's guarantee is a European put that starts at the money, because the fund and the guarantee are equal just after a rollover. For terms of $k$ years and a management charge $m$ deducted at the start of each year, the [[Black-Scholes Model|Black-Scholes]] value of one term's put, per dollar in the fund when the term starts, is

> $$P = e^{-rk}N(-d_2) - (1-m)^kN(-d_1)$$

- $d_1 = [k\ln(1-m) + (r + \sigma^2/2)k]/(\sigma\sqrt{k})$ and $d_2 = d_1 - \sigma\sqrt{k}$.
- $r$ is the continuously compounded risk-free rate.
- $\sigma$ is the [[Volatility|volatility]] of the fund's investments.

The second term's put is written on the fund after the first rollover. That fund is worth $(1-m)^k + P$ today per dollar of premium, which is the fund net of charges plus the first top-up. The value at issue of a contract with two terms is

> $$\pi(0) = F_0P\left[{}_kp_x + {}_{2k}p_x\left((1-m)^k + P\right)\right]$$

- $F_0$ is the premium, all invested in the fund, with $G_1 = F_0$.
- ${}_kp_x$ is the probability that the policy is still in force after $k$ years, counting deaths and [[Lapse|lapses]].

> [!example]- What is this 20-year GMAB worth at issue? {Example}
> The premium is $\$100{,}000$, with a guarantee of $100\%$ of the premium and rollover dates at years 10 and 20. Use $m = 1.5\%$, $r = 4\%$ and $\sigma = 20\%$. The policy is still in force with probability $0.94$ after 10 years and $0.78$ after 20.
>
> > [!answer]-
> > - The charges leave $(0.985)^{10} = 0.859730$ of each dollar.
> > - $d_1 = 0.70972$ and $d_2 = 0.07726$, so $P = 0.109096$.
> > - The first term's guarantee is worth $100{,}000(0.109096)(0.94) = \$10{,}255$.
> > - The second is worth $100{,}000(0.109096)(0.78)(0.859730 + 0.109096) = \$8{,}244$.
> > - The GMAB is worth $\$18{,}499$, or $18.5\%$ of the premium. A single guarantee of $\$100{,}000$ at year 20 would be worth $\$6{,}904$.

## In a valuation

The insurer's [[Reserve|reserve]] depends on where each contract's fund stands against its current guarantee, so the valuation data must hold the fund value, the guarantee in force and the next rollover date for every contract. The premium paid is not enough, because a guarantee may have been reset.

Under [[IFRS 17]] the guarantee is part of the contract's [[Fulfilment Cash Flows|fulfilment cash flows]]. A contract that passes the three tests at issue is measured under the [[Variable Fee Approach|variable fee approach]]. Guarantees of the same date in many contracts fall due in the same market, so the risk does not diversify as [[Mortality Risk|mortality risk]] does, and insurers often manage it by [[Hedging|hedging]].

> [!trap] Valuing only the first guarantee
> Treating the contract as one guarantee at its final maturity leaves out the top-ups on the way and the higher guarantees they lock in.
