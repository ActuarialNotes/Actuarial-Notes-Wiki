---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:694122b54fe5259b50a0f83543877dd0790f487f481d2008472de7cac0e7652b
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 35 and 41, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 16, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "CIA, Standards of Practice (revised April 1, 2026), 3530.06, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Retirement Age.md
---

A **Retirement Age** is an age that a pension plan uses to decide when a pension can start and how much it pays. A plan has more than one. The normal retirement age is the age at which a full pension starts with no reduction. An earlier age allows a smaller pension, and a later one allows more to be earned.

| Age | Ontario rule | Federal rule |
|:--|:--|:--|
| Normal | No later than one year after turning 65 | Set by the plan as its pensionable age |
| Early | From 10 years before the normal date | From 10 years before pensionable age |
| Late | The member may keep earning a pension while working | The same, up to any maximum in the plan |

The [[Income Tax Act]] adds an upper limit. A pension must start by the end of the year in which the member turns 71.

## Early retirement

A pension that starts early is paid for longer and has less time to earn interest. The law lets the plan reduce it, as long as its value is no less than the value of the pension from normal retirement. For retirement at $x$ with a normal age $r$, the smallest pension allowed is

> $$P_x = P_r \times \frac{{}_{r-x}E_x\,\ddot{a}_r^{(12)}}{\ddot{a}_x^{(12)}}$$

- $P_r$ is the pension earned to date, payable from $r$.
- ${}_{r-x}E_x$ is the value at $x$ of $\$1$ paid at $r$ if the member is alive.
- $\ddot{a}^{(12)}$ is the value of $\$1$ a year, paid monthly for life, from the age shown.

> [!example]- Is this plan's early pension large enough? {Example}
> A member of 60 has earned $\$24{,}000$ a year from 65. Use $\ddot{a}_{65}^{(12)} = 13.0$, $\ddot{a}_{60}^{(12)} = 14.6$ and ${}_5E_{60} = 0.75$. The plan reduces the pension by 5% for each year before 65.
>
> > [!answer]-
> > - The smallest pension allowed is $24{,}000(0.75)(13.0)/14.6 = \$16{,}027$ a year.
> > - The plan pays $24{,}000(1 - 0.25) = \$18{,}000$ a year.
> > - The plan pays more than the minimum, so the member has a [[Subsidized Benefit|subsidized]] early pension. The subsidy is worth $18{,}000(14.6) - 24{,}000(0.75)(13.0) = \$28{,}800$.

See [[Early Retirement]] for how plans set these reductions.

## Late retirement

A member who works past the normal date can usually choose between two outcomes. The member either keeps earning service with the pension starting later, or starts the pension and stops earning. A plan that doesn't increase the pension for late start gains from each month of delay, because the member gives up payments.

## Retirement age as an assumption

The actuary has to assume when members will retire. If the plan subsidizes early pensions, earlier retirement raises the liability. If it doesn't, the age hardly matters. For a [[Commuted Value|commuted value]] with a subsidized early pension, paragraph 3530.06 of the CIA's Standards of Practice sets the assumption. It gives a 50% chance to the age with the greatest value and 50% to the earliest age with an unreduced pension.

> [!trap] Treating 65 as a compulsory age
> The normal retirement age is a pension term. It sets when a full pension is available, and it doesn't oblige a member to stop working.
