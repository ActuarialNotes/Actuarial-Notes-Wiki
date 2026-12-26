---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:653fe9642155334af5be7f90d1741ab55df471e3fd629984481bf7b1a9f68dff
  sources:
    - "AWCBC, Maximum assessable/insurable earnings, 2026 — https://awcbc.org/data-and-statistics/assessments-and-premiums/maximum-assessable-insurable-earnings"
    - "AWCBC, Who we are — https://awcbc.org/about-us/who-we-are"
    - "AWCBC, Interjurisdictional Agreement — https://awcbc.org/knowledge-center/interjurisdictional-agreement"
  open_findings: 0
  open_critical: 0
  log: ".verify/Concepts/Association of Workers' Compensation Boards of Canada.md"
---

The **Association of Workers' Compensation Boards of Canada** (AWCBC) is the organization that brings together Canada's workers' compensation boards and commissions. It collects statistics, compares the boards' rules and benefits, and supports training and cooperation. It does not insure workers, set premiums or decide claims, which each board does under its own province's or territory's law.

There are twelve boards: one in each province, one in Yukon, and one shared by the Northwest Territories and Nunavut. Most follow the principles of the 1913 report by Sir William Meredith:

| Meredith principle | Meaning |
| :--- | :--- |
| No-fault compensation | Workers are paid however the injury happened, and give up the right to sue |
| Security of benefits | A fund is kept so that benefits can be paid |
| Collective liability | Covered employers share the cost |
| Independent administration | The board is separate from government |
| Exclusive jurisdiction | Only the board provides workers' compensation insurance |

> [!example]- An insurer wants to compare how long injured workers wait for benefits in each province. Where can it look, and who can change the rule? {Example}
> - The association publishes comparison tables, including one on waiting periods, so the insurer can compare every board in one place.
> - The association can't change a waiting period. Each legislature sets it in its own workers' compensation act.

## What it does

- It publishes national statistics on injuries, diseases and deaths at work.
- It publishes benchmark tables on assessable earnings, waiting periods, benefits, survivors' benefits and health care fees.
- It administers the **Interjurisdictional Agreement**, under which boards cooperate when a worker or an employer has links to more than one province. A worker claims from one board, and the employer isn't charged twice for the same earnings.

## Funding of the boards

Employers pay for the system. A board charges each one a rate per $\$100$ of payroll, up to a maximum for each worker:

> $$\text{Premium} = \frac{\text{rate}}{100} \times \sum_i \min(\text{earnings}_i,\ \text{maximum})$$

The maximum differs widely. For 2026 it is $\$121{,}700$ in Ontario, $\$110{,}900$ in Alberta, $\$103{,}000$ in Québec and $\$171{,}500$ in Manitoba.

> [!example]- What does this employer pay in Ontario and in Manitoba in 2026? {Example}
> An employer has three workers earning $\$60{,}000$, $\$118{,}000$ and $\$150{,}000$. Suppose the rate is $\$1.20$ per $\$100$ in both provinces.
>
> > [!answer]-
> > - In Ontario the third worker's earnings are capped at $\$121{,}700$, so assessable payroll is $60{,}000 + 118{,}000 + 121{,}700 = \$299{,}700$.
> > - The Ontario premium is $0.012 \times 299{,}700 = \$3{,}596.40$.
> > - In Manitoba no one is above $\$171{,}500$, so the premium is $0.012 \times 328{,}000 = \$3{,}936$.

## Insured and self-insured employers

Most employers pay the assessment rate and share the risk. Some, such as governments, are **individually liable employers**, or self-insurers. They pay the board the actual cost of their own workers' claims, plus administration, and the board still decides each claim. The worker's rights are the same in both cases.

The maximum matters to a group plan as well. A worker who earns above it has less of their income replaced by the board, and the group disability plan may pay the difference ([[Workers Compensation Insurance]]).

> [!trap] Confusing the association with a regulator
> The boards are its members. A question about a worker's benefit, a premium or an appeal goes to the board of the province where the claim is made.
