---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4e70d49a2ab707422d1caffc264c837f364c6e7b5ccd0d70e2742e7c824b3e2c
  sources:
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 289-304, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "Fisher et al., Individual Risk Rating (CAS study note), Chapters 1 and 2, pp. 5-7, 17-28, 103, https://www.casact.org/sites/default/files/2021-03/8_Fisher_et_al.pdf, sha256:3182cd5d8ebccc92be67a246e61a527acda5b304b823448d99f8a2546ca07b81"
    - "CIA Standards of Practice (effective April 1, 2026), section 1620.02, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Large Account Pricing.md
---

**Large Account Pricing** is the pricing of a commercial risk big enough for its own loss experience to be a main basis of the premium. The expected loss cost is a credibility-weighted average:

> $$L = Z\,L_{\text{own}} + (1 - Z)\,L_{\text{manual}}$$

- $L_{\text{own}}$ is the account's own past losses per unit of exposure, developed to ultimate and trended to the policy period.
- $L_{\text{manual}}$ is the loss cost underlying the manual rate for its [[Rating Class|class]].
- $Z$ is the [[Credibility|credibility]] of the account's own experience, which rises with its expected losses.

> [!example]- An account's own loss cost is $\$14.00$, the manual loss cost is $\$18.00$ and its credibility is 75%. What loss cost should the price use? {Example}
> - Both loss costs are per $\$1{,}000$ of sales.
> - The loss cost is $0.75 \times 14.00 + 0.25 \times 18.00$.
> - This is $10.50 + 4.50 = \$15.00$ per $\$1{,}000$ of sales.

## Considerations for a large account

1. **Credibility.** The largest risks can be rated entirely on their own experience. Large losses are less predictable than small ones, so losses are capped for each occurrence, and the cost above the cap is priced separately.
2. **Changes in the account.** The CIA Standards ask how past experience relates to expected future experience. An acquisition, a closed plant or a new product makes past losses a poorer guide, so the history is adjusted or given less credibility.
3. **Exposure.** Exposure across several coverages can be hard to track. A composite rate uses one measure, such as sales, and the final premium follows an audit of it.
4. **Risk sharing.** Many large insureds keep their predictable losses and insure the volatile ones.
5. **Credit risk.** Under a large deductible or retrospective rating, the insured owes the insurer money after losses occur, so the insurer may need collateral and a charge for default. A self-insured retention has no such risk, because the insured pays the retained losses itself.
6. **Loss control.** An insured that pays part of its losses has more reason to prevent them.

## Approaches to pricing a large account

| Approach | Who bears the losses | Suits |
| :--- | :--- | :--- |
| Guaranteed cost, with [[Experience Rating\|experience rating]] | The insurer, for a fixed premium | An insured that needs a certain cost |
| Loss-rated composite rate | The insurer, at a rate from the insured's own experience | An account with credible experience and complex exposures |
| [[Large Deductible Policy\|Large deductible]] or [[Self-Insured Retention\|self-insured retention]] | The insured below the retention, the insurer above it | An insured with the finances to pay its predictable losses |
| [[Retrospective Rating\|Retrospective rating]] | Shared, since the premium changes with the period's losses, between a minimum and a maximum | An insured that wants good results reflected quickly |

An aggregate limit on the insured's share can be added to the last two. The insurer then charges for expected losses above it ([[Large Deductible Policy#Aggregate deductible limit|aggregate deductible limit]]).

## Loss-rated composite rate

When the account's experience is taken as fully credible, the rate per unit of exposure is

> $$\text{Composite Rate} = \frac{\text{Trended Ultimate Losses}\,/\,\text{ELR}}{\text{Trended Exposure}}$$

- $\text{Trended Ultimate Losses}$ are losses and [[Allocated Loss Adjustment Expense|ALAE]] for the experience period, usually capped per occurrence.
- $\text{ELR}$ is the expected loss and ALAE ratio, so dividing by it adds expenses and profit.
- $\text{Trended Exposure}$ is the composite exposure for the same years, trended if it is sensitive to inflation.

No experience modification is applied, because the insured's experience is already in the rate.

> [!example]- What are the composite rate and the deposit premium? {Example}
> A manufacturer's capped losses and ALAE trend at 5% a year and its sales at 2%. The expected loss and ALAE ratio is 70%, and expected sales for the policy period are $\$60$ million.
>
> | Reported losses (\$000) | Factor to ultimate | Years of trend | Sales (\$ millions) |
> | ---: | ---: | ---: | ---: |
> | 620 | 1.10 | 4 | 50 |
> | 580 | 1.25 | 3 | 52 |
> | 410 | 1.60 | 2 | 55 |
>
> > [!answer]-
> > - The trended ultimate losses are $829.0 + 839.3 + 723.2 = 2{,}391.5$, in thousands.
> > - The trended sales are $54.12 + 55.18 + 57.22 = 166.53$, in millions.
> > - The premium for the period would be $2{,}391.5/0.70 = 3{,}416.4$, in thousands.
> > - The composite rate is $3{,}416.4/166.53 = \$20.52$ per $\$1{,}000$ of sales.
> > - The deposit premium is $60{,}000 \times 20.52 = \$1{,}231{,}200$, adjusted after the sales are audited.

## Choosing a technique and its limits

- **Own experience** is a poor guide when the account has changed, or when it has too few claims to be credible.
- **Manual rates** describe the average of a class, and an account's own losses can differ widely from it.
- **Loss-sensitive plans** reflect good or bad experience immediately. The insured's cost is uncertain, and the insurer has higher administrative costs and, in most plans, credit risk.

Underwriters may know of changes that are not yet in the data, such as a new loss control program. [[Schedule Rating|Schedule rating]] brings that view into the price as a percentage credit or debit, documented and subject to a maximum. The underwriter avoids counting the same effect twice once it appears in the account's losses.

> [!example]- Which approach suits this contractor? {Example}
> A contractor has ten years of stable small losses, strong finances and no large loss in its history. It wants to lower its insurance cost.
>
> > [!answer]-
> > - A large deductible suits it, because its small losses are predictable and it can pay them.
> > - Its own experience can price the losses below the deductible.
> > - The absence of a large loss is not evidence that none can occur, so the layer above the deductible is priced from wider data.
> > - An aggregate limit would protect it from an unusual number of small losses, at an additional charge.

> [!trap] Pricing the excess layer from the account's own history
> A history with no large loss gives an expected excess loss of zero. Large losses are too rare for one account's history to show their expected cost.
