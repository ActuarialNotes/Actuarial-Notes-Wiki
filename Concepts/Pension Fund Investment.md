---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:097097e81d9d53cc928fc08031e212c306289dced96995c1fc5e1219d32fe396
  sources:
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 41-46, 57-66 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 3-13 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)"
    - "FASB Statement No. 87 (codified in ASC 715-30), para. 30 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d)"
    - "Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "Actuarial Standards Board, ASOP No. 4 (December 2021, Doc. No. 205), sections 2.1, 2.2 and 2.17 — https://www.actuarialstandardsboard.org/asops/asop-no-4-measuring-pension-obligations-and-determining-pension-plan-costs-or-contributions/ (sha256 de84ff776cafdcd9751f2830f02ed8d9dbad7b398951f79b1ec2cdd9446d299a)"
    - "OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, going concern discount rate and section 2.8.1 (smoothing of assets) — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/preparation-actuarial-reports-defined-benefit-pension-plans (sha256 ab37298ddb2886b8b77cbb6f71e08c0975f45e92f1cc71b7b79407725c6b9b76)"
    - "Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), s. 22 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Fund Investment.md
---

**Pension Fund Investment** is the investing of the assets set aside to pay a [[Pension Plan|pension plan's]] benefits. Over the life of a [[Defined Benefit Plan|defined benefit plan]], and leaving expenses aside, the money must satisfy

> $$\text{Benefits} = \text{Contributions} + \text{Investment Earnings}$$

- $\text{Benefits}$ are fixed by the plan's terms.
- $\text{Contributions}$ come from the employer, and from members in some plans.
- $\text{Investment Earnings}$ depend on how the fund is invested.

Higher earnings mean lower contributions. They also mean more risk, and the employer usually has to make up a shortfall.

> [!example]- How much does an extra 2% a year save on a $\$1{,}000{,}000$ benefit due in 20 years? {Example}
> - The fund is expected to earn 4% or 6% a year, and the money is set aside today.
> - At 4%, the amount needed is $1{,}000{,}000/1.04^{20} = \$456{,}387$.
> - At 6%, it is $1{,}000{,}000/1.06^{20} = \$311{,}805$.
> - The saving is $\$144{,}582$. It is only expected, and the employer owes the rest if the fund earns less.

## Security and cost

The two aims of a pension fund pull against each other. Members want their benefits to be secure. The employer wants the lowest contributions that will pay for them, and often stable ones.

| | Bonds matched to the liabilities | Equities and other return-seeking assets |
| :--- | :--- | :--- |
| Expected contributions | Higher | Lower |
| Funded ratio | Steadier | More volatile |
| Main risk left | Longevity and other changes in the benefits | Markets fall when the sponsor is also under pressure |

Many funds hold some of each. The U.S. corporate plans in a 2020 Milliman study had about 45% in fixed income and 35% in equities. The mix depends on how much risk the trustees are willing to bear, given the fund and its sponsor. [[Investment Strategy|Investment strategy]] covers how it is chosen and changed.

## Setting the policy

The [[Investment Policy Statement|investment policy]] should fit the plan's [[Funding Policy|funding policy]]. A funding policy that promises steady contributions doesn't fit an asset mix that swings widely. In Canada, the plan's administrator keeps a written **Statement of Investment Policies and Procedures**, and the pension regulators' guideline asks that the two documents agree.

The administrator is held to a fiduciary standard. In Ontario, it may not knowingly let its own interest conflict with its duties to the fund.

## Interaction with the valuation

The assets reach the valuation in three ways:

1. The expected return on the asset mix can set the [[Going-Concern Valuation|going-concern]] discount rate, so [[Investment Policy Statement#Interaction with valuation|a change in the mix changes the liability]].
2. Where the discount rate comes from bond yields, the mix leaves the liability alone. It decides how closely the assets follow it.
3. The [[Asset Valuation Method|asset valuation method]] decides how fast gains and losses reach the contribution or the expense.

The [[Actuarial Cost Method|cost method]] allocates the value of the benefits to years, usually as a normal cost and an accrued liability. Under some methods, those amounts also depend on the value of the assets.

> [!example]- How much of this year's investment loss does the smoothed asset value show? {Example}
> A fund expected to have $\$107$ million at year-end and has $\$97$ million. The plan spreads each year's gain or loss evenly over five years, starting this year. There were no earlier gains or losses.
>
> > [!answer]-
> > - The loss is $107 - 97 = \$10$ million.
> > - One-fifth, or $\$2$ million, is recognized this year.
> > - The smoothed value is $107 - 2 = \$105$ million, which is $\$8$ million above the market value.
> > - The remaining $\$8$ million is recognized over the next four years.

## Managing sponsor risk

The asset mix lets a sponsor change its risk without changing the benefits, and benefits already earned are hard to reduce. Moving into bonds that match the liabilities makes the funded ratio and the contributions more stable. It also gives up expected return, so expected contributions rise. [[Plan Sponsor Risk]] sets this beside the other choices.

> [!trap] Calling the fund safe because it holds bonds
> If rates fall by 1%, bonds with a [[Duration|duration]] of 2 gain about 2%, while a liability with a duration of 14 rises by about 14%. The bonds offset the change only if their duration and amount suit the liability.
