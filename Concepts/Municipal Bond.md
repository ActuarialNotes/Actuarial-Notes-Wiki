---
aliases:
  - Provincial Bond
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-b
  content_hash: sha256:9b29ee3e0cb79fbc021de5814bdfd99bb5f38049874fa7dd2833149302b81a45
  sources:
    - "Bank of Canada Staff Analytical Note 2018-30, introduction and the section on Alberta, sha256:b6830562f0f297b4b2d5c6f9dbc9ad8c08ad222f8bbc20b5465cdce3164b988b — https://www.bankofcanada.ca/2018/09/staff-analytical-note-2018-30/"
    - "Municipal Act, 2001 (Ontario), s. 408(2.1), (3), (4), (7), (8) and s. 409, sha256:bc57899f75b772b2c20be4bd4369b93cc85b3dec17219f875bdc40bff155d3a9 — https://www.ontario.ca/laws/docs/01m25_e.doc"
    - "Union of BC Municipalities, Fact Sheet 13, sections on borrowing and the Debt Reserve Fund, sha256:730ead85dedf13cd3ea1de1ac0f404b4541c36e825730b9152cd446e92a15899 — https://www.ubcm.ca/sites/default/files/2026-03/13%20MFA%20-%202024%20update.pdf"
    - "Province of British Columbia, Local government long-term capital borrowing, joint and several liability, sha256:e7f2d659c3e06cf9a01460460c57fbce825d80f18afba4bccf753eeabf42cff7 — https://www2.gov.bc.ca/gov/content/governments/local-governments/finance/borrowing-liabilities/local-government-long-term-capital-borrowing"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Municipal Bond.md
---
A **Municipal Bond** is a debt security issued by a city, a regional government or an agency that borrows for them. In Canada it is studied with the **provincial bond**, issued by a province, because both are repaid from taxes and other public revenue without a federal guarantee. The yield is that of a [[Government Bond|Government of Canada bond]] of the same term plus a spread for [[Credit Risk|credit]] and [[Liquidity Risk|liquidity risk]].

## Provincial bonds

Provinces borrow to fund deficits, public works and maturing debt. Their bonds are among the safest and most liquid in Canadian dollars after Government of Canada and federally guaranteed bonds, and at the second quarter of 2018 they were 24% of Canadian-dollar bonds outstanding, more than the federal government's. The federal government sells its bonds at scheduled auctions. Provinces sell through a syndicate of dealers, without a schedule announced ahead.

The spread reflects the province's debt, its deficits, the revenue it depends on and the size of the issue. After oil prices fell in 2014 and 2015, Alberta borrowed heavily and was downgraded, and its spread widened. Trading in its bonds increased at the same time, because the issues were larger.

## Municipal bonds

Municipalities are created by provincial law, which limits what they may borrow. Two provinces show how the limits protect the holder:

| | Ontario | British Columbia |
| --- | --- | --- |
| Who borrows | The municipality, by issuing debentures | The Municipal Finance Authority, for every local government except Vancouver, which may issue its own |
| Purpose of long-term debt | Capital works, for no longer than the life of the work or 40 years | Capital projects |
| Extra protection | All debentures rank equally, whenever issued | Joint and several liability of a region's members, a reserve fund holding 1% of each borrowing, and a power to tax property across the province to refill it |

Many municipal debentures are repaid in instalments, or through a **sinking fund**, into which the municipality pays each year so that the principal is there at maturity. Issues are smaller than a province's and trade less often, so part of their spread is for liquidity.

## The role of rating agencies

A [[Rating Agency|rating agency]] gives an opinion on the issuer's ability to pay, from its economy, budget, debt and the support it could expect from a higher government. The rating affects the price in three ways:

- It summarizes credit quality for investors who can't study every issuer.
- Investment policies and capital rules refer to ratings, so a downgrade can force some holders to sell.
- Issuers with the same rating are priced against each other, so a change moves the spread.

The market often moves first. A spread can widen before the downgrade that explains it.

> [!example]- A province's 10-year spread widens from 60 to 85 basis points after a downgrade. What does the holder of its 4% bond lose? {Example}
> The bond pays semi-annual coupons, and the Government of Canada yield stays at 3.40%.
>
> > [!answer]-
> > - The yield rises from $3.40\% + 0.60\% = 4.00\%$, so the bond was at par, to $4.25\%$.
> > - The new price is the present value at $2.125\%$ a half-year of 20 coupons of $2$ and the $100$ principal, which is $97.98$.
> > - The loss is $2.0\%$ of the bond's value, though no payment has been missed.

> [!trap] Using U.S. features for a Canadian bond
> U.S. municipal bonds are often exempt from federal income tax, so they can yield less than Treasuries. That exemption belongs to U.S. tax law. In Canada, provincial and municipal bonds yield more than Government of Canada bonds.
