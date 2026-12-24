---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b04786f91ae883b5116fc5025a813813b45994ee33dd619de470c65c05a30630
  sources:
    - "Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), pp.6, 18-21, 27-30, 35-36, 51, 54, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf"
    - "Directive 2009/138/EC (Solvency II), Arts 138, 139, 144, sha256:d02a8ea2edffabb850f38f4b33900ef02c2c97b03103f069136ad8d1ee615e7f — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32009L0138"
    - "Norton Rose Fulbright, Insurance regulation in Asia Pacific 2025, p.13, sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d — https://www.nishimura.com/sites/default/files/articles/file/911.pdf"
    - "Skadden, The Prudential Solvency Regime of China (Sept 2025), control levels, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china"
    - "PwC New Zealand, RBNZ Interim Solvency Standard (Dec 2022), p.3, sha256:9e6543b0892a849c29d58f9c8e75eb8f6b8215be10432067901d94f81b70a451 — https://www.pwc.co.nz/assets/2022-assets/insights-and-publications/pwc-nz-rbnz-interim-solvency-standard.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solvency Standard.md
---

A **Solvency Standard** is a rule set by an insurance supervisor that prescribes how an insurer's [[Capital Required|required capital]] and [[Capital Available|actual capital]] are calculated, and how far one must exceed the other. New Zealand uses the name for the standards its Reserve Bank issues, and [[Solvency II]] and China's C-ROSS do the same job. The calculations it prescribes are [[Capital Measures|capital measures]].

New Zealand's standards as they stood in 2020 compare **actual solvency capital (ASC)** with **minimum solvency capital (MSC)** in two ways:

> $$\text{Solvency margin} = \text{ASC} - \text{MSC} \qquad \text{Solvency ratio} = \frac{\text{ASC}}{\text{MSC}}$$

ASC is net assets less deductions. MSC is calculated from stressed assumptions meant to give a 99.5% probability of sufficiency over one year. When ASC equals MSC, the margin is zero and the ratio is 100%.

## Starting balance sheet

A standard has to say how assets and liabilities are valued before any stress is applied. There are three approaches:

1. **Accounting balance sheet.** The insurer's reported figures are used with little or no adjustment. This is the cheapest, but a change of accounting standard such as [[IFRS 17]] changes the solvency result, and each insurer's own accounting judgements carry through.
2. **Adjusted accounting balance sheet.** The regulator prescribes the method and assumptions for the items that matter most, such as discount rates and insurance liabilities.
3. **Regulatory balance sheet.** The regulator prescribes every item, independently of the accounts. Every insurer is valued the same way, and each must keep a second set of figures.

Solvency II values assets and liabilities at market-consistent amounts. Its technical provisions are a best estimate plus a margin.

## Deductions and capital charges

An asset that may be worth nothing in a wind-up, such as goodwill, can be deducted from actual capital or given a charge in required capital. A deduction and a charge of the same amount give the same margin and a different ratio.

> [!example]- How do the margin and the ratio change if the deduction becomes a charge? {Example}
> An insurer has net assets of $\$300$ million, including $\$40$ million of intangible assets. Its other capital charges come to $\$130$ million.
>
> > [!answer]-
> > - With a deduction, ASC is $300 - 40 = \$260$ million and MSC is $\$130$ million. The margin is $\$130$ million and the ratio is $260/130 = 200\%$.
> > - With a charge, ASC is $\$300$ million and MSC is $130 + 40 = \$170$ million. The margin is still $\$130$ million and the ratio is $300/170 = 176\%$.
> > - The insurer is no weaker. The numerator and the denominator rose by the same $\$40$ million.

A supervisor can also add an amount to one insurer's requirement when the standard misses a risk it runs or its judgements are too favourable. Australia includes this adjustment in the published requirement.

## Ladder of intervention

A **solvency control level** is a level of capital that triggers supervisory action. A standard with two or more has a **ladder of intervention**: normal supervision above the top level, stronger action as capital falls, and the strongest action below the bottom level.

| Regime | Control levels |
| :--- | :--- |
| Solvency II | The solvency capital requirement (SCR) is the upper level. The minimum capital requirement (MCR) is the lower one, and an insurer below it loses its authorisation unless it restores its own funds within three months |
| Hong Kong | The prescribed capital amount (PCA) and the minimum capital amount (MCA) |
| China (C-ROSS) | The regulator acts on a core solvency ratio below 50%, a comprehensive solvency ratio below 100%, or a risk rating below B |
| New Zealand (2020) | One level, the minimum solvency margin |

The Hong Kong and China rows are the position in 2025, and any of these rules may have changed since. New Zealand published a new standard in October 2022 with two levels, the lower at 80% of the upper. In December 2022 the lower one still needed a change in the law to take effect.

A standard with one level is **binary**. An insurer at 101% is treated as solvent and one at 99% as insolvent. The supervisor has few powers before the breach, when recovery is most likely, and a small shortfall releases powers as strong as liquidation. A ladder allows earlier and more proportionate action, and tells the insurer in advance what to expect.

> [!example]- What would the supervisor do about this insurer under a ladder, and under a single control level? {Example}
> An insurer's eligible capital has fallen from $\$118$ million to $\$84$ million. The upper control level is $\$100$ million and the lower one is $\$35$ million.
>
> > [!answer]-
> > - The insurer has $84/100 = 84\%$ of the upper level and $84/35 = 240\%$ of the lower one.
> > - Under the ladder, it is between the two levels. The supervisor requires steps to restore capital, and its action gets stronger if capital keeps falling towards $\$35$ million.
> > - Under a single level at $\$100$ million, the insurer has failed the standard. The strongest powers are open to the supervisor, although the insurer may still be viable.
> > - The single level also gave the supervisor few powers while capital fell from $\$118$ million to $\$100$ million.

> [!trap] Reading a breach as insolvency
> A standard set at 99.5% over one year asks for assets well above the liabilities. An insurer just below 100% usually still has more assets than liabilities.
