---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f90b9268f6c0317cee4c616129baf846ea1c14cf9b534c38c1d6b94bee99ab1
  sources:
    - "CIA, Sources of Earnings Calculations: Group Life and Health (210069e), sha256:fe7c6b484c2521dfeb611e2bf655e0ffc13fcddcdd4f30e893c8e17c18024744 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37455&fid=33178"
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Frasca and LaSorella, Embedded Value: Practice and Theory (2009), sections 1, 2.2, 2.6 and 4 and appendix, sha256:2c9a6abef31e4f54a75c99dc79875b3a490b2527a7730e0d2efa52e24f5f3392 — https://www.soa.org/globalassets/assets/library/journals/actuarial-practice-forum/2009/march/apf-2009-03-frasca-lasorella.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Sources of Earnings.md
---

**Sources of Earnings** (SOE) is an analysis that splits an insurer's earnings for a period into the profit it expected and the gains or losses caused by experience that differed from expected. It shows which part of a business made or lost the money.

For a group block, earnings are

> $$\text{Earnings} = \text{Expected profit} + \sum_k \text{Experience gain}_k$$

- $k$ runs over the sources: claims, investment income, expenses, commissions, premium taxes and fee income.

Expected profit is the profit margin in the rates times the premium. The gain from claims, usually the largest of the experience gains in group insurance, is

> $$G = \big[P(1 - e - m) + I\big] - C$$

- $P$ is the premium.
- $e$ is the total load for expenses, commissions and premium tax, as a share of premium.
- $m$ is the net margin for risk and profit.
- $I$ is the interest required on the claim liabilities.
- $C$ is claims incurred. The amount in brackets is the claims the rates expected.

> [!example]- Where did this block lose money? {Example}
> A fully insured group block has loads of 13% of premium. All gains other than those from claims are zero.
>
> | | First policy period | Renewal periods |
> | :--- | ---: | ---: |
> | Premium | $\$6{,}000{,}000$ | $\$25{,}000{,}000$ |
> | Net margin | 1% | 4% |
> | Required interest | $\$60{,}000$ | $\$300{,}000$ |
> | Incurred claims | $\$5{,}400{,}000$ | $\$20{,}700{,}000$ |
>
> > [!answer]-
> > - Expected profits are $\$60{,}000$ and $\$1{,}000{,}000$.
> > - Expected claims in the first period are $0.86 \times 6{,}000{,}000 + 60{,}000 = \$5{,}220{,}000$, so claims give a loss of $\$180{,}000$.
> > - Expected claims at renewal are $0.83 \times 25{,}000{,}000 + 300{,}000 = \$21{,}050{,}000$, a gain of $\$350{,}000$.
> > - Earnings are $60{,}000 - 180{,}000 = -\$120{,}000$ in the first period and $\$1{,}350{,}000$ at renewal.
> > - The total of $\$1{,}230{,}000$ is above the expected $\$1{,}060{,}000$, and it hides a loss on new groups.

## First policy period and renewals

The most useful split for group business is between a group's first policy period and its renewals, because the two are priced differently.

- In the first period the insurer discounts to win the group and knows less about it, so the expected margin is thin. A loss from claims points to new-business underwriting, the [[Manual Rate|manual rate]] or the discounts.
- At renewal the group's own claims are known. A loss points to the [[Trend|trend]], [[Credibility|credibility]] or reserves used in the renewal, or to increases the sales team negotiated away.

## Fee income and refund business

- **[[Self-Insurance#Administrative services only|Administrative services only]] (ASO).** The insurer takes no claims risk, so its earnings are fee income less the expenses of serving these groups.
- **[[Refund Accounting|Refund accounting]] in surplus, or in deficit with a hold-harmless agreement.** Most of a good or bad claims result is passed to the policyholder through the refund liability. What is left is the profit charge, results above the pooling point, and any difference between what the account was charged or credited and what the insurer paid or earned.
- **Refund accounting in deficit with no such agreement.** The insurer bears the loss, so the analysis is the same as for insured business.

## Sources of earnings and embedded value

Both start from best-estimate assumptions and explain results by comparing actual with expected. They answer different questions.

| | Sources of earnings | [[Embedded Value]] |
| :--- | :--- | :--- |
| Question | Why were this period's earnings what they were? | What is the business in force worth to shareholders? |
| Looks | At the past period | At all future profits, discounted |
| Cost of capital | Not deducted | Deducted |

Because group contracts renew every year, much of a group block's embedded value rests on the assumed renewals.

## After IFRS 17

The Canadian Institute of Actuaries' method for group business dates from 2010 and was archived in 2024. Since [[IFRS 17]] took effect, the insurance service result and the finance result are reported separately in the financial statements. The comparison of actual with expected claims and expenses still explains the insurance service result. A loss on a group of contracts expected to be onerous is recognized at once, and not as it emerges.

> [!trap] Reading a gain as a well-priced block
> A gain means experience was better than assumed. A block priced with a margin of $-2\%$ and claims slightly better than expected shows an experience gain and still loses money, so read the expected profit first.
