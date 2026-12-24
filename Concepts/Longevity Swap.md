---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:81ec3771806ec518d2f5d49162d361f9fa81f0859492195c57262ed9576c6482
  sources:
    - "Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (May 2015), pp.1-4 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2015/longevityswapssouthafricapdf.pdf (sha256 f716a57feaffcf6ff7da5507a64603af2e625d5b866799053bbce0566998b4a0)"
    - "Willkie, Sun Life Financial and BCE longevity insurance transaction (March 2015) — https://willkie.com/news/2015/03/sun-life-financial-longevity-insurance-transaction (sha256 cecc923f1701a0667e9a48cd2cd1d73f687df670091bc083f21ff0ffb931972e)"
    - "Osler, BCE Inc. representative work, longevity agreement of March 3, 2015 — https://www.osler.com/en/about-us/representative-work/bce-inc/ (sha256 5eaf9a8d8d90417374a615e026e645e248af057ee32df1a8d9848164c201cd87)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Longevity Swap.md
---

A **Longevity Swap** is a contract in which a pension plan or annuity insurer pays a counterparty fixed amounts, based on how long its members were expected to live, and receives amounts based on how long they do live. It transfers [[Longevity Risk|longevity risk]] and leaves the assets, with their investment risk, where they are.

The two streams are called legs:

1. The **fixed leg** is the benefit schedule expected at the start, from an agreed mortality basis, plus a fee.
2. The **floating leg** is the benefits due to members who are alive.

Only the difference is usually paid each period. The settlement for one year is on [[Pension Risk Transfer#Longevity swap|Pension Risk Transfer]].

> [!example]- How do three years of settlements run when mortality improves faster than expected? {Example}
> A plan pays 1,000 pensioners $\$20{,}000$ each at the end of every year they survive. The fixed leg assumes 970, 938 and 904 survivors at the end of the three years, and the fee is 3% of the expected benefits. The actual numbers are 975, 955 and 938.
>
> > [!answer]-
> > | Year | Floating leg | Fixed leg with fee | Net to the plan |
> > | --- | --- | --- | --- |
> > | 1 | $\$19{,}500{,}000$ | $\$19{,}982{,}000$ | $-\$482{,}000$ |
> > | 2 | $\$19{,}100{,}000$ | $\$19{,}322{,}800$ | $-\$222{,}800$ |
> > | 3 | $\$18{,}760{,}000$ | $\$18{,}622{,}400$ | $\$137{,}600$ |
> >
> > - In years 1 and 2 more members survive than expected, but the extra benefits are smaller than the fee.
> > - By year 3 the gap has grown to 34 members, and the counterparty pays the plan.
> > - The gap between actual and expected survivors widens each year, from 5 to 17 to 34, so here the protection comes late in the contract.

## Indemnity and index-based swaps

| | Indemnity swap | Index-based swap |
| --- | --- | --- |
| Floating leg follows | The hedger's own members | A published population index |
| Risk left with the hedger | None on the covered members | **Basis risk**: its members' mortality differs from the index's |
| Suits | A plan or insurer wanting full cover | A partial hedge, or capital market investors who need public data |

Indemnity swaps are the more common of the two. Terms run from about five years to the death of the last member. A short-term swap covers only the experience in its term, so it gives partial protection against a lasting change in mortality, and replacement cover may cost more or not be available.

## Counterparty risk and collateral

At the start the two legs, apart from the fee, have equal value on the agreed basis, so neither side owes the other much. As experience and mortality forecasts change, one leg becomes worth more, and the party that is ahead is exposed to the other's default. Each side therefore posts collateral as the values move.

The hedger can be the one posting. If members die sooner than expected, the remaining fixed leg is worth more than the floating leg, and the plan needs assets it can pledge. The treaty has to define the mortality basis used for collateral, since the parties may disagree about future improvements.

## Choosing a longevity swap

A swap suits a hedger that wants to keep its own investment strategy, or cannot afford the lump sum for a buy-in. The premium is paid in instalments over the life of the contract, and the plan stays responsible for the pensions. A buy-out or a [[Quota Share|quota share]] of an annuity block transfers investment risk as well, with a large payment at the start.

The Bell Canada Pension Plan made a longevity insurance agreement with Sun Life in March 2015, covering C$\$5$ billion of liabilities. The plan pays monthly premiums, and Sun Life pays monthly amounts for as long as the covered pensioners live. Sun Life reinsured part of the risk.

> [!trap] Expecting a swap to protect the plan's funded status
> The swap covers survival only. If interest rates fall or the assets lose value, the plan bears all of it.
