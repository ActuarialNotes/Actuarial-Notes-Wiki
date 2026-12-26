---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:816e287290ee20f2d7f677f14044e01707f1d8872d4a4b12b5c75c93a913fda6
  sources:
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 3, 4.6 and 8.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Victor Group Benefits, Large Claim Pooling information sheet (2021), sha256:2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf"
    - "A Practical Approach to Assigning Credibility for Group Medical Insurance Pricing (Fuhrer, SOA, December 2015), pp. 10-11 — https://www.soa.org/globalassets/assets/files/research/research-2015-practical-approach-assigning-credibility-group-medical.pdf (sha256 b2c41c7aa7f14d066c0a81990dca632d7e87ed8e8895cffd6b56070303ca3e67)"
    - "Large Claim Pooling information sheet (Victor Group Benefits, 2021), p. 1 — https://www.victorinsurance.ca/content/dam/victor/canada/documents/english/highlight-sheets/group-benefits/Victor_InfoSheetLargeClaimPooling_E.pdf (sha256 2ff26ffedf0c6c6965efeeb04cdbdb4a8f78a9d9e3a914b90b4529b9e479fc04)"
    - "Healthcare Pooling Administrative Guidelines (Empire Life, January 2018), p. 2 — https://www.empire.ca/sites/default/files/2018-03/HealthcarePoolingAdminGuidelines-EN-FINAL-JAN2018.pdf (sha256 5952a7733e342bfa026f7bd972eb5816931ffed66489cb2842b6949c0c06bd02)"
    - "Drug insurance in Quebec: pooling terms and conditions for 2026 (iA, 2025-12-11), table — https://iatoday.ia.ca/publications/2025-12-11/drug-insurance-in-quebec-pooling-terms-and-conditions-for-2026 (sha256 67ed1c8e86e9dc55242a65d88d8701795948e32e10c05b892fb06461ec1df944)"
    - "Study Note: Experience rating on group health insurance (CIA, May 2023), credibility section — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36313&fid=17207 (sha256 02758169109e63be01326d0337546440590674cea12ec953e2cadaa3f848ac12)"
    - "The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 29-31, 41-42 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Claim Pooling.md
---

A **Claim Pooling** arrangement removes the part of each large claim above a set amount, the pooling point, from a group's own experience and spreads its cost over all the groups in the pool. Each group pays a pooling charge for this in its premium.

The claims used in the group's [[Experience Rating|experience rating]] are

> $$C = \sum_i \min(X_i,\ L) + P$$

- $X_i$ is the total claims of covered person $i$ in the experience period.
- $L$ is the pooling point.
- $P$ is the pooling charge, which covers the expected cost of claims above $L$.

> [!example]- What are the group's claims per member per month before and after pooling? {Example}
> A group of 300 members had $\$1{,}500{,}000$ of claims last year. Two members had claims of $\$260{,}000$ and $\$90{,}000$, and nobody else exceeded the pooling point of $\$75{,}000$. The pooling charge is $\$45$ per member per month.
>
> > [!answer]-
> > - The year has $300 \times 12 = 3{,}600$ member months, so the claims before pooling are $1{,}500{,}000/3{,}600 = \$416.67$.
> > - Pooling removes $(260{,}000 - 75{,}000) + (90{,}000 - 75{,}000) = \$200{,}000$.
> > - The claims kept are $1{,}300{,}000/3{,}600 = \$361.11$.
> > - Adding the charge gives $361.11 + 45.00 = \$406.11$.

## Pooling and credibility

Capping large claims lowers the variance of the group's experience, so the experience deserves more [[Credibility|credibility]]. The renewal estimate then blends it with the [[Manual Rate|manual rate]]:

> $$R = Z\,C + (1 - Z)\,M$$

- $Z$ is the credibility of the pooled experience.
- $M$ is the manual claim cost.

The estimate $C$ must include the pooling charge. Dropping the claims above $L$ without replacing their expected cost would understate the projection.

## Choosing the pooling point

Lowering the pooling point raises credibility at first. Past some level it discards so much of the group's data that credibility falls again, so there is an optimum. The optimum rises with group size, because a large group's total claims vary less in relative terms. One rule of thumb in a 2015 Society of Actuaries report puts the pooling point between 5% and 15% of projected annual claims.

In Quebec, private drug plans are pooled across insurers, and groups with fewer than 6,000 plan members all follow one standard formula. Its 2026 thresholds rise from $\$10{,}000$ per certificate for groups under 25 certificates to $\$300{,}000$ for groups of 4,000 to 5,999.

## Pooling and stop-loss insurance

A [[Self-Insurance Funding|self-insured]] employer gets similar protection from specific stop-loss insurance, which reimburses the plan for one person's claims above a deductible. In a projection for a self-insured plan with stop-loss cover, the claims above the deductible are removed and the stop-loss premium is added, in the same way as a pooling charge.

## Pooling group life and long-term disability

Large claims in group life and long-term disability (LTD) come from the size of the benefit or the length of the claim, so the pool is defined differently from health.

- **By amount.** Life insurance above a set volume on one person, or LTD benefit above a set monthly amount, is pooled. The pooled part is charged at manual rates.
- **By duration.** The group's experience is charged with the first years of each LTD claim, such as two or five, and the pool pays from then on.
- **By share.** The group keeps a fixed percentage of every LTD payment, and the pool takes the rest.
- **In aggregate.** Total claims charged to the group for the year are capped at a percentage of premium.

> [!example]- What is charged to this group's life experience? {Example}
> A group has three death claims of $\$80{,}000$, $\$150{,}000$ and $\$600{,}000$. Amounts above $\$200{,}000$ on one life are pooled, for a charge of $\$22{,}000$. Total claims charged are also capped at 110% of the $\$400{,}000$ premium.
>
> > [!answer]-
> > - After pooling by amount, the claims are $80{,}000 + 150{,}000 + 200{,}000 = \$430{,}000$.
> > - The aggregate cap is $1.10 \times 400{,}000 = \$440{,}000$, so it doesn't apply.
> > - The group is charged $430{,}000 + 22{,}000 = \$452{,}000$, against $\$830{,}000$ of claims.

> [!trap] Assuming every large claim is pooled
> Some arrangements pool only claims that are not expected to recur. A member on a costly drug taken every year may then stay in the group's experience, so the terms of the arrangement decide whether the group is protected.
