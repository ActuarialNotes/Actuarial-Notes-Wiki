---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:d3218ece28b76571ccc2e576ea6fbc984a14e6d4ea59dab2e6bcd9ca58948049
  sources:
    - "IFRIC 14, paragraphs 7 to 24, as adopted in Commission Regulation (EU) 2023/1803, sha256:006897affd8f6f6892c479e57cd1185433b7619484514e2e7223ea4c77bd445c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/IFRIC 14.md
---

**IFRIC 14** is the interpretation of [[IAS 19]] that says how much of a pension surplus an employer may show as an asset, and when a legal funding requirement creates an extra liability. IAS 19 limits the asset to

> $$\text{Net Asset} = \min(\text{Surplus},\ \text{Asset Ceiling})$$

- $\text{Surplus}$ is the [[Fair Value|fair value]] of plan assets less the [[Defined Benefit Obligation|defined benefit obligation]].

## The asset ceiling

The **asset ceiling** is the present value of the economic benefits the employer can get from the surplus, as refunds or as lower future contributions. A benefit counts if the employer can realize it at some point in the plan's life or when the liabilities are settled. It doesn't have to be available today, and the employer's plans for the surplus don't matter. The plan terms and the law decide what is available. The part of the surplus above the ceiling is written off through other comprehensive income.

## Refunds

A refund counts only if the employer has an *unconditional* right to it. The right may arise while the plan runs, once the last member has left, or on [[Plan Termination|wind-up]]. If it depends on an uncertain event outside the employer's control, no asset is recorded. A refund that needs the members' agreement is an example. So [[Surplus Ownership|who owns the surplus]] is an accounting question as well as a legal one.

The refund is measured as the surplus the employer has a right to, less costs such as wind-up expenses and taxes other than income tax.

## Lower future contributions

With no minimum funding requirement for future service, the benefit is the present value of the employer's future service cost over the shorter of the plan's life and the employer's. Members' own contributions are left out. With such a requirement, the benefit is

> $$\text{Prepayment} + \max\left(0,\ \sum_t v^t\,(SC_t - M_t)\right)$$

- $\text{Prepayment}$ is any amount already paid ahead that will reduce the required contributions.
- $v = 1/(1+i)$, with $i$ the IAS 19 discount rate.
- $SC_t$ is the employer's IAS 19 service cost for year $t$.
- $M_t$ is the contribution required for future service in year $t$.

A year in which $M_t$ exceeds $SC_t$ reduces the total. Only the total has a floor of zero.

> [!example]- What surplus can this employer recognize if it has no right to a refund? {Example}
> Amounts are in $\$$ millions. The plan has assets of 130 and an obligation of 100. The discount rate is 5%, and the plan will close in four years. The employer's service cost is 5 a year. The law requires contributions for future service of 4, 4, 4 and 7. All payments are at year-end, and nothing has been prepaid.
>
> > [!answer]-
> > - The surplus is $130 - 100 = 30$.
> > - The yearly differences are $1$, $1$, $1$ and $-2$.
> > - Their present value is $1/1.05 + 1/1.05^2 + 1/1.05^3 - 2/1.05^4 = 1.08$, so that is the asset ceiling.
> > - The employer shows an asset of about 1.08. The other $28.92$ is the effect of the ceiling.
> > - With no minimum funding requirement, the ceiling would be the value of four years of service cost, $5 \times 3.5460 = 17.73$.

## When required contributions create a liability

Contributions required to fix a past shortfall normally add no liability, because the money becomes a plan asset. They do add one when the employer couldn't get the money back or use it after paying it. The extra liability is

> $$L = \max\left(0,\ C - (B_1 - B_0)\right)$$

- $C$ is the present value of the required contributions for past service.
- $B_0$ is the net balance before paying them. It is the asset the employer could recognize or, for a plan in deficit, the deficit as a negative number.
- $B_1$ is the asset it could recognize after paying them.

> [!example]- What does this employer record if only half of any surplus can be refunded? {Example}
> Amounts are in $\$$ millions. On the IAS 19 basis, assets are 110 and the obligation is 100. On the funding basis the plan has a shortfall, and the employer must pay 8 now. The plan terms give it an unconditional right to half of any surplus, and it can't reduce future contributions.
>
> > [!answer]-
> > - Before the payment, the ceiling is $0.5 \times 10 = 5$.
> > - After it, the surplus is $18$ and the ceiling is $0.5 \times 18 = 9$.
> > - The extra liability is $8 - (9 - 5) = 4$.
> > - The net asset is $5 - 4 = 1$. Paying 8 then takes it to 9, with no gain or loss on the payment.

> [!example]- What does this employer record if the plan starts in deficit? {Example}
> Amounts are in $\$$ millions. Under IAS 19 the plan has a deficit of 100. The law requires contributions worth 300 today for past service. The employer has an unconditional right to 60% of any surplus, and it can't reduce future contributions.
>
> > [!answer]-
> > - Before the payment, $B_0 = -100$.
> > - After it, the surplus is $300 - 100 = 200$ and the ceiling is $B_1 = 0.6 \times 200 = 120$.
> > - The extra liability is $300 - (120 + 100) = 80$.
> > - The net liability is $100 + 80 = 180$. Paying 300 then takes it to an asset of 120, with no gain or loss on the payment.

> [!trap] Comparing the funding deficit with the accounting surplus
> A plan can be in deficit for [[Funding|funding]] and in surplus under IAS 19, because the two use different assumptions. IFRIC 14 matters most in that case. A funding deficit doesn't mean the asset is zero, and an accounting surplus doesn't mean it can all be recorded.
