---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:df31ee70a59fafb3c257ef8f8c39c30bf95095214dc610c5455c13dd5e020be7
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 97, 127, 294, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Return of Premium.md
---

A **Return of Premium** (ROP) is a benefit that refunds some or all of the premiums paid under a policy. The refund may be payable at death, on surrender, or at the end of the term, and the policy usually pays it without interest.

| When it is paid | Typical product | Assumption that matters most |
|---|---|---|
| On death | [[Critical Illness Insurance|Critical illness]] or guaranteed issue cover in its first years | [[Mortality]] before a claim |
| On surrender or [[Lapse|lapse]] | Critical illness cover, after a set number of years | Lapse at the dates when the refund begins or rises |
| At maturity | ROP term insurance | Lapse in every year before maturity |

For a policy with a level premium $G$ that refunds every premium to those in force at the end of $n$ years, the refund is a pure [[Endowment Insurance|endowment]] of $nG$, so the net premium is

> $$G = \frac{\text{EPV}(B)}{\ddot{a} - n\,v^{n}\,{}_{n}p}$$

- $\text{EPV}(B)$ is the expected present value of the other benefits.
- $\ddot{a}$ is the expected present value of a premium of 1 a year.
- $v$ is the discount factor for one year.
- ${}_{n}p$ is the probability of being in force at the end of $n$ years, after deaths and lapses.

> [!example]- How does the lapse assumption change the premium for this 20-year ROP term policy? {Example}
> The sum insured is $\$100{,}000$, the probability of death is 0.4% each year, interest is 5%, and expenses are ignored. All premiums are refunded at the end of 20 years. The annual lapse rate is 5%, 3% or 1%.
>
> | Lapse rate | EPV of death benefit | $\ddot{a}$ | In force at 20 years |
> |---|---|---|---|
> | 5% | 3,368.55 | 8.8425 | 32.95% |
> | 3% | 3,863.37 | 10.1413 | 50.07% |
> | 1% | 4,473.23 | 11.7422 | 75.43% |
>
> > [!answer]-
> > - Without the refund, the premium is $3{,}368.55/8.8425 = \$381$ at every lapse rate.
> > - At 5% lapses, $n v^{n}\,{}_{n}p = 20(1.05)^{-20}(0.3295) = 2.4835$, and the premium is $3{,}368.55/(8.8425 - 2.4835) = \$530$.
> > - At 3% it is $\$607$, and at 1% it is $\$739$.
> > - The fewer policies lapse, the more refunds are paid, so an insurer that assumes too many lapses charges too little.

## Setting the assumptions

ROP makes a term product **lapse-supported**: the insurer gains when a policy lapses with no refund or a small one, because the reserve held for the refund is released. Policyholders near the refund date have a strong reason to stay. The lapse rate should therefore fall as that date approaches, instead of following the rate for ordinary term insurance, and should jump once the refund is paid.

- **Interest** matters more than for ordinary term insurance, because the insurer builds up a large reserve to pay the refund.
- **Mortality** matters less on a policy that refunds premiums at death, because part of each claim is the policyholder's own premium.
- **Optional refunds** draw customers who intend to keep the policy, so their lapses can be lower still.

> [!trap] Treating a lapse as a loss
> On ordinary term insurance an early lapse loses the unrecovered first-year expenses. On ROP term a late lapse is a gain, and *low* lapses are the adverse case.
