---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a4c51d65e5f133dda2b27ed202f06303c994796f78d8bdc7e7240bdf3e585aea
  sources:
    - "Swiss Re, The Essential Guide to Reinsurance (CP 341 reading), printed pp.24-30 — https://www.swissre.com/dam/jcr:d06472ab-2625-48cf-8b4e-7c7ac8aa63f0/The-essential-guide-to-reinsurance.pdf (sha256 e142d20405d58ba328254364815c89aadf120ab649f4f2b08643da1662a25fc9)"
    - "ACLI Life Insurers Fact Book 2025, chapter 6, printed pp.80-82 — https://www.acli.com/-/media/public/pdf/news-and-analysis/publications-and-research/2025fb/6_reinsurance_acli_fact_book_2025.pdf (sha256 de68f5b9131d7b3c9420c6d257dd442c64f628d1b1deef63121b1fad93e557b9)"
    - "SOA, CP 341 Curated Past Exam Questions and Solutions, September 2026, PDF pp.17-18 and 90-93 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-341-questions.pdf (sha256 94be26207a669e8837c8899f7115605d0c9c9691a3a07ace1a73168381da3491)"
    - "NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 3, p.1 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)"
    - "NAIC Statutory Accounting Principles Working Group, agenda item 2024-06, Risk Transfer Analysis on Combination Reinsurance Contracts, NAIC posting, scope question and answer on YRT and nonproportional treaties — https://content.naic.org/sites/default/files/inline-files/24-06%20-%20RT%20YRT-Combo%20contracts_0.docx (sha256 1e966166a1d0692ad56a510f8846a8fb584a3c5f2e87d4205a7b6243d1096b57)"
    - "Milliman, Mortality and catastrophe risk reinsurance (January 2021) — https://www.milliman.com/en/insight/mortality-and-catastrophe-risk-reinsurance (sha256 3dded973d9f230464e5eb8882e87edef426c4cac0136f1e8721cf1ea77e12c7f)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Non-proportional Reinsurance.md
---

**Non-proportional Reinsurance** is reinsurance in which the reinsurer pays only for losses above a stated amount, up to a limit, instead of taking a fixed share of premiums and losses. The reinsurer sets its own price for this layer, separately from the original premium.

For a loss $X$ measured as the treaty defines it, the reinsurer pays

> $$R = \min\bigl(\max(X - d,\, 0),\, L\bigr)$$

- $d$ is the **attachment point**, the amount the ceding insurer keeps.
- $L$ is the reinsurer's limit.

The forms differ in what $X$ is:

| Form | What $X$ measures |
| --- | --- |
| Stop loss | All claims on a block in a period, often as a percentage of premium |
| Catastrophe | All claims from one event, above an amount or a number of lives |
| Excess of time | The length of one claim, in disability or long-term care |

In property and casualty insurance the main form is [[Excess of Loss|excess of loss]], on each risk or each event.

## Stop loss

Stop loss covers poor results from any cause the treaty includes, whether many small claims or a few large ones. The aggregate version in property and casualty insurance is on [[Aggregate Excess of Loss]], and its expected cost is on [[Stop-Loss Reinsurance]].

> [!example]- What does this stop loss treaty pay on a life block with claims of $\$13$ million? {Example}
> Expected premiums are $\$10$ million. The treaty pays 90% of claims above 120% of premium, up to a maximum payment of $\$3$ million.
>
> > [!answer]-
> > - The attachment point is $1.20 \times 10 = \$12$ million.
> > - Claims exceed it by $\$1$ million, so the reinsurer pays $0.90 \times 1 = \$0.9$ million.
> > - The insurer's claims after reinsurance are $\$12.1$ million. It keeps 10% of claims above the attachment point, so it still has a reason to manage them.

A stop loss treaty can be written on other results too. A life insurer worried about a run of surrenders can buy cover that pays only if the surrender rate passes a high threshold, and keep the profit it makes in ordinary years.

## Catastrophe cover

A life insurer's [[Mortality Risk|mortality risk]] assumes that lives are independent. An accident or disaster at one workplace breaks that assumption, and [[Group Life Insurance|group life insurance]] is exposed to it.

> [!example]- What does the catastrophe cover pay when an accident kills five insured employees? {Example}
> The insurer keeps $\$250{,}000$ on each life after its other reinsurance. The catastrophe treaty needs at least three deaths in one event, and pays up to $\$2$ million above $\$500{,}000$.
>
> > [!answer]-
> > - Five deaths meet the three-life minimum.
> > - The insurer's retained claims are $5 \times 250{,}000 = \$1{,}250{,}000$.
> > - The cover pays $1{,}250{,}000 - 500{,}000 = \$750{,}000$.
> > - Two deaths would cost the insurer $\$500{,}000$ and bring no recovery.

Whether a pandemic qualifies depends on how the treaty defines an event.

## Evaluating non-proportional cover

| Compared with proportional reinsurance | |
| --- | --- |
| Advantages | The insurer keeps most of its premium and profit, and does not have to share every small claim |
| Drawbacks | The insurer bears every loss below the attachment point, surplus relief is normally small, and stop loss has to be renegotiated each year with no guarantee it will be offered |
| Best use | An insurer that is profitable on average and wants protection from a bad year or event |

U.S. statutory rules on life reinsurance exempt stop loss and catastrophe treaties from their risk transfer tests, because these do not normally give significant surplus relief. An insurer that needs relief from strain should look at [[Coinsurance Reinsurance|coinsurance]].

> [!trap] Classing excess-of-retention life reinsurance as non-proportional
> Ceding the face amount above a retention sounds like excess of loss. The reinsurer's part of each policy is set in advance from the face amount, not by the size of a loss, so the arrangement is proportional. Some writers do group it with non-proportional cover.
