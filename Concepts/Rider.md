---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:1c95e5788365ce8699e4021cfba8a29e7bb7497c1db49b423601b914d6d39a79
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 125-127, 171, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Rider.md
---

A **Rider** is an optional benefit or provision added to a basic insurance policy, usually for an extra premium. It lets one base product serve customers with different needs, and it ends when the base policy ends.

The common riders on individual life insurance are:

| Rider | What it adds | Main assumption |
|---|---|---|
| Waiver of premium | Premiums are waived while the insured is totally disabled | Disability [[Morbidity|incidence and recovery]] |
| Accidental death benefit | An extra sum if death is by accident | Accidental death rates |
| Guaranteed insurability | The right to buy more cover at set dates without new evidence of health | How many use the option, and their mortality |
| Child term | Term cover on the insured's children | Child mortality and conversions |
| Term rider | Extra term cover on the insured or a spouse | [[Mortality]] and [[Lapse|lapse]] |
| Paid-up additions | Extra premiums that buy paid-up cover, on participating policies | Premiums paid, and mortality of those who use it |
| Accelerated benefit | Part of the death benefit paid early on terminal or critical illness | Incidence, and time from diagnosis to death |

## Pricing a rider

A rider is priced on the extra cost it brings to the base policy. The net level premium for a rider is

> $$P^{R} = \frac{\sum_{k=0}^{n-1} v^{k+1}\,{}_{k}p\;r_{k}\,B_{k}}{\sum_{k=0}^{n-1} v^{k}\,{}_{k}p}$$

- ${}_{k}p$ is the probability that the base policy is in force and the rider hasn't been claimed at time $k$.
- $r_{k}$ is the probability of a claim under the rider in year $k+1$.
- $B_{k}$ is the value of the claim at the end of that year.
- $v$ is the discount factor for one year.

> [!example]- What is the net annual premium for this waiver of premium rider? {Example}
> The base policy has a premium of $\$1{,}200$ a year, and the rider covers three years. Interest is 5%. Each year 0.1% of healthy insureds die and 5% lapse. The value of a waiver is that of $\$1$ a year of waived premium, from the date of the claim.
>
> | Year | 1 | 2 | 3 |
> |---|---|---|---|
> | Probability of a disability claim | 0.0020 | 0.0025 | 0.0030 |
> | Value of a $\$1$ a year waiver | 9.0 | 8.5 | 8.0 |
>
> > [!answer]-
> > - The probabilities of being healthy and in force at the start of each year are 1, 0.9470 and 0.8963.
> > - The present values of claims are $\$20.57$, $\$21.90$ and $\$22.30$, or $\$64.77$ in total.
> > - The present value of a premium of 1 a year is 2.7149.
> > - The rider premium is $64.77/2.7149 = \$23.86$, or 2.0% of the base premium.

## Additional and accelerating riders

An **additional** rider pays on top of the death benefit, so its whole cost is new. An **accelerating** rider pays part of the death benefit early, so the insurer loses only the interest on the advance, the premiums that stop, and the claims from insureds who would have lapsed or outlived the cover. The accelerating form is cheaper for the same sum.

## Effects on the base policy

- **Selection.** People who expect to claim are more likely to choose a rider, so its claims can be above those of the insured population as a whole.
- **Lapse.** A policy with riders is often kept longer, which changes the base policy's lapse assumption as well.
- **Take-up.** Fixed costs of building a rider are spread over few policies if it is rarely chosen.
- **Underwriting.** A rider may need evidence the base policy doesn't, such as occupation for a disability benefit.

> [!trap] Using population rates for an option that the insured controls
> Those who use a guaranteed insurability option are mostly the ones whose health has worsened. Their mortality is worse than that of newly underwritten lives, and the cost of the option is that difference.
