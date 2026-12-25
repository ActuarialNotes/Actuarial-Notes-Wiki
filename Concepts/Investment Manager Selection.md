---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa9e5a468ee8e44ef18af41f02f436eb7e96dbc8dfa48a4134f168ab0bed1800
  sources:
    - "Research Foundation of the ICFA, Controlling Misfit Risk in Multiple-Manager Investment Programs (1998), chapters 1 and 2, sha256:3acba999f8bef222c3aa2c6993b88d06d155724c38262cf6ac5e2bc5bdc7eee4 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf"
    - "ILPA Principles 3.0 (2019), clawback, key person, preferred return and valuation sections, sha256:3e31f97edcaca5b0a9ed1204cc80068266111ddef49b91b475fd3c105fa4b76f — https://ilpa.org/wp-content/uploads/2019/06/ILPA-Principles-3.0_2019.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Manager Selection.md
---

**Investment Manager Selection** is the process an institution uses to find, choose, hire and oversee the firms that invest its money. It follows the [[Investment Policy Statement|investment policy statement]], which says what each manager is needed for.

The usual steps are:

1. **Define the mandate.** Set the asset class, style, benchmark, active risk and size.
2. **Search.** Screen a database or issue a request for proposal, and record why managers are left out.
3. **Study the short list.** Test the record, and meet the people who made it.
4. **Choose and agree terms.** Settle fees, guidelines and reporting in a contract.
5. **Oversee.** Review the manager against the mandate, and keep, warn or replace it.

## What to examine

| Area | Questions |
| :--- | :--- |
| Philosophy | Which mispricing does the manager rely on, and why should it last? |
| Process | Are decisions made the same way each time? |
| People | Did the present team earn the record, and are they likely to stay? |
| Portfolio | Do the holdings match the stated style? |
| Performance | Is the active return large for its risk and for the length of the record? |
| Operations | Are trading, custody, valuation and compliance separate and sound? |

A record is weak evidence on its own. With an information ratio $IR$ over $n$ years, the $t$-statistic of the active return is about

> $$t = IR\sqrt{n}$$

> [!example]- How long a record shows that a manager's return isn't luck? {Example}
> - A good manager has an information ratio of 0.40.
> - Setting $0.40\sqrt{n} = 2$ gives $n = 25$ years.
> - Most records are much shorter, so the process and the people have to carry much of the decision.

## Allocating among managers

An investor with several active managers wants the most active return for each unit of total active risk. If their active returns are uncorrelated, the best weights are in proportion to

> $$w_j \propto \frac{\alpha_j}{\sigma_j^2}$$

- $\alpha_j$ is manager $j$'s expected active return.
- $\sigma_j$ is its active risk.

The information ratio of the best combination is

> $$IR_P = \sqrt{\sum_j IR_j^2}$$

> [!example]- How should a plan divide its money among these three managers? {Example}
> | Manager | $\alpha$ | $\sigma$ | $IR$ | $\alpha/\sigma^2$ | Weight |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | Enhanced index | 1% | 2% | 0.50 | 25.0 | 69.4% |
> | Active 1 | 2% | 5% | 0.40 | 8.0 | 22.2% |
> | Active 2 | 3% | 10% | 0.30 | 3.0 | 8.3% |
>
> > [!answer]-
> > - The expected active return is $0.694(1\%) + 0.222(2\%) + 0.083(3\%) = 1.39\%$.
> > - The active risk is 1.96%, so the information ratio is $1.39/1.96 = 0.71$.
> > - The formula agrees: $\sqrt{0.50^2 + 0.40^2 + 0.30^2} = 0.71$.
> > - An investor that wants less active risk moves money into an index fund and keeps these three in the same proportions.

A manager's active risk against the investor's target has two parts. **True active risk** is measured against the manager's own benchmark. **Misfit risk** is the difference between that benchmark and the target. If the two are uncorrelated,

> $$\sigma_{\text{total}}^2 = \sigma_{\text{true}}^2 + \sigma_{\text{misfit}}^2$$

Skill should be judged on the true part. The misfit part belongs to whoever chose the manager's style.

## Contract and fees

The contract sets the guidelines, the benchmark, the fee, the reports due and how either side can end it. A fee based on assets is simple and rewards growth in assets. A performance fee ties pay to results, but the manager shares the gains without sharing the losses, so it may take more risk.

> [!example]- What does a performance fee leave the client? {Example}
> - The fee is 0.30% of assets plus 20% of the active return above 0.30%.
> - The manager beats the benchmark by 2.50% before fees.
> - The fee is $0.30\% + 0.20(2.50\% - 0.30\%) = 0.74\%$, and the client keeps 1.76%.

## Oversight

Regular reviews compare the portfolio with the guidelines, the style and the benchmark. Reasons to look again at a manager include the loss of a key person, a change of owner, rapid growth in assets and a drift in style. A poor year alone is seldom enough. Changing managers costs money, and firing one after a bad run often means hiring another after a good one.

## Due diligence on alternative funds

A private fund can't be left quickly and values its own assets, so more is checked before money is committed, and more is written into the terms:

- **Operations.** An independent administrator, auditor and custodian should confirm that the assets exist and what they are worth.
- **Valuation.** The policy should say who sets prices for assets that don't trade.
- **Track record.** Past funds are examined deal by deal, including those still unsold and those the present team didn't make.
- **References.** Past investors and former staff are asked, not only those the manager names.

Negotiated terms change the investor's risk and return:

| Term | What it does |
| :--- | :--- |
| Hurdle rate | The manager shares profit only above a set return |
| High-water mark | A hedge fund earns no performance fee until past losses are made good |
| Clawback | A private fund's manager returns profit share it was overpaid on early deals |
| Key-person clause | New investment stops if named people leave |
| Concentration and leverage limits | Cap the size of one bet and the fund's borrowing |
| Loan covenants | Let a private lender act early when a borrower weakens, which raises its recovery |

> [!trap] Hiring on recent returns
> The managers with the best recent returns are often those whose style has just done well. Compare each with a benchmark of its own style, over a full market cycle.
