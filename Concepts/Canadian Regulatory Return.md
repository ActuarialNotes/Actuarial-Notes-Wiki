---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:95e91f6e015cd8368d60661a79c0388e40ea576c0e882fe3297bb06ed00b9ca3
  sources:
    - "OSFI, Life Insurance Return (2026), filing instructions and the detailed instructions for the pages named — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/life-insurance-return-2026"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Canadian Regulatory Return.md
---

The **Canadian Regulatory Return** is the standardized set of financial statements and schedules that a life insurer in Canada files with its regulators, on forms common to every insurer. The federal version is the Life Insurance Return of the Office of the Superintendent of Financial Institutions ([[OSFI]]). It is filed in every province where the insurer is licensed as well as with OSFI. The property and casualty return is the [[Canadian Annual Return]].

| Part | Contents | Filed |
| :--- | :--- | :--- |
| LF1 | Core [[Financial Statements\|financial statements]] | Quarterly |
| LF2 | Supervisory schedules, such as income by line of business and discount rates | Quarterly |
| LF3 | Supervisory schedules, such as the run-off of the contractual service margin and reinsurance by reinsurer | Annually |
| LF4 | Supplementary information | Quarterly |

A quarterly filing is due 45 days after the quarter ends, and the annual filing 60 days after the year ends. The capital return for [[LICAT]] is separate, with the same deadlines. The [[Appointed Actuary's Report]] and the auditor's report accompany the annual return.

## The statement of profit or loss

The return follows the [[IFRS 17]] presentation. Its main subtotal is the [[Insurance Service Result|insurance service result]]:

> $$ISR = \text{Revenue} - \text{Service expenses} + \text{Net reinsurance}$$

- Revenue is [[Insurance Revenue|insurance revenue]], reported on separate lines for the premium allocation approach, the general model and the variable fee approach.
- Service expenses are [[Insurance Service Expenses|insurance service expenses]].
- Net reinsurance is amounts recovered from reinsurers less the premiums allocated to them. It is normally negative.

The investment return less the finance expense on the contracts is reported below it, as the net investment result.

> [!example]- What do these lines from a return say about the insurer's year? {Example}
> In thousands, for the year:
>
> | Line | Amount |
> | :--- | ---: |
> | Insurance revenue, premium allocation approach | 310,000 |
> | Insurance revenue, general model | 540,000 |
> | Insurance revenue, variable fee approach | 150,000 |
> | Insurance service expenses | 845,000 |
> | Net expense from reinsurance contracts held | (35,000) |
> | Net investment return | 420,000 |
> | Net finance expense, insurance and reinsurance contracts | (365,000) |
>
> > [!answer]-
> > - Total insurance revenue is $310{,}000 + 540{,}000 + 150{,}000 = 1{,}000{,}000$.
> > - The insurance service result is $1{,}000{,}000 - 845{,}000 - 35{,}000 = 120{,}000$, or $12\%$ of revenue.
> > - The net investment result is $420{,}000 - 365{,}000 = 55{,}000$.
> > - About $69\%$ of the $175{,}000$ total came from insurance service and $31\%$ from investments.
> > - Income by line of business is the next schedule to read, since a good total can hide a line that loses money.

## The liability roll-forwards

Two schedules explain how the insurance contract liabilities moved over the period, as IFRS 17's disclosures require:

1. By measurement component, for contracts outside the premium allocation approach: the present value of future cash flows, the [[Risk Adjustment for Non-Financial Risk|risk adjustment]] and the [[Contractual Service Margin|contractual service margin]].
2. By coverage, for all contracts: the [[Liability for Remaining Coverage|liability for remaining coverage]], its [[Loss Component|loss component]], and the [[Liability for Incurred Claims|liability for incurred claims]].

The same pair is filed for [[Reinsurance Contracts Held|reinsurance contracts held]]. The first shows whether new business is adding more margin than the year released. The second shows new losses on onerous groups and changes in the estimate of past claims.

## Uses

- Regulators monitor solvency and compare insurers on one basis.
- The insurer's actuaries and accountants must reconcile the return with the valuation and with the published statements, which makes it a check on the valuation data.
- Rating agencies and analysts can follow an insurer over time or against its peers.

> [!trap] Reading premium growth from insurance revenue
> Insurance revenue leaves out [[Investment Component|investment components]] and is earned as service is given, so it can fall in a year when sales and premiums rise.
