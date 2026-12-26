---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:e315834be92461e316151b16afd38e2880c093c60c5ad9e5c8efa4ea6d028711
  sources:
    - "Assuris, Assuris Protection (benefit limits), sha256:17a9d1bab14fc13e196396e2ffec6621bedc43a0c842d90391d8a6102df2c1ab — https://assuris.ca/how-am-i-protected/assuris-protection/"
    - "Assuris, Frequently Asked Questions (buy-in, buy-out and split annuities), sha256:3c25502c975db4c0e808ddc4117e8eb640999f25e7011673f26cae1d59055b66 — https://assuris.ca/i-am-a-financial-advisor/frequently-asked-questions/"
    - "Assuris, Steps to Determine Protection (per insurer, per policy; foreign benefits excluded), sha256:c5d6d246fad21e1ba0345c03b2c7a0e7dc6fed4f3f045502a8f86898c686e227 — https://assuris.ca/i-am-a-financial-advisor/steps-to-determine-protection/"
    - "Assuris, home page (founded 1990, not for profit, membership), sha256:a93845979fa3830d68d3e4459e3b1ab50fe1fcffbc208893afae54ec3686cda5 — https://assuris.ca/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Assuris.md
---

**Assuris** is the not-for-profit organization that protects Canadian policyholders if their life and health insurance company fails. It was founded in 1990 and is funded by the industry. Every life insurer authorized in Canada must be a member. For a monthly income such as an annuity, the amount protected is

> $$\text{Protected Income} = \max\left[\min(B,\ 5{,}000),\ 0.9B\right]$$

- $B$ is the monthly income from the failed insurer, in dollars.

> [!example]- How much of each of these pensions is protected? {Example}
> An insurer that sold a buy-out annuity fails. It was paying three pensioners $\$3{,}800$, $\$5{,}300$ and $\$7{,}000$ a month.
>
> > [!answer]-
> > - $\$3{,}800$ is below $\$5{,}000$, so all of it is protected.
> > - For $\$5{,}300$, 90% is $\$4{,}770$. The higher amount is $\$5{,}000$, so $\$300$ a month is at risk.
> > - For $\$7{,}000$, 90% is $\$6{,}300$. That is the higher amount, so $\$700$ a month is at risk.
> > - The 90% rule gives more once a pension passes $5{,}000/0.9 = \$5{,}556$ a month.

## Protection by benefit

Assuris protects the higher of a dollar limit and 90% of the benefit promised.

| Benefit | Dollar limit |
| :--- | ---: |
| Monthly income | $\$5{,}000$ a month |
| Death benefit | $\$1{,}000{,}000$ |
| Health expense | $\$250{,}000$ |
| Cash value, accumulated value or segregated fund guarantee | $\$100{,}000$ each |

The protection applies separately to each member company and to each policy. Benefits a Canadian insurer issues in a foreign jurisdiction aren't covered. Property and casualty policies are protected by [[PACICC]] instead.

## Buy-out and buy-in annuities

A buy-out pays each pensioner, so each one has the monthly income protection. A buy-in makes a single payment to the plan. That whole payment counts as one monthly income, so in practice 90% of it is protected.

> [!example]- How much is protected under each contract? {Example}
> A contract covers 200 pensioners who each receive $\$2{,}500$ a month, $\$500{,}000$ in total.
>
> > [!answer]-
> > - Under a buy-out, each pension is below $\$5{,}000$, so all $\$500{,}000$ is protected.
> > - Under a buy-in, the plan's single payment is protected up to $0.9 \times 500{,}000 = \$450{,}000$.
> > - The plan would have to find the other $\$50{,}000$ a month, because it still owes the pensions.

## Getting the most protection

A plan buying annuities can raise the share that is protected:

- **Split large pensions.** Two insurers that each pay half of a pension give two limits. A pension of $\$8{,}000$ a month has $\$7{,}200$ protected with one insurer and all $\$8{,}000$ with two.
- **Place whole pensions with care.** Putting the largest pensions with several insurers matters more than dividing the small ones, which are already protected in full.
- **Use a buy-out, or keep a right to convert.** The limit then applies to each pensioner.

The gain is weighed against the cost of dealing with more insurers and a possibly higher premium.

## Ancillary benefits

The protection is for the income payable, so [[Ancillary Benefit|ancillary benefits]] change how much room is left under the limit:

- **Indexing.** A pension that starts below the limit can grow past it. At 2% a year, a pension of $\$4{,}600$ passes $\$5{,}000$ at its fifth annual increase.
- **Bridge benefits.** A bridge raises the monthly income until it stops, so the total can be above the limit in early years only.
- **Survivor pensions.** A joint and survivor annuity counts the two annuitants as one covered person, so there is one limit and not two.

> [!trap] Treating $5,000 as a cap
> The limit is the higher of $\$5{,}000$ and 90%. A pension of $\$12{,}000$ a month has $\$10{,}800$ protected.
