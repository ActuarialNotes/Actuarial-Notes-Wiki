---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a538f3c6f010893c6c1809e0155f46da108afefc98c1f078c570209c554715a5
  sources:
    - "CIA Standards of Practice (effective April 1, 2026), subsection 1120, sections 1620 and 1630, section 2210, PDF pp. 6, 9-10, 63-69, 85, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c"
    - "ASOP 43 (ASB), s. 2.1, 3.3, 4.1, PDF pp. 7-9, 14, https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop043_159.pdf, sha256:776302c442cb8d3210fc41269d38caeec4c547da8159084b80fa2ac4ce949cce"
    - "CAS study note, An Introduction to IFRS 17 for P&C Actuaries, section 5.1, PDF pp. 3, 13, https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf, sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, Chapters 13 and 15, PDF pp. 290-298, 351-353, https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Best-Estimate Reserve.md
---

A **Best-Estimate Reserve** is an estimate of unpaid claims made without statistical bias. It includes no margin for conservatism, so on average it is neither too high nor too low. The CIA Standards of Practice define *best estimate* as "without statistical bias". When the possible outcomes and their probabilities are known, the best estimate is

> $$\text{Best Estimate} = \sum_i p_i\,x_i$$

- $x_i$ is the amount of [[Unpaid Claims|unpaid claims]] in outcome $i$.
- $p_i$ is the probability of outcome $i$.

> [!example]- What is the best estimate of these unpaid claims? {Example}
> An actuary judges that unpaid claims have four possible outcomes:
>
> | Unpaid claims (\$ millions) | 8 | 10 | 12 | 20 |
> | :--- | ---: | ---: | ---: | ---: |
> | Probability | 30% | 40% | 20% | 10% |
>
> > [!answer]-
> > - The best estimate is $8(0.3) + 10(0.4) + 12(0.2) + 20(0.1)$.
> > - This is $2.4 + 4.0 + 2.4 + 2.0 = \$10.8$ million.
> > - The most likely outcome and the median are both $\$10$ million, which leaves out the effect of the possible $\$20$ million outcome.

## Best estimate and margin

A reserve above the best estimate contains a margin. The CIA Standards name two amounts:

- The **margin for adverse deviations** is the difference between an assumption used and the best estimate assumption.
- The **provision for adverse deviations** is the difference between the result of the calculation and the result on best estimate assumptions.

An actuary includes such a provision only to the extent the engagement, the law or a practice-specific standard requires it. Under [[IFRS 17]] the estimate of future cash flows stays unbiased, and compensation for uncertainty is a separate [[Risk Adjustment for Non-Financial Risk|risk adjustment]]. The Standards say this risk adjustment is not a provision for adverse deviations.

> [!example]- How much of this reserve is best estimate, and how much is provision? {Example}
> The best estimate loss ratio for an accident year is 70%, and an actuary uses 74% to be prudent. Earned premium is $\$50$ million and paid claims are $\$12$ million.
>
> > [!answer]-
> > - The best-estimate reserve is $0.70 \times 50 - 12 = \$23$ million.
> > - The reserve on the prudent assumption is $0.74 \times 50 - 12 = \$25$ million.
> > - The margin in the assumption is 4 points of loss ratio, and the provision in the result is $\$2$ million.

## Choosing best estimate assumptions

CIA Standards section 1620 asks the actuary to take account of:

1. The circumstances affecting the work, learned from claims, underwriting and other staff.
2. Past experience data.
3. The relationship of past experience to expected future experience.
4. Anti-selection.
5. The relationship among the matters assumed, such as claims inflation and the discount rate.

The usual reserving methods, such as the [[Chain Ladder Method|chain ladder]] and [[Expected Loss Method|expected loss]] methods, produce one figure and no probabilities. A CAS study note on IFRS 17 says they already estimate the expected value, so they remain usable. The actuary selects from several methods, and the average of the results is not automatically the best estimate. A method known to be distorted, for example by a change in claim settlement speed, is adjusted or given no weight.

## Best estimate and actuarial central estimate

The U.S. standard, [[ASOP 43 - Property Casualty Unpaid Claim Estimates (ASB - 2007)|ASOP 43]], uses **actuarial central estimate**: an expected value over the range of reasonably possible outcomes. That range can leave out extreme events whose contribution cannot be estimated reliably. ASOP 43 says "best estimate" alone does not identify what an estimate is meant to measure, because it describes the quality of the estimate. A report is clearer when it states:

- the measure, such as a mean or a percentile
- whether the amount is discounted
- whether it is gross or net of [[Reinsurance|reinsurance]] and other recoveries
- the valuation date

## Testing a best estimate for bias

One year's shortfall does not show bias, since actual claims will differ from any estimate. Repeated differences with the same sign do suggest it. The actuary compares actual with expected claims after each valuation ([[Actual vs Expected Analysis|actual versus expected analysis]]) and looks for a pattern across accident years.

> [!trap] Using the most likely outcome as the best estimate
> Unpaid claims are usually skewed to the right, with a small chance of a much larger amount. The mean is then above the mode and the median, so a reserve set at the most likely outcome is too low on average.
