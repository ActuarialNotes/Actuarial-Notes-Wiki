---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:12cf07d0123c25f82a6dc5cb6cfb8b13f4c828abef6aa0e3d3d272e7d75f34a9
  sources:
    - "OSFI, Instruction Guide on Buy-in Annuity Products (effective 27 March 2023), sections 1 to 3, sha256:587e236a6170d34bb07f8e92919b32e23a7b26a218a249347acbc0abdc95e47f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/buy-annuity-products/instruction-guide-buy-annuity-products"
    - "IAS 19 Employee Benefits as adopted by Commission Regulation (EU) 2023/1803, paragraph 115, sha256:b94625bf87e6f5408134c4ff5d39cfa91df14efb8297b52e607944d60025051c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "SOA, Pension Risk Transfer (June 2021), sha256:e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Annuity Buy-In.md
---

An **Annuity Buy-In** is a group annuity contract that a pension plan holds as an asset. The plan pays the insurer a premium, and the insurer pays the plan amounts equal to the pensions covered by the contract. The members stay in the plan, and the plan keeps paying them. When the contract matches the covered pensions exactly, its value moves with their liability:

> $$S = (A - P + V) - (L_R + L_O) \approx (A - P) - L_O$$

- $S$ is the plan's surplus, negative if it has a deficit.
- $A$ is the plan's assets before the purchase and $P$ is the premium.
- $V$ is the value of the buy-in contract, which is close to $L_R$.
- $L_R$ is the liability of the covered pensions and $L_O$ is the liability of the others.

> [!example]- How do this purchase and a later fall in rates affect the deficit? {Example}
> A plan has assets of $\$150$ million and liabilities of $\$160$ million. It pays $\$63$ million for a buy-in covering pensions valued at $\$60$ million, and the contract is valued at the same $\$60$ million. Rates then fall. The covered pensions rise 8% in value, the other liabilities rise 14% and the other assets rise 9%.
>
> > [!answer]-
> > - The deficit is $\$10$ million before the purchase.
> > - After it, assets are $150 - 63 + 60 = \$147$ million and the deficit is $\$13$ million. The extra $\$3$ million is the premium above the liability.
> > - When rates fall, the contract and the covered pensions both rise by $\$4.8$ million and cancel.
> > - The other assets become $87 \times 1.09 = \$94.83$ million and the other liabilities $100 \times 1.14 = \$114$ million.
> > - The deficit is $\$19.17$ million, all of it from the part of the plan the contract doesn't cover.

## What the contract hedges

| Risk on the covered pensions | Who bears it |
| :--- | :--- |
| Investment and interest rates | The insurer |
| [[Longevity Risk\|Longevity]] | The insurer |
| The insurer's default | The plan, which still owes the pensions |
| Paying members correctly | The plan |
| Benefits left out of the contract, such as inflation increases | The plan |

A buy-in needs less cash from the sponsor at the start than a buy-out. The covered pensioners aren't taken out at more than 100% of their liability while the plan is in deficit, because the contract stays in the fund for all the members. The price is that the premium ties up assets the plan can no longer sell or reinvest.

## Compared with a bond portfolio

A buy-in resembles a bond that pays exactly the pensions for as long as the members live. A portfolio of bonds can match the expected payments, but it leaves the plan with longevity risk, credit losses and reinvestment risk. In exchange, the plan pays the insurer's margin and gives up liquidity. It also swaps many bond issuers for one insurer.

## Regulation and valuation

OSFI's 2023 guide for federally regulated plans treats a buy-in as an investment. The Superintendent's consent isn't needed, but the purchase must fit the plan's [[Investment Policy Statement|investment policy]] and the administrator's duty of prudence. Before buying, OSFI expects the administrator to consider the plan's risk tolerance, the membership data, the cost, the way the premium is paid, the insurer's strength and the contract's terms.

In the actuarial report the liability covered by the contract may be measured with annuity purchase rates, an actual quotation, or yields on fixed income assets that match the payments. The contract is generally valued at the same amount, with no smoothing. Both sides are included in the solvency ratio and shown separately.

IAS 19 has a similar rule for [[Pension Accounting|pension accounting]]. When a qualifying policy matches the amount and timing of some benefits exactly, its fair value is deemed to be the present value of those obligations.

## Conversion to a buy-out

A contract can give the plan the right to convert the buy-in to an [[Annuity Buyout|annuity buy-out]]. The insurer then issues a certificate to each member and starts paying them directly. Common moments to convert are a plan wind-up, a time when the plan is better funded, or a time when the sponsor is ready to report a [[Annuity Buyout#Settlement in the accounts|settlement]].

The premium has already been paid, so what remains is mostly the data check, the transfer of the payroll, any conversion charge and the legal requirements that apply to a buy-out at that date.

If a plan winds up in deficit and pensions must be reduced, the contract has more than the plan may pay. OSFI's guide says the insurer then calculates the value of the difference, and the contract should state how.

> [!trap] Taking the members out of the plan's data
> Members covered by a buy-in are still plan members. They are counted in the regulator's filings, receive the plan's statements and are owed the pension by the plan if the insurer fails.
