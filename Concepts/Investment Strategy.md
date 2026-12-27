---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:0f7308f282cf530923c8182d73b316e2158e24db4c7b90e3adbc5f9697531650
  sources:
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 42, 46, 53-54, 57-66 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-corporate-pension-risk-management.pdf (sha256 a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7)"
    - "Pension Risk Transfer (SOA, June 2021), pp. 5-17 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 16.1 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85)"
    - "Andonov, Jansen & Rauh, When Cash Flows Turn Negative: Liquidity-Driven Selling by Pension Funds (October 2026), abstract and pp. 2-5 — https://www.aeaweb.org/conference/2027/program/paper/i7hFKGaG (sha256 79c221666453b353dbd93d77ad195535fe6a079077459bd284b8aeb2f0304d93)"
    - "Actuarial Standards Board, ASOP No. 27 (December 2023, Doc. No. 211), section 3.10 (early retirement subsidy) and the investment return section (cash flow timing, benefit volatility) — https://www.actuarialstandardsboard.org/asops/adopted-asop-no-27-selection-of-assumptions-for-measuring-pension-obligations/ (sha256 4661ca09bd1421e6ce8d4cc16f59dec92640d1cd3c5f47dd163487d322ebbaa0)"
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 33-37 (when investment policy changes) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 9-11 (projections and stress tests) — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 3, sections 3.1.2-3.1.4, sha256:4f678048d67f50eb46a8772182e23b6319c072a583fc15da55667f904d9e34f8 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-3-credit-risk-balance-sheet-items"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 5, sections 5.1 and 5.2.1, sha256:cd285f2447a0334247b364bb2b17ef305fb4967535017ef63369f5988b7d691e — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-5-market-risk"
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

## A life insurer's strategy

A life insurer chooses the assets behind a product when it prices the product. Assets with a higher expected return allow a lower premium, but they also need more capital. A useful comparison is the extra return after the cost of that capital:

> $$\text{Net gain} = \text{Extra return} - \text{Cost of capital rate} \times \text{Extra capital}$$

In Canada the capital comes from OSFI's [[LICAT]] guideline. Its 2025 factors include:

| Asset | Required capital, % of value |
| :--- | ---: |
| Government of Canada and provincial bonds | 0 |
| Bond rated A, effective maturity 10 years or more | 3.00 |
| Bond rated BBB, effective maturity 10 years or more | 4.75 |
| Listed common equity in a developed market | 35 |

The bond factors are for [[Credit Risk|credit risk]] ([chapter 3](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-3-credit-risk-balance-sheet-items)) and the equity factor is for [[Market Risk|market risk]] ([chapter 5](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-5-market-risk)). Interest rate risk is measured apart from them. The guideline discounts the cash flows of assets and liabilities under four stress scenarios, and the requirement comes from the one with the worst effect. Assets that are much shorter or longer than the liabilities therefore need more capital.

The product matters too. On participating and adjustable products the insurer can pass part of a loss to policyholders, so the requirement can be lower. On a product with guaranteed premiums and benefits, the shareholders bear it all.

> [!example]- Does the higher yield pay for its capital? {Example}
> An insurer backs $\$100$ million of guaranteed liabilities with Government of Canada bonds that yield 3.5%. The alternative is 90% in BBB bonds with a 12-year effective maturity, yielding 5.0% after expected defaults, and 10% in Canadian listed equities expected to return 7.0%. Both have the same duration as the liabilities. Capital costs 9% a year, and diversification is ignored.
>
> > [!answer]-
> > - The alternative is expected to earn $0.90(5.0\%) + 0.10(7.0\%) = 5.2\%$, which is $\$1.70$ million a year more.
> > - It needs $90(0.0475) + 10(0.35) = 4.275 + 3.500 = \$7.775$ million of capital, at a cost of $0.09 \times 7.775 = \$0.70$ million.
> > - The net gain is $\$1.00$ million a year.
> > - The equities are a tenth of the assets and need 45% of the capital.
> > - The net gain is an expected figure. Equity returns could be well below 7.0% for many years.
