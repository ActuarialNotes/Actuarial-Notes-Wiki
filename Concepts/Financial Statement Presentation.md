---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fb316629e6bbaa029efb1f3003b8670ffcc3923f77be8e3b8cbae10e654ec87a
  sources:
    - "IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶78-90, Appendix A, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
    - "EY, Applying IFRS 17 (June 2021), s.15.1 (PDF p.293), sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b — https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf"
    - "Caramagno, Mamane & Neilson, An Introduction to IFRS 17 for P&C Actuaries (2021), appendix, sha256:d8104bec2eb382f390ee944aed28ac02da57dc24469628c4826379d0095e127d — https://www.casact.org/sites/default/files/2021-09/6I_IFRS_Study_Note.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Financial Statement Presentation.md
---

**Financial Statement Presentation** is the choice of which amounts an insurer shows on the face of its [[Financial Statements|financial statements]], under which headings, and which amounts are shown net. Under [[IFRS 17]] it separates insurance contracts issued from [[Reinsurance Contracts Held|reinsurance contracts held]], and insurance results from financing results.

The statement of profit or loss adds up as

> $$\text{Profit before tax} = \text{ISR} + \text{Net financial result} + \text{Other income and expenses}$$

- $\text{ISR}$ is the [[Insurance Service Result|insurance service result]], revenue less expenses for insurance service, including reinsurance held.
- $\text{Net financial result}$ is investment income together with [[Insurance Finance Income or Expenses|insurance finance income or expenses]].

## Statement of financial position

IFRS 17 (paragraph 78) requires four separate amounts, each a total of portfolios:

1. Insurance contracts issued that are assets.
2. Insurance contracts issued that are liabilities.
3. Reinsurance contracts held that are assets.
4. Reinsurance contracts held that are liabilities.

A **portfolio** is a set of contracts with similar risks that are managed together. Everything that arises from its contracts goes into one net amount: the [[Liability for Remaining Coverage|liability for remaining coverage]], the [[Liability for Incurred Claims|liability for incurred claims]], premiums receivable and [[Insurance Acquisition Cash Flows|insurance acquisition cash flows]]. Portfolios in an asset position aren't offset against those in a liability position, and reinsurance isn't offset against the contracts it covers.

> [!example]- What does this insurer show for insurance and reinsurance contracts in its statement of financial position? {Example}
> The insurer has these balances in $\$$ millions, with assets negative:
>
> | Portfolio | Remaining coverage | Incurred claims |
> | :--- | ---: | ---: |
> | Motor | 140 | 300 |
> | Travel | −25 | 10 |
>
> The motor figure for remaining coverage is after $\$60$ million of premiums receivable. The insurer also holds a quota share that is an asset of $\$90$ million and a catastrophe treaty, in a different portfolio, that is a liability of $\$5$ million.
>
> > [!answer]-
> > - Motor is $140 + 300 = \$440$ million, a liability. The premiums receivable are inside it and aren't a separate asset.
> > - Travel is $-25 + 10 = -\$15$ million, an asset.
> > - The assets are insurance contracts of $\$15$ million and reinsurance contracts of $\$90$ million.
> > - The liabilities are insurance contracts of $\$440$ million and reinsurance contracts of $\$5$ million.

## Statement of profit or loss

The lines run in this order:

| Line | What goes in it |
| :--- | :--- |
| Insurance revenue | Payment for the service given in the period, without investment components |
| Insurance service expenses | Incurred claims, amortised acquisition costs, other service expenses and any loss on an onerous group of contracts |
| Net income or expenses from reinsurance held | Premiums paid to reinsurers less amounts recovered |
| **Insurance service result** | The total of the lines above |
| Investment income | Income on the insurer's assets |
| Insurance finance income or expenses | The effect of the time value of money and financial risk on the insurance contracts, shown apart from the same effect on reinsurance held |
| **Net financial result** | The total of the two lines above |

Written premium isn't revenue. An investment component, an amount the insurer repays whether or not there is a claim, is left out of both revenue and expenses.

## Reinsurance held

Income or expenses from reinsurance held can be one net line, or two lines for the premiums paid and the amounts recovered (paragraph 86). With two lines:

- Premiums paid to reinsurers aren't deducted from insurance revenue.
- A ceding commission that depends on claims is part of the amounts recovered.
- A ceding commission that doesn't depend on claims reduces the premiums paid.

> [!example]- What are this insurer's insurance service result and profit before tax? {Example}
> For the year, in $\$$ millions:
>
> | Item | Amount |
> | :--- | ---: |
> | Insurance revenue | 850 |
> | Insurance service expenses | 700 |
> | Reinsurance premiums for the year's coverage | 120 |
> | Ceding commission, not dependent on claims | 20 |
> | Claims recovered from reinsurers | 75 |
> | Investment income | 60 |
> | Insurance finance expenses, contracts issued | 35 |
> | Finance income, reinsurance held | 5 |
>
> > [!answer]-
> > - The allocation of reinsurance premiums is $120 - 20 = 100$, so the net expense from reinsurance held is $100 - 75 = 25$.
> > - The insurance service result is $850 - 700 - 25 = \$125$ million.
> > - The net financial result is $60 - 35 + 5 = \$30$ million.
> > - Profit before tax is $125 + 30 = \$155$ million.

## Finance income or expenses in OCI

For each portfolio the insurer chooses whether all insurance finance income or expenses go to profit or loss, or whether part goes to [[Other Comprehensive Income Option|other comprehensive income (OCI)]]. If it splits them, profit or loss takes a systematic allocation over the life of the contracts, and the rest goes to OCI. For example, if the total finance expense for the year is $\$50$ million and the systematic amount is $\$35$ million, OCI shows an expense of $\$15$ million. Total comprehensive income is the same either way.

## Changes from earlier presentation

IFRS 4 had no measurement rules of its own and left them to local accounting practice. Some insurers showed premiums receivable, claims payable and deferred acquisition costs as separate items. IFRS 17 shortens the statements to the lines above and moves the detail to the [[Notes to Financial Statements|notes]], where reconciliations show how each net balance changed over the year.

> [!trap] Netting reinsurance against the gross liability
> A ceded reserve is an asset of its own under IFRS 17. Deducting it from the liability for the underlying contracts, as U.S. statutory accounting does, understates both sides of the statement of financial position.
