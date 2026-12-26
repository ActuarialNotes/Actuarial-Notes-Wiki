---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f3gb
  content_hash: sha256:e87f56856af9e32492e9494f268019e68f665b97ba4bedeb75dc60e5edd57fb1
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), sections 4.3, 7.5, 7.5.2.1 and 8, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Justice Canada, Income Tax Act, paragraph 6(1)(f), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cross-Experience Rating.md
---

**Cross-Experience Rating** is an arrangement in which an insurer combines the experience of several benefits of one group, so that a surplus on one pays for a deficit on another. It is also called cross-pooling of experience, and is common under [[Refund Accounting|refund accounting]].

For a group with benefits $j = 1, \dots, m$, the combined balance is

> $$S = \sum_{j=1}^{m} (P_j - C_j - R_j)$$

- $P_j$ is the premium for benefit $j$.
- $C_j$ is its incurred claims, including the change in reserves.
- $R_j$ is its retention: the insurer's expenses, taxes, risk charge and profit.

Without cross-rating, each surplus is refunded and each deficit is carried forward by itself, so the policyholder can receive a cheque in the same year that the insurer has a loss.

> [!example]- What does cross-rating change for this employer and its insurer? {Example}
> In \$000:
>
> | Benefit | Premium | Claims | Retention |
> | :--- | ---: | ---: | ---: |
> | Life | 200 | 130 | 30 |
> | Long-term disability | 500 | 560 | 60 |
> | Health and dental | 900 | 760 | 90 |
>
> > [!answer]-
> > - The balances are $+40$ for life, $-120$ for disability and $+50$ for health and dental.
> > - Rated separately, the employer is refunded $40 + 50 = 90$ and the insurer carries a deficit of 120.
> > - Rated together, the balance is $40 - 120 + 50 = -30$. There is no refund, and the deficit is only 30.
> > - If the employer left now, the insurer would lose 30 instead of 120.

## What it does for each side

| | Policyholder | Insurer |
| :--- | :--- | :--- |
| Advantage | Fewer renewal increases caused by one bad benefit, and a lower risk charge | Recovers deficits sooner and loses less when a group leaves |
| Disadvantage | Smaller refunds, and a good result on one benefit hides a problem on another | Must track the combined balance and still price each benefit |

The CIA's 2026 note on valuing group liabilities adds a point for the actuary: the liability for future refunds has to follow the same rules as the agreement. A surplus on one benefit can't be reserved as a refund if a deficit on another will absorb it.

## Taxes and who paid the premium

Cross-rating moves money between benefits that are taxed differently, and between payers. Suppose employees pay for long-term disability, so that the benefit is received tax free, while the employer pays for health and dental. If a surplus on the employer's benefit covers a disability deficit, the employer has in effect paid part of the cost of the disability plan. An employer contribution can make [[Taxation of Group Benefits#Disability income|disability benefits taxable]].

A plan with employee-paid disability insurance can therefore keep that benefit out of the cross-rated pool, or apply its surplus only to the employees' own premiums.

> [!trap] Reading the combined result as good news for every benefit
> A combined surplus can hide a disability plan priced 20% too low. Set the renewal rate for each benefit from its own experience, and use the combined balance only for the refund.
