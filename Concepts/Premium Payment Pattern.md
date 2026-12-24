---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:2c12df7727f4c6669d2559ea253b345ce0b982af06d655f63a1baa2940f22db3
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 4, 7, 91, 294, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Premium Payment Pattern.md
---

A **Premium Payment Pattern** is the schedule of amounts and dates on which premiums are paid under a policy. It decides how fast the insurer recovers its first-year expenses, how large the reserve grows, and which assumptions matter to the price.

| Pattern | Example | What it does to the insurer's risk |
|---|---|---|
| Single premium | Payout annuity, single premium whole life | All the money is invested on day one, so interest risk is greatest and there is no premium to lose |
| Limited payment | Whole life paid up in 10 or 20 years | Large early reserves, and cover continues for decades with no more premiums |
| Level to the end of cover | Term insurance, whole life payable for life | Smaller reserves, and future premiums are lost on each [[Lapse|lapse]] |
| Increasing | Yearly renewable term | Little prefunding, and healthy lives leave as the premium rises |
| Flexible | [[Universal Life Insurance|Universal life]] | The policyholder decides the amount and timing |

For the same benefits, a premium paid for $h$ years is

> $${}_{h}P = \frac{\text{EPV}(B)}{\ddot{a}_{x:\overline{h}|}}$$

- $\text{EPV}(B)$ is the expected present value of the benefits.
- $\ddot{a}_{x:\overline{h}|}$ is the expected present value of a payment of 1 at the start of each of the next $h$ years while $(x)$ is alive.

> [!example]- How do the single, 20-year and lifetime premiums compare for this whole life policy? {Example}
> A whole life policy has a sum insured of $\$500{,}000$. At the pricing mortality and 4% interest, the net single premium for $\$1$ of insurance is 0.15506. An annuity of 1 a year is worth 21.9685 for life and 14.0472 for 20 years. Ignore expenses and lapses.
>
> > [!answer]-
> > - The single premium is $500{,}000(0.15506) = \$77{,}530$.
> > - The lifetime premium is $77{,}530/21.9685 = \$3{,}529$ a year.
> > - The 20-payment premium is $77{,}530/14.0472 = \$5{,}519$ a year.
> > - The 20-payment premium is 56% higher, and the extra goes into the reserve that funds the later years.

## Setting assumptions for the pattern

- **Lapse** differs by pattern. Owners of a policy that is nearly paid up seldom give it up, and renewals with a large jump in premium cause a **shock lapse**.
- **Mortality after a jump** is worse, because the healthy leave first.
- **Investment income** matters most for single and limited payment policies, which hold the largest reserves for the longest time.
- **Expenses** continue after premiums stop, so a paid-up policy needs a reserve for its administration.
- **Payment frequency** costs money. Monthly premiums lose interest and the premiums due after a death, and take more administration than an annual premium.

## Flexible premiums

On a flexible premium policy the pattern is a policyholder's choice, and the assumption is the [[Premium Persistency|premium persistency]] of each funding style. An owner who pays only the minimum gives the insurer a thin account and little spread income. An owner who overfunds uses the policy as an investment, and gains most when its guaranteed credited rate is above market rates.

> [!trap] Comparing patterns by the total of the premiums
> Adding up premiums ignores interest and the chance that some are never paid. Two patterns are compared by their expected present values.
