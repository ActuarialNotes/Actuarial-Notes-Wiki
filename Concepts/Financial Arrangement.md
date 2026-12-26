---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:24c8890b7bd5c51c3d0fde7a24834ad888355d0ac125dc11125f7d81c843055f
  sources:
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Arrangement.md
---

A **Financial Arrangement** is the part of a group contract that decides how the plan's claims are paid for: how the rate is set, who keeps the money left over when claims are low, and who pays when they are high. It is also called the plan's **funding arrangement** or underwriting arrangement.

The arrangements used in Canada, from the one that leaves the policyholder with the least claims risk to the one that leaves it with the most, are:

| Arrangement | Rate or cost rests on | Surplus goes to | Deficit falls on |
| :--- | :--- | :--- | :--- |
| Fully pooled | [[Manual Rate\|Manual rates]] | Insurer | Insurer |
| Prospectively experience rated | A [[Credibility\|credibility]]-weighted mix of manual rates and the group's own claims | Insurer | Insurer |
| [[Refund Accounting\|Refund accounting]] | The group's own claims | Policyholder | Insurer first, then recovered from later surpluses |
| Refund accounting with a [[Hold-Harmless Agreement\|hold-harmless agreement]] | The group's own claims | Policyholder | Policyholder |
| [[Self-Insurance#Administrative services only\|Administrative services only]] (ASO) | Claims paid plus a fee | Policyholder | Policyholder |

A plan can use a different arrangement for each benefit. Life insurance is often fully pooled for a small employer whose dental plan is experience rated.

> [!example]- What does each arrangement cost this employer in a good year and in a bad one? {Example}
> The annual premium for a dental plan is $\$1{,}000{,}000$, and the insurer's charges for expenses, risk and profit are 12% of premium. Incurred claims are $\$780{,}000$ in a good year and $\$960{,}000$ in a bad one. Under ASO the fee is 6% of claims. Ignore interest, taxes and changes in reserves.
>
> > [!answer]-
> > - In the good year the insured plan has a surplus of $1{,}000{,}000 - 120{,}000 - 780{,}000 = \$100{,}000$. In the bad year it has a deficit of $\$80{,}000$.
> > - Non-refund: the employer pays $\$1{,}000{,}000$ in both years.
> > - Refund accounting: it pays $\$1{,}000{,}000$ less a $\$100{,}000$ refund, or $\$900{,}000$, in the good year. In the bad year it pays $\$1{,}000{,}000$, and the deficit is carried forward.
> > - Refund accounting with hold harmless: it owes the insurer the $\$80{,}000$ too, so the bad year costs $\$1{,}080{,}000$.
> > - ASO: it pays $1.06 \times 780{,}000 = \$826{,}800$ or $1.06 \times 960{,}000 = \$1{,}017{,}600$.
> > - The more risk the employer takes, the wider the gap between its two years.

## Fully pooled and prospectively rated plans

Both are **non-refund** arrangements: the premium buys the cover, and nothing is settled afterwards.

- Under full pooling, the group's own claims don't affect its rate. It suits small groups and rare claims, such as life insurance for 40 members.
- Under prospective experience rating, past claims change the rate for the next period only. The insurer does not collect a past loss or return a past gain. How the renewal rate is worked out is in [[Experience Rating#Group insurance renewals|group insurance renewals]].

Full pooling is prospective rating with a credibility of zero.

## Pooling and retention

Two terms of the contract apply under most of the arrangements.

**[[Claim Pooling|Pooling]]** takes the part of a claim above a set amount out of the group's experience, for a charge. A refund-accounted or ASO plan without it could lose several years of surplus to one claim.

**Retention** is the part of the premium the insurer keeps for its expenses, commissions, premium tax, risk charge and profit. The amount left is the money available for claims, so the break-even loss ratio, also called the **target loss ratio**, is

> $$\text{TLR} = 1 - \frac{\text{retention}}{\text{premium}}$$

> [!example]- By how much would this group's claims have to fall for it to break even? {Example}
> - Retention is 12% of a $\$1{,}000{,}000$ premium, so the target loss ratio is 88%.
> - Claims of $\$960{,}000$ give a loss ratio of 96%.
> - Break-even claims are $0.88 \times 1{,}000{,}000 = \$880{,}000$, which is $\$80{,}000$ or 8.3% lower.

## Arrangements between insurance and self-insurance

- Under a **retrospective premium** agreement, the policyholder pays a reduced premium and agrees to pay more later if claims exceed it. It suits a creditworthy policyholder that is already on refund accounting.
- Under a **split-funded** or minimum premium plan, the policyholder pays claims up to a yearly maximum and the insurer covers those above it.
- An ASO plan with [[Stop-Loss Insurance|stop-loss insurance]] leaves the employer with the predictable claims and moves the rest to an insurer.

## Choosing an arrangement

| Question | Points toward less risk for the employer | Points toward more |
| :--- | :--- | :--- |
| How large is the group? | Small, so its yearly total swings | Large and stable |
| What are the claims like? | Rare and large, as in life and long-term disability | Frequent and small, as in dental |
| Can it stand a bad year? | Tight budget or weak credit | Strong cash flow |
| Is the cover a long promise? | Benefits run for years after a claim | Claims are paid within months |

Group life insurance is not usually written as ASO, because a benefit paid by the employer is taxed less favourably for the beneficiary than insurance proceeds. Long-term disability is a poor fit because payments to a disabled member depend on the employer staying able to pay.

> [!trap] Treating refund accounting as no-risk for the insurer
> Refunds go to the policyholder, but a deficit stays with the insurer if the policyholder leaves before later surpluses repay it. Only a hold-harmless agreement gives the insurer a claim on the policyholder for it, and that claim is worth what the policyholder can pay.
