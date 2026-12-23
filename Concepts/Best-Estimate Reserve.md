---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3ec9f0cfadbbd96b5cbb23f24b9f5b9174149ca54e3f36f3a3de68ce37f457e
  sources:
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)"
    - "CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735)"
    - "Actuarial Standards Board (Canada), Standards of Practice (January 2020), 1120.12 — https://www.casact.org/sites/default/files/2021-03/6C_CIA_CSOP.pdf (sha256 5044eee0ecfc09935b6ac9429f31c58b9190c31e04f6ad0aa2c276fec58d16cf)"
    - "Actuarial Standards Board, ASOP No. 43, s.2.1 and s.3.3(a), PDF pp.7, 9 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop043_159.pdf (sha256 776302c442cb8d3210fc41269d38caeec4c547da8159084b80fa2ac4ce949cce)"
    - "OSFI, Memorandum to the Appointed Actuary 2026, 4.10 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026 (sha256 a3f4011b7d2c98676fd37c44bbbff8fa09fc9f753a92be1d8b87844e2f874a38)"
    - "Actuarial Standards Board (Canada), Standards of Practice, Part 1000 (May 2026), 1120.12 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=711973&fid=711974 (sha256 d6617d655af053ab7124e485d13ac8ab14489579502b7554d05f4ff0719d45ed)"
    - "Actuarial Standards Board (Canada), Minor Revision, Part 1000 General (Document 226060, 6 May 2026), whole memorandum — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=823583&fid=823587 (sha256 41f24627c0317d95258796c714fb8b694b067f31f9aa7ae9f6c0e09f5134f942)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Best-Estimate Reserve.md
---

A **Best-Estimate Reserve** is an estimate of an insurer's future payments that is meant to be neither too high nor too low, with no margin added for uncertainty. Canadian actuarial standards define *best estimate* as "without statistical bias". For an insurer reporting under [[IFRS 17]], the estimate is the mean of the possible outcomes:

> $$\text{Best Estimate} = \sum_i p_i\,x_i$$

- $x_i$ is the total of the future payments in scenario $i$.
- $p_i$ is the probability of scenario $i$, and the probabilities add to $1$.

The scenarios cover the full range of outcomes, good and bad. The mean is generally different from the most likely outcome (the [[Mode|mode]]) and from the [[Median|median]].

> [!example]- What is the best estimate, and how does it compare with the most likely outcome? {Example}
> An insurer expects its [[Unpaid Claims|unpaid claims]] to settle for $\$8$ million with probability $60\%$, $\$12$ million with probability $30\%$, or $\$30$ million with probability $10\%$.
>
> > [!answer]-
> > - The best estimate is $0.60 \times 8 + 0.30 \times 12 + 0.10 \times 30 = \$11.4$ million.
> > - The most likely outcome and the median are both $\$8$ million, which is $\$3.4$ million too low as a mean.
> > - The $\$30$ million scenario adds $\$3.0$ million to the mean although it has only a $10\%$ chance.

> [!idea] The idea
> A best estimate aims to be right on average, so any allowance for uncertainty is kept outside it.

## Best estimate and risk adjustment

IFRS 17 keeps the parts of the liability separate. The [[Fulfilment Cash Flows|fulfilment cash flows]] are

> $$\text{PV of Best Estimate} + \text{Risk Adjustment}$$

- $\text{PV of Best Estimate}$ discounts the expected payments at the [[IFRS 17 Discount Rates|IFRS 17 discount rates]].
- $\text{Risk Adjustment}$ is the [[Risk Adjustment for Non-Financial Risk|compensation the insurer requires]] for uncertainty in the amount and timing of the payments that comes from non-financial risk.

> [!example]- What are the fulfilment cash flows for the unpaid claims above? {Example}
> The $\$11.4$ million is expected to be paid in one amount two years from now. The discount rate is $4\%$ a year and the risk adjustment is $\$0.9$ million.
>
> > [!answer]-
> > - The present value of the best estimate is $11.4/1.04^2 = \$10.54$ million.
> > - The fulfilment cash flows are $10.54 + 0.90 = \$11.44$ million.

## How it is estimated

IFRS 17 does not require the actuary to write out every scenario or to use a stochastic model. The estimate must use all reasonable and supportable information available without undue cost or effort, and reflect conditions at the measurement date.

- **Property and casualty claims.** Methods such as the [[Chain Ladder Method|chain ladder method]] give the estimate. The data may hold too few very large claims, and the actuary may then have to adjust it upward for them, as with [[Low-Frequency High-Severity Risk|low-frequency, high-severity risks]].
- **Life and health benefits.** Premiums still to come within the [[Contract Boundary|contract boundary]] reduce the estimate. One projection on best-estimate assumptions is enough when good and bad outcomes roughly offset. A guarantee embedded in the contract breaks that symmetry, so its payments may have to be averaged over many economic scenarios.

## Naming the measure

"Best estimate" can describe how good an estimate is instead of what it measures. The U.S. standard on unpaid claims, ASOP No. 43, says the term is not enough on its own. The actuary must name the measure, such as a mean, a median, a percentile or an *actuarial central estimate*. That last measure is an expected value over the range of reasonably possible outcomes, which may leave out extreme events whose effect cannot be estimated reliably.

> [!trap] Adding caution to the best estimate
> Conservative assumptions inside the best estimate bias it, and adding the risk adjustment then counts the same uncertainty twice. Any margin belongs in the risk adjustment.
