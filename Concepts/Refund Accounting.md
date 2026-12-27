---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:e124e8b1598496aa3331216178ce1fe96c7c5a08f680a115bb032aaff51b953b
  sources:
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Refund Accounting.md
---

**Refund Accounting** is a [[Financial Arrangement|financial arrangement]] in which the insurer keeps an account for one group contract and returns the surplus to the policyholder. The refund is called an **experience rating refund**. A deficit is usually carried forward and recovered from later surpluses.

It is also called retention accounting. Larger groups use it, more often for health and dental benefits than for others. The surplus of a policy year is

> $$S = P - R - C + I - \Delta V$$

- $P$ is the premium.
- $R$ is the retention: expenses, commissions, premium tax, pooling and risk charges, and profit.
- $C$ is claims paid, net of amounts pooled.
- $I$ is the interest credited on the money held for the policyholder.
- $\Delta V$ is the increase in the policyholder's reserves, such as claims incurred but not reported.

> [!example]- What is this contract's surplus for the year? {Example}
> A refund-accounted health plan has a premium of $\$2{,}400{,}000$ and a retention of 11% of premium. Claims paid are $\$1{,}950{,}000$, interest credited is $\$18{,}000$, and the reserve for unreported claims rises from $\$210{,}000$ to $\$270{,}000$.
>
> > [!answer]-
> > - The retention is $0.11 \times 2{,}400{,}000 = \$264{,}000$.
> > - The reserve rises by $\$60{,}000$.
> > - The surplus is $2{,}400{,}000 - 264{,}000 - 1{,}950{,}000 + 18{,}000 - 60{,}000 = \$144{,}000$.

## Where the surplus goes

The contract sets an order. A usual one is:

1. Repay any deficit carried forward from earlier years.
2. Fill the [[Claims Fluctuation Reserve|claims fluctuation reserve]] up to its limit.
3. Pay the rest to the policyholder, credit it to an account on deposit, or use it toward the next premium.

A deficit runs the other way. It is taken from the claims fluctuation reserve first, and what remains is carried forward.

> [!example]- How are three years of results settled? {Example}
> A contract has a claims fluctuation reserve limit of $\$150{,}000$, which starts empty. Its results are a surplus of $\$200{,}000$, a deficit of $\$230{,}000$ and a surplus of $\$120{,}000$. Ignore interest.
>
> > [!answer]-
> > - Year 1: $\$150{,}000$ fills the reserve and $\$50{,}000$ is refunded.
> > - Year 2: the reserve pays $\$150{,}000$ of the deficit, and $\$80{,}000$ is carried forward.
> > - Year 3: $\$80{,}000$ repays the deficit, and $\$40{,}000$ goes to the reserve. Nothing is refunded.

## The risk charge

The insurer's results are lopsided. A surplus goes back to the policyholder, while a policyholder in deficit can end the contract and leave the deficit behind. One contract's surplus can't be used to cover another's deficit, so every refund-accounted contract pays a **risk charge** in its retention.

If the insurer loses the deficit whenever a contract ends in one, the charge that covers the expected loss is

> $$\text{Risk charge} = \frac{q \times \text{E}[\text{deficit}]}{P}$$

- $q$ is the probability that the contract ends while in deficit.
- $\text{E}[\text{deficit}]$ is the average deficit left when that happens.

A claims fluctuation reserve, a [[Hold-Harmless Agreement|hold-harmless agreement]] or a lower [[Claim Pooling|pooling point]] reduces the deficit an insurer can lose, and so the charge.

> [!example]- What risk charge covers the expected loss on these contracts? {Example}
> - Each year 2% of an insurer's refund contracts end in deficit, and the average deficit left is 9% of premium.
> - The expected loss is $0.02 \times 9\% = 0.18\%$ of premium.
> - If claims fluctuation reserves cut the average deficit left to 4% of premium, it is $0.02 \times 4\% = 0.08\%$.

## What stays in the account

- **Large claims.** The group's account is charged for a claim up to the pooling point and for a pooling charge. Amounts above it are the insurer's.
- **Long-term disability.** Claims are pooled in one of two ways. Pooling by duration leaves the first years of each claim, such as the first two or five, in the account. Pooling by percentage leaves a fixed share of every payment.
- **Reserves.** The financial agreement states how reserves are calculated for the account. That basis can differ from the one in the insurer's financial statements, and the difference is a gain or loss to the insurer.
- **Benefits combined.** If the contract combines benefits, a dental surplus can offset a disability deficit before any refund is paid.

> [!trap] Leaving out the change in reserves
> Claims paid are not claims incurred. In the first year of a contract the reserve starts at zero, so an account that leaves out its increase shows a surplus that belongs to claims already incurred.
