---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:04c0d15756580faa02270efd002fe95f0313993dfb2a5ee8167c7d47b9cf1c59
  sources:
    - "CLHIA, Guideline G3, Group Life and Group Health Insurance (2026), sections 2 to 9, sha256:b46dd5b40d8563d3714f1d67fc08ea058cae69056d8670a2e8d6eda440f1cd43 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/2026-G3-Guideline-EN-Public.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Waiver of Premium.md
---

**Waiver of Premium** is a provision under which the insurer gives up the premiums falling due on a policy while the insured is disabled, and keeps the insurance in force. In [[Group Insurance|group insurance]] it applies to a disabled plan member's life insurance and to any cover on the member's family that depends on it.

A plan's waiver provision sets:

| Term | Usual form in a group plan |
| :--- | :--- |
| Definition of disability | The same as for long-term disability, or stricter |
| Waiting period | A period of continuous disability, during which premiums are still paid |
| Age limit | Disability must begin before a stated age, and the waiver ends at a stated age, often 65 |
| Amount | The insurance in force when disability began, less any reductions by age in the contract |

> [!example]- A member with $\$150{,}000$ of group life insurance becomes disabled at 50, and dies at 58 without returning to work. What did the waiver change? {Example}
> - After the waiting period, neither the member nor the employer paid for the life insurance.
> - The insurance stayed in force for the eight years, although the member had stopped working and paid no premium.
> - The insurer pays $\$150{,}000$ to the beneficiary.

## Reserve for a disabled life

Once a waiver is approved, the insurer owes a death benefit and expects no premium, so it holds a reserve. For a member with insurance $B$ whose cover can last $n$ more years, with deaths paid at year end, it is

> $$V = B \sum_{t=0}^{n-1} v^{t+1}\, {}_{t}p\; q^{(d)}_{t}$$

- ${}_{t}p$ is the probability that the member is still alive and disabled after $t$ years.
- $q^{(d)}_{t}$ is the probability that a member disabled at time $t$ dies in the next year.

Deaths are more likely among disabled people than among those at work, so $q^{(d)}_{t}$ comes from a disabled-life table. Recovery ends the waiver, so ${}_{t}p$ falls through both death and recovery.

> [!example]- What reserve does this approved waiver need? {Example}
> A disabled member has $\$100{,}000$ of group life insurance that ends in 3 years. Each year a disabled member dies with probability 4% and recovers with probability 10%. Interest is 5%.
>
> > [!answer]-
> > - Each year $1 - 0.04 - 0.10 = 0.86$ of disabled members remain disabled.
> > - The death probabilities are $0.04$, $0.86 \times 0.04 = 0.0344$ and $0.86^2 \times 0.04 = 0.029584$.
> > - The present value for each dollar is $0.04/1.05 + 0.0344/1.05^2 + 0.029584/1.05^3 = 0.094853$.
> > - The reserve is about $\$9{,}485$.

## When the group contract ends

A member who is disabled when the contract ends stays insured by the insurer that covered the start of the disability. Under the CLHIA's Guideline G3 (2026):

- The terminating insurer continues the waiver when the disability is reported within 180 days of its start, or a longer period set by the contract or the law.
- It also accepts a recurrence of the same disability within 180 days of recovery.
- If the member dies during the waiting period, the terminating insurer decides the claim as if the waiting period had been met and a claim had been made.
- The replacing insurer covers the member, on payment of premiums, when the old contract had no waiver or the member does not qualify for it.

> [!example]- Which insurer pays this life claim after a change of insurer? {Example}
> An employer changes insurers on 1 July. A member off sick since 1 May dies on 1 August, before the 120-day waiting period of the first contract's waiver ends.
>
> > [!answer]-
> > - The disability began while the first contract was in force, and that contract has a waiver provision.
> > - The first insurer treats the waiting period as met. If the member's condition met the definition of disability, it pays.
> > - If the condition did not meet the definition, the member did not qualify for the waiver, and the new insurer pays.

> [!trap] Assuming the cover follows the employer to the new insurer
> The waiver is a claim that has already happened, so it stays with the insurer on risk when the disability began. Quoting the new contract without asking who is disabled leaves a gap or pays the same claim twice.
