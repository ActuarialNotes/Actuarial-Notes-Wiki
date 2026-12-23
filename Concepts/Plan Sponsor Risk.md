---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3d25abe03ae7064e292b5b522c6de2bbeac5bd415354fe5d75adfd8f4c168c41
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Sponsor Risk.md
---

**Plan Sponsor Risk** is the risk that a [[Retirement Plan|retirement plan]] costs its [[Plan Sponsor|sponsor]] more than expected, or needs the money at a bad time. It is largest in a [[Defined Benefit Plan|defined benefit plan]], where the benefit is fixed and the contribution is whatever is left to pay.

| Risk | How it reaches the sponsor |
| --- | --- |
| Investment | Assets earn less than assumed |
| Interest rate | Rates fall, and the liability grows faster than the assets |
| [[Longevity Risk\|Longevity]] | Pensioners live longer than assumed |
| Inflation | Indexed or final-pay benefits rise |
| Contribution | Required payments jump, or members' contributions stop |
| Regulatory | Funding rules, premiums or tax rules change |

Most employers have no special skill in these risks, and they have nothing to do with the main business. The larger the plan is beside the business, the more they matter.

## Plan terms that raise the risk

Some terms raise the average cost. Others make it harder to predict, and many do both.

| Plan term | Effect on the sponsor | A lower-risk version |
| --- | --- | --- |
| Final three-year average pay | Late pay rises lift the benefit for all past service | Career average pay |
| Bonuses counted as pay | Benefits swing with bonuses | Base pay only |
| Unreduced early retirement | Costly, and depends on how many use it | Actuarially equivalent reductions |
| Full indexing to inflation | Costly and hard to predict | A cap, or partial indexing |
| Long guarantee period | Costly, and lengthens the liability | A plain life annuity, with other forms at equivalent value |

## Options given to members

An [[Embedded Option|embedded option]] is a choice or guarantee inside the plan whose value moves against the sponsor. There are two kinds:

1. **Options members choose.** Examples are subsidized [[Early Retirement|early retirement]], [[Postponed Retirement|postponed retirement]], an [[Optional Form of Payment|optional form of payment]] and a [[Commuted Value|commuted value]]. Members use them when they gain. People in poor health take the lump sum, and healthy people keep the pension.
2. **Options set off by markets.** Examples are a cost-of-living increase paid only in good years, or a minimum interest credit. No one has to choose anything.

A single best estimate can value the second kind at nothing, because the payoff is one-sided.

> [!example]- What does this gain-sharing increase cost, and what does a single estimate miss? {Example}
> A plan raises pensions by inflation, $2\%$, in any year the fund earns more than $3\%$. The fund is equally likely to earn $10\%$ or $-4\%$. The pensioners' liability is $\$100$ million, and the plan is $70\%$ funded.
>
> > [!answer]-
> > - The expected return is $0.5(10\%) + 0.5(-4\%) = 3\%$, which does not exceed the hurdle.
> > - A valuation at the single rate of $3\%$ shows no increase and no cost.
> > - The increase is really paid half the time, so the expected increase is $0.5 \times 2\% = 1\%$ of the liability, or $\$1$ million a year.
> > - The plan pays it from gains it needs to close its own deficit.
> > - A higher hurdle, or a test on the funded status, would lower the cost.

## Who bears the risk in each design

| Design | Investment risk | Longevity risk |
| --- | --- | --- |
| Final average pay | Sponsor | Sponsor, unless the member takes a lump sum |
| Cash balance | Shared if the credit follows the assets, but the sponsor protects the principal | Mostly the member, since most take a lump sum |
| Variable annuity | Member | Sponsor |
| Collective defined contribution | Members, whose benefits can be cut | Members as a group |
| [[Defined Contribution Plan\|Defined contribution]] | Member | Member |

Moving risk away from the sponsor moves it to the members or to an insurer. A [[Hybrid Plan|hybrid plan]] splits it.

## Reducing the risk

A sponsor has three levers. It can change the design, change the investments or pay someone to take the risk.

- **Design.** Close or freeze the plan, change the terms above for future service, or move to a hybrid.
- **Investments.** Match the liabilities more closely, and take less risk as the funded status improves. [[Investment Strategy|Investment strategy]] sets out the choices.
- **Transfer.** Offer lump sums, or make a [[Pension Risk Transfer|pension risk transfer]] through an annuity buy-out, a buy-in or a longevity swap.

| Transfer | Risk removed | What stays or goes wrong |
| --- | --- | --- |
| Lump sum window | All risk for those who accept | Voluntary, may trigger a settlement charge, and members take on the risk |
| Buy-out | All risk for those covered | A premium above the accounting liability, and a likely settlement charge |
| Buy-in | Investment, interest rate and longevity | The sponsor keeps the liability and the administration |
| Longevity swap | Longevity | Investment and interest rate risk stay |

The usual barriers are the insurer's price, the settlement charge, an underfunded plan and limited insurer capacity. The price includes margins for credit risk, expenses and profit.

> [!example]- How does a deficit change with rates before and after a retiree buy-in? {Example}
> A plan has liabilities of $\$190$ million, of which $\$100$ million is for retirees with a duration of 9 and $\$90$ million is for others with a duration of 18. Its bonds have a dollar duration of $\$800$ million. Rates fall by $0.5\%$. A buy-in would cover all the retirees, paid for with $\$100$ million of the plan's assets, including bonds with a dollar duration of $\$300$ million.
>
> > [!answer]-
> > - The liability's dollar duration is $100(9) + 90(18) = 2{,}520$, so the liability rises by $2{,}520 \times 0.5\% = \$12.6$ million.
> > - Before the buy-in the bonds gain $800 \times 0.5\% = \$4.0$ million, so the deficit grows by $\$8.6$ million.
> > - After it, the contract gains the same as the retirees' liability, $900 \times 0.5\% = \$4.5$ million.
> > - The remaining bonds gain $500 \times 0.5\% = \$2.5$ million, so the deficit grows by $12.6 - 7.0 = \$5.6$ million.
> > - The buy-in also removes the retirees' longevity risk, which bonds cannot.

## When plans are combined

Merging two plans changes the sponsor's risk as well as its costs. Taking the richer formula, dropping member contributions or using the riskier asset mix raises it. The better-funded plan's surplus covers the other plan's deficit, so its members lose some security. A [[Plan Merger and Spin-Off|plan merger]] should be tested on all of these.

> [!trap] Thinking a freeze ends the risk
> A freeze stops new accruals. The benefits already earned remain, with their investment, interest rate and longevity risk, until they are paid or settled. A new defined contribution plan moves only the risk on future benefits to the members.
