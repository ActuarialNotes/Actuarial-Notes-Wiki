---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:2dd231f3279b11c7d31abf4bb4916c9b018df69480f0d1d37fcc4567b46e96c1
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 37, 49, 50 and 67, sha256:3b3548ced9b61ec75d64cc5ceb06fb549189c36bcc3e4725152ca19b43ca8939 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario, R.R.O. 1990, Regulation 909, unlocking schedules, with Schedule 1.1, ss. 10.1 to 10.4, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Pension Benefits Standards Act, 1985 (Canada), s. 18, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Locking-In.md
---

**Locking-In** is a rule of pension law that stops members from taking their pension money in cash. The money has to provide income for life, whether it stays in the plan or moves somewhere else. It is the price a member pays for [[Vesting|vesting]]: the benefit can't be taken away, and it can't be spent early.

- Under the federal act, benefits are locked in once a person has been a member for two years (section 18).
- In Ontario, members can't take a refund of required contributions made since 1987, and a pension can't be surrendered or commuted, apart from the exceptions in the act (sections 63 and 67).

> [!example]- What can this member do with his benefit when he leaves? {Example}
> A member aged 40 leaves an Ontario plan with a commuted value of $\$150{,}000$ and $\$12{,}000$ of voluntary contributions with interest.
>
> > [!answer]-
> > - He can leave a deferred pension in the plan, or move the $\$150{,}000$ to another plan or a locked-in retirement account.
> > - He can't take the $\$150{,}000$ in cash.
> > - The voluntary contributions are not locked in. He can take the $\$12{,}000$ as a taxable refund.

## Where locked-in money goes

| Stage | Account | What it allows |
|:--|:--|:--|
| Before income starts | Locked-in retirement account (LIRA) | Investment growth, but no regular withdrawals |
| While income is paid | [[Life Income Fund]] (LIF) | Yearly income between a minimum and a maximum |
| At any time from retirement age | Life annuity | A fixed income for life |

The receiving institution must agree to keep the money locked in. The rules of the jurisdiction where the pension was earned follow the money.

## Ways to unlock

Ontario allows money out of a locked-in account in these cases:

- The amount is small. From age 55, an owner whose locked-in accounts add up to less than 40% of the YMPE can withdraw everything.
- An illness or disability is likely to shorten the owner's life to less than two years.
- The owner has been a non-resident for at least two years.
- The owner faces hardship, such as medical costs or eviction. For medical costs or eviction, the limit is half of the YMPE, or the costs if they are lower. The limit is 5% of the YMPE for first and last months' rent, and half of the YMPE less 75% of expected income for an owner on a low income.
- Up to half of the money transferred into a newer LIF can be withdrawn once.

> [!example]- Can this owner cash out his account? {Example}
> An owner aged 60 holds one LIRA of $\$27{,}000$ and one LIF of $\$6{,}000$, both from Ontario pensions. Suppose the YMPE is $\$75{,}000$.
>
> > [!answer]-
> > - The limit is $0.40(75{,}000) = \$30{,}000$.
> > - All locked-in accounts count, and they total $\$33{,}000$.
> > - He is over the limit, so the small amount rule doesn't apply, even though each account is under it.

> [!trap] Confusing locking-in with vesting
> Vesting decides whether the benefit belongs to the member. Locking-in decides how the member can use it.
