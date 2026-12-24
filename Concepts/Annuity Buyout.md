---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:959fff45c653603aa752b4555700b4d1b8502e30ba66baeb08bd0f1bf86973e1
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, section 43.1, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc"
    - "IAS 19 Employee Benefits as adopted by Commission Regulation (EU) 2023/1803, paragraphs 109-112, sha256:b94625bf87e6f5408134c4ff5d39cfa91df14efb8297b52e607944d60025051c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
    - "SOA, Pension Risk Transfer (June 2021), sha256:e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Annuity Buyout.md
---

An **Annuity Buyout** (buy-out) is a group annuity contract under which an insurer takes over a pension plan's obligation and pays the members directly. Each member receives a certificate from the insurer. The liability and the premium both leave the plan. The gain or loss that the sponsor reports is

> $$\text{Settlement Gain} = L_R - P$$

- $L_R$ is the accounting liability of the pensions settled, measured on the settlement date.
- $P$ is the settlement price, which is the premium and any other payment the sponsor makes for the settlement.

> [!example]- What does this buy-out do to the plan's funded status and the sponsor's profit? {Example}
> A plan reports assets of $\$150$ million and a defined benefit obligation of $\$160$ million under IAS 19. It pays $\$63$ million for a buy-out of pensions carried at $\$60$ million.
>
> > [!answer]-
> > - The settlement gain is $60 - 63 = -\$3$ million, a loss reported in profit or loss.
> > - Assets fall to $\$87$ million and the obligation to $\$100$ million.
> > - The deficit grows from $\$10$ million to $\$13$ million, which is the $\$3$ million loss.
> > - The funded ratio falls from $150/160 = 93.8\%$ to $87/100 = 87.0\%$.

## Buy-out or buy-in

| | Buy-out | [[Annuity Buy-In\|Buy-in]] |
| :--- | :--- | :--- |
| Who the insurer pays | The members | The plan |
| Members after the purchase | Leave the plan | Stay in the plan |
| Risk left with the plan | None on these pensions, once the plan is discharged | The insurer's default and administration |
| Accounting | A settlement | A plan asset that matches the liability |
| Effect on the members who stay | A premium above the liability weakens their funding | The contract stays in the fund for all members |
| Later costs | Fewer members to administer | The plan still runs the payroll |

A sponsor that wants a smaller plan prefers a buy-out. One that wants the hedge without a contribution or a settlement loss prefers a buy-in and may convert it later.

## Settlement in the accounts

Under IAS 19 a **settlement** eliminates all further legal or constructive obligation for the benefits concerned. A buy-out that also discharges the plan and the sponsor meets this test, and the gain or loss is recognized when it happens. If the sponsor would still have to pay should the insurer fail, there is no settlement.

A buy-in isn't a settlement either. A premium above the obligation still reduces the reported surplus, but as part of the return on plan assets, a remeasurement in other comprehensive income.

## Discharge of the administrator

A buy-out ends the plan's responsibility only if pension law says so. Without a **statutory discharge**, a member could claim the pension from the plan if the insurer failed.

Ontario's *Pension Benefits Act* discharges the administrator of a single employer plan for each member covered once an actuary's certificate is filed. The certificate states that the purchase met the [[Annuity Purchase#What Ontario law requires|conditions on the benefit, the insurer, the contract and the funding]]. After the discharge the person is no longer a former or retired member of the plan. One right remains. If the plan is later wound up with a surplus, the person may share in it as if the plan had been wound up on the purchase date.

The member then relies on the insurer, supervised for solvency, and on [[Assuris]] if the insurer fails. The pension fund and the sponsor no longer stand behind the pension.

> [!trap] Assuming a buy-out always settles the obligation
> The pensions must be bought in the same amount and form, and the law must release the plan. Where either is missing, the plan may have paid the premium and still owe the pension.
