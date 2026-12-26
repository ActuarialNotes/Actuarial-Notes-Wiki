---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:935de5dfc8c8b6a79cbc58b21df27f7ece331002a74898b4116dac8d8a74ab50
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 45 and B101 to B118 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Variable Fee Approach.md
---

The **Variable Fee Approach** (VFA) is the [[IFRS 17]] measurement model for insurance contracts with direct participation features, which are contracts that pay the policyholder a substantial share of the return on specified assets. IFRS 17 treats the insurer's own share of those assets as a fee for managing them. The fee the insurer earns is

> $$\text{Variable fee} = \text{Entity's share of fair value} - \text{Other fulfilment cash flows}$$

- The entity's share of fair value is the insurer's part of the fair value of the underlying items.
- The other fulfilment cash flows are the [[Fulfilment Cash Flows|fulfilment cash flows]] that do not vary with the return on the underlying items, such as the cost of a guarantee.

The insurer's obligation to the policyholder is the fair value of the underlying items less the variable fee.

## Which contracts qualify

A contract uses the VFA only if all three of these hold at inception (paragraph B101):

1. The contractual terms specify that the policyholder participates in a share of a clearly identified pool of underlying items.
2. The insurer expects to pay the policyholder a substantial share of the fair value returns on the underlying items.
3. The insurer expects a substantial proportion of any change in the amounts paid to the policyholder to vary with the change in fair value of the underlying items.

The test is made contract by contract at inception and is not repeated unless the contract is modified. Segregated fund and other [[Equity-Linked Insurance|equity-linked]] contracts are the usual candidates. A [[Universal Life Insurance|universal life]] policy with credited rates set at the insurer's discretion may fail the first condition. Reinsurance contracts, issued or held, cannot use the VFA (B109), even when the contracts they reinsure do.

## The contractual service margin

The difference from the [[General Measurement Model|general measurement model]] (GMM) is in the [[Contractual Service Margin|contractual service margin]] (CSM) after initial recognition. On initial recognition the two are the same.

| | GMM | VFA |
| :--- | :--- | :--- |
| Interest on the CSM | Accreted at the rate locked in at initial recognition | None separately, since the CSM is adjusted at current rates |
| Change in the insurer's share of the underlying items | Not in the CSM | Adjusts the CSM |
| Effect of financial risk on other cash flows, such as guarantees | Insurance finance income or expenses | Adjusts the CSM |
| Changes in non-financial estimates of future service | Adjust the CSM | Adjust the CSM |

Ignoring new contracts and currency, the closing CSM under the VFA is

> $$\text{CSM}_1 = (\text{CSM}_0 + \Delta S - \Delta F)\left(1 - \frac{u_1}{u_1 + u_{2+}}\right)$$

- $\Delta S$ is the change in the insurer's share of the fair value of the underlying items.
- $\Delta F$ is the increase in the other fulfilment cash flows that relate to future service.
- $u_1$ and $u_{2+}$ are the [[Coverage Units|coverage units]] of the current period and of the later ones.

> [!example]- What is the closing CSM of this segregated fund group under the VFA, and what would it be under the GMM? {Example}
> The CSM opens the year at $\$50.0$ million. A good year in the market raises the insurer's share of the fair value of the funds by $\$6.0$ million. Lower interest rates raise the cost of the maturity guarantees by $\$2.0$ million. The rate locked in at initial recognition is $3\%$. One fifth of the coverage units belong to this year. There are no other changes.
>
> > [!answer]-
> > - Under the VFA, the CSM before release is $50.0 + 6.0 - 2.0 = \$54.0$ million.
> > - The release to [[Insurance Revenue|insurance revenue]] is $54.0/5 = \$10.8$ million, and the closing CSM is $\$43.2$ million.
> > - Under the GMM, the CSM accretes interest of $50.0(0.03) = \$1.5$ million. The market effects go to insurance finance income or expenses.
> > - The GMM release is $51.5/5 = \$10.3$ million, and the closing CSM is $\$41.2$ million.
> > - The VFA spreads the net market gain over the remaining service, and the GMM reports it in the year.

If the adjustments would take the CSM below zero, the CSM stops at zero and the excess is a loss in the period, as for any [[Onerous Contract|onerous group]].

## Risk mitigation option

An insurer that [[Hedging|hedges]] a guarantee with derivatives has a mismatch under the VFA: the derivative's gain goes to profit or loss at once, and the change in the guarantee goes to the CSM. Paragraph B115 lets the insurer leave some or all of the change in financial risk out of the CSM, so that both effects appear in the same period. The insurer must already have a documented risk-management objective and strategy, there must be an economic offset between the contracts and the hedge, and credit risk must not dominate that offset (B116).

> [!trap] Using the VFA for the reinsurance of VFA contracts
> A reinsurance contract held on segregated fund guarantees is measured under the general model, so the reinsurance and the contracts it covers can move differently when markets move.
