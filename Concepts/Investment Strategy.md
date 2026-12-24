---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:51508517c08290d2302f445a4379032ddec43e1df0c9b9a6e048b4b94df07665
  sources:
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 42, 46, 53-54, 57-66 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-corporate-pension-risk-management.pdf (sha256 a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7)"
    - "Pension Risk Transfer (SOA, June 2021), pp. 5-17 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 16.1 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85)"
    - "Andonov, Jansen & Rauh, When Cash Flows Turn Negative: Liquidity-Driven Selling by Pension Funds (October 2026), abstract and pp. 2-5 — https://www.aeaweb.org/conference/2027/program/paper/i7hFKGaG (sha256 79c221666453b353dbd93d77ad195535fe6a079077459bd284b8aeb2f0304d93)"
    - "Actuarial Standards Board, ASOP No. 27 (December 2023, Doc. No. 211), section 3.10 (early retirement subsidy) and the investment return section (cash flow timing, benefit volatility) — https://www.actuarialstandardsboard.org/asops/adopted-asop-no-27-selection-of-assumptions-for-measuring-pension-obligations/ (sha256 4661ca09bd1421e6ce8d4cc16f59dec92640d1cd3c5f47dd163487d322ebbaa0)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 33-37 (when investment policy changes) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 9-11 (projections and stress tests) — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Strategy.md
---

An **Investment Strategy** is a plan for investing a pool of assets to meet a stated objective. It sets the [[Asset Allocation|asset mix]], how closely the assets follow the liabilities, how much is managed actively, and when the plan will change. The [[Investment Policy Statement|investment policy statement]] records it. Three questions help shape the strategy of a pension plan or an insurer:

| Factor | Question it answers |
| :--- | :--- |
| Cash flow requirements | When must assets be turned into cash? |
| Plan or product design | What do the liabilities move with? |
| Economic environment | What can each asset be expected to earn, and at what risk? |

## Cash flow requirements

The cash a plan has to raise from its assets in a year is

> $$\text{Net Cash Need} = \text{Benefits} + \text{Expenses} - \text{Contributions}$$

The need is negative while contributions exceed the payments. Most U.S. public pension funds now pay out more than they receive in contributions. A plan that holds few safe, liquid assets may have to sell equities to pay benefits, even after their prices have fallen.

> [!example]- Can this mature plan meet its payments without selling assets? {Example}
> A plan has assets of $\$300$ million. It expects to pay $\$17$ million in benefits and $\$1$ million in expenses this year, and to receive $\$8$ million in contributions. Interest and dividends are 2.5% of assets.
>
> > [!answer]-
> > - The net cash need is $17 + 1 - 8 = \$10$ million, or $3.3\%$ of assets.
> > - Interest and dividends supply $0.025 \times 300 = \$7.5$ million.
> > - The plan has to sell $\$2.5$ million of assets.

## Plan and product design

The strategy follows what the benefits depend on:

- Fixed payments to retirees resemble the payments on a bond, so bonds with the same cash flows match them.
- Benefits linked to final pay or prices grow with wages or [[Inflation|inflation]], which fixed-rate bonds don't follow.
- A [[Hybrid Plan|cash balance plan]] promises an account that grows with credited interest, which can reduce the plan's exposure to pay increases and interest rates.
- In a [[Defined Contribution Plan|defined contribution plan]] the members bear the investment risk, so the strategy becomes a choice of funds to offer them.

An insurer's actuaries also project the cash its liabilities need, and its bonds in particular are chosen to fit them.

## Matching assets and return-seeking assets

A strategy can hold two parts. The first is bonds whose [[Duration|duration]] matches the liabilities, which keeps the funded ratio of assets to liabilities stable. Pension practice calls this **liability-driven investing**. The second is equities and [[Alternative Investment|alternatives]], which are held for a higher expected return and lower contributions. [[Immunization]] and [[Cash Flow Matching|cash flow matching]] are ways to build the first part.

A closed or frozen plan often moves from the second part to the first as its funding improves. A schedule for doing so is a **glide path**. A surplus in a frozen plan is hard for the sponsor to use in full, so near full funding a loss matters more than a gain.

> [!example]- What does this glide path do after a good year? {Example}
> A frozen plan's policy sets its bond allocation from the funded ratio. The plan has liabilities of $\$200$ million. Its assets were $\$168$ million at the last review and are $\$182$ million now, and the liabilities haven't changed.
>
> | Funded ratio | Matching bonds | Return-seeking assets |
> | :--- | ---: | ---: |
> | Below 85% | 40% | 60% |
> | 85% to 95% | 60% | 40% |
> | Above 95% | 80% | 20% |
>
> > [!answer]-
> > - The funded ratio rises from $168/200 = 84\%$ to $182/200 = 91\%$.
> > - The plan crosses the 85% trigger, so matching bonds go from 40% to 60% of assets.
> > - A later fall in equities would hurt the plan less.

## Economic environment

When interest rates fall, the liabilities rise. If a recession also brings down equities, a plan invested mainly in them is hit on both sides at once. Projections that move assets and liabilities together show how far the funded ratio could change.

The case for changing the policy should rest on fundamental changes, and a passing market move isn't one.
