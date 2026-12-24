---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a159fed98b77cd4415910ebedbfda6abf58a5c91afdffc6c719ba03e76e0acd4
  sources:
    - "Huang & Lalani, Corporate Pension Risk Management and Corporate Finance (SOA, 2015), pp. 3-16 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-corporate-pension-risk-management.pdf (sha256 a65dd876e022aa509512ea026b66de0f4423835b23a6056f346594ddbc32ddf7)"
    - "Pension Risk Transfer (SOA, June 2021), pp. 5-19, 28-29 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 8-11 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)"
    - "Pension Risk Transfer (SOA, June 2021), p. 25 (member choice) — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Sponsor Risk.md
---

**Plan Sponsor Risk** is the risk that a [[Pension Plan|pension plan]] costs its [[Plan Sponsor|sponsor]] more, or less predictably, than planned. It is greatest in a [[Defined Benefit Plan|defined benefit plan]], where the sponsor must fund the promised benefits whatever happens. The main sources are:

| Source | What goes wrong |
| :--- | :--- |
| Investment | The assets earn less than assumed |
| Interest rates | Rates fall and the liability rises more than the assets |
| [[Longevity Risk\|Longevity]] | Members live longer than assumed |
| [[Inflation\|Inflation]] | Pay or indexed pensions grow faster than assumed |
| Member choices | Members use an option when it is worth most to them |
| Regulation | Funding rules or insurance premiums change |

## Size relative to the sponsor

The same loss matters more to a small company with a large plan. Dividing the loss by the company's market value shows this:

> $$\text{Loss as a Share of Equity} = \frac{\Delta L - \Delta A}{E}$$

- $\Delta L$ is the change in the plan's liability.
- $\Delta A$ is the change in its assets.
- $E$ is the market value of the sponsor's equity.

> [!example]- How hard does the same shock hit these two sponsors? {Example}
> Each sponsor has equity worth $\$2{,}000$ million, and each plan is 90% funded with 60% in equities and 40% in bonds. Equities fall 20%, bonds rise 6% and the liability rises 12%.
>
> | Sponsor | Assets ($\$$ millions) | Liability ($\$$ millions) |
> | :--- | ---: | ---: |
> | A | 360 | 400 |
> | B | 1,440 | 1,600 |
>
> > [!answer]-
> > - The assets return $0.6(-20\%) + 0.4(6\%) = -9.6\%$ in both plans.
> > - A's assets fall by $34.6$ and its liability rises by $48.0$, a loss of $82.6$. That is $4.1\%$ of its equity value.
> > - B's assets fall by $138.2$ and its liability rises by $192.0$, a loss of $330.2$. That is $16.5\%$ of its equity value.
> > - Both plans end 73% funded, so the funded ratio alone hides the difference.

## Effects on the sponsor

A pension deficit is a form of corporate debt, and credit rating agencies adjust for it. The larger the plan is beside the company, the more leveraged the company is. The balance sheet hides some of this, because it shows only the liability net of the assets. The sponsor also faces volatile contributions and [[Pension Accounting|reported pension cost]].

The risk isn't even on both sides. The sponsor must pay for a deficit, but its use of a surplus is limited. In a frozen plan, a surplus may be of little use.

## Options offered to members

An option adds risk because the sponsor doesn't control its use. A subsidized [[Early Retirement|early retirement]] pension costs more if more members take it than assumed. A lump sum calculated at a rate set months earlier gains or loses value as market rates move.

> [!example]- A plan pays lump sums at a rate fixed once a year. Rates fall by 1% during the year. What happens to the sponsor? {Example}
> - The plan's liability is measured at the new, lower rate, so it rises.
> - Lump sums still use the old, higher rate, so each is smaller than the liability it settles.
> - The sponsor gains on each one paid. If rates rise, each lump sum costs more than the liability it settles.

## Reducing the risk

| Approach | Example | What the sponsor keeps |
| :--- | :--- | :--- |
| Change the design | A hybrid plan, a freeze, or a move to [[Defined Contribution Plan\|defined contribution]] | Risk on benefits already earned |
| Change the investments | [[Investment Strategy#Matching assets and return-seeking assets\|Bonds matched to the liability]] | Longevity and member-choice risk |
| Transfer the risk | Lump sums, or annuities bought in a [[Pension Risk Transfer\|pension risk transfer]] | Risk for the members who remain |

A change of design mainly affects future benefits, because U.S. law protects those already earned. A transfer removes the liability itself, but insurers typically charge more than the accounting liability. Risk taken off the sponsor goes to someone else, and a defined contribution plan or a lump sum moves it to the member.

> [!trap] Judging the risk by the net deficit
> A fully funded plan can still carry a large risk if its assets and liability move differently. The size of the plan and the mismatch show the risk that the net deficit leaves out.
